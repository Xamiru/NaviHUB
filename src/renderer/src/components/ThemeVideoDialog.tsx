import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { errorMessage } from '../lib/toast'
import { usePlayerControls } from '../lib/player'
import { loadVideoPrefs, saveVideoPrefs } from '../lib/videoPrefs'
import { loadPreferCreditless, savePreferCreditless } from '../lib/themeVideoPrefs'
import { NextIcon, PrevIcon } from './PlayerIcons'
import Dialog from './Dialog'
import { Field } from './Field'
import { mediaUrl } from '@shared/mediaUrl'
import { formatBytes } from '@shared/torrents'
import { pickThemeVideo, themeVideoLabel } from '@shared/themeVideo'
import type { ThemeVideo, ThemeVideoJob } from '@shared/types'

// One theme the dialog can show; Previous and Next walk the list it was given.
export interface ThemeVideoTarget {
  themeId: number
  slug: string | null
  title: string | null
  anime: string
}

// Plays a theme's opening or ending video: a saved copy from disk, anything else
// only after the user presses Stream or Download. The library's player (/watch) is for local files with episodes
// to track; this is a clip over the page.
export default function ThemeVideoDialog({
  targets,
  themeId,
  onSelect,
  onClose
}: {
  targets: ThemeVideoTarget[]
  themeId: number
  onSelect: (themeId: number) => void
  onClose: () => void
}): JSX.Element | null {
  const at = targets.findIndex((t) => t.themeId === themeId)
  const target = targets[at]
  const { claimMediaSession } = usePlayerControls()
  useEffect(() => () => claimMediaSession(null), [claimMediaSession])

  // A refresh can replace the songs under an open dialog.
  useEffect(() => {
    if (!target) onClose()
  }, [target, onClose])
  if (!target) return null

  const heading = `${target.slug ? `${target.slug} · ` : ''}${target.title ?? 'Untitled'}`
  const previous = targets[at - 1]
  const next = targets[at + 1]
  // On the detail page this opens inside a tab panel, whose stacking context sits
  // under the Topbar.
  return createPortal(
    <Dialog
      labelledBy="theme-video-title"
      onClose={() => {
        // Escape leaves fullscreen first, like the library's player.
        if (document.fullscreenElement) void document.exitFullscreen()
        else onClose()
      }}
      panelClassName="card flex max-h-[94vh] w-full max-w-5xl flex-col overflow-y-auto p-4"
      overlayClassName="fixed inset-0 z-50 bg-black/80 p-4"
    >
      <div className="mb-3 flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 id="theme-video-title" className="truncate text-lg font-semibold">
            {heading}
          </h2>
          <p className="truncate text-sm text-gray-400">{target.anime}</p>
        </div>
        {targets.length > 1 && (
          <div className="flex shrink-0 gap-1">
            <button
              className="btn-ghost"
              disabled={!previous}
              onClick={() => previous && onSelect(previous.themeId)}
              title="Previous video"
              aria-label="Previous video"
            >
              <PrevIcon />
            </button>
            <button
              className="btn-ghost"
              disabled={!next}
              onClick={() => next && onSelect(next.themeId)}
              title="Next video"
              aria-label="Next video"
            >
              <NextIcon />
            </button>
          </div>
        )}
        <button className="btn-ghost shrink-0" onClick={onClose} aria-label="Close" title="Close">
          ✕
        </button>
      </div>
      <ThemeVideoPlayer key={themeId} themeId={themeId} title={heading} anime={target.anime} />
    </Dialog>,
    document.body
  )
}

type Source = { id: number; src: string; saved: boolean; autoPlay: boolean }

function savedSource(v: ThemeVideo, autoPlay: boolean): Source | null {
  const src = mediaUrl(v.filePath)
  return src ? { id: v.id, src, saved: true, autoPlay } : null
}

const megabytes = (n: number): string => `${(n / 1e6).toFixed(1)} MB`
function fetchedText(job: ThemeVideoJob): string {
  return job.total ? `${megabytes(job.written)} of ${megabytes(job.total)}` : megabytes(job.written)
}

// Nothing here reaches the network until a press: a saved copy plays from disk,
// anything else waits for Stream or Download. Both share one fetch in main, so
// Download after Stream keeps the bytes already fetched.
function ThemeVideoPlayer({
  themeId,
  title,
  anime
}: {
  themeId: number
  title: string
  anime: string
}): JSX.Element {
  const qc = useQueryClient()
  const music = usePlayerControls()
  const { claimMediaSession } = music
  // Read again on every opening: a saved copy may have been deleted or its drive
  // unplugged since. Local only; Look up videos is the one network read.
  const { data: videos, error, isFetching, refetch } = useQuery({
    queryKey: qk.themes.videos(themeId),
    queryFn: () => api.themes.videos(themeId),
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false
  })

  const [creditless, setCreditless] = useState(loadPreferCreditless)
  const [choice, setChoice] = useState<number | null>(null)
  const [busy, setBusy] = useState<'save' | 'remove' | 'lookup' | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  // What is mounted. Keeping a stream mid-play must not restart the video, so
  // the source changes only with the version, a press, or a deleted file.
  const [source, setSource] = useState<Source | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const selected =
    videos?.find((v) => v.id === choice) ?? (videos ? pickThemeVideo(videos, { creditless }) : null)
  const selectedRef = useRef<ThemeVideo | null>(null)
  selectedRef.current = selected
  const selectedId = selected?.id ?? null

  // A version change shows its saved copy, or waits for a press. A stream of the
  // version left behind stops unless it was finished or kept (main decides).
  const streamed = useRef(new Set<number>())
  useEffect(() => {
    const v = selectedRef.current
    setProblem(null)
    setSource(v ? savedSource(v, true) : null)
    return () => {
      if (selectedId != null && streamed.current.has(selectedId)) {
        streamed.current.delete(selectedId)
        void api.themes.stopVideoStream(selectedId)
      }
    }
  }, [selectedId])

  // The fetch's progress while one runs (a local read, polled).
  const { data: job } = useQuery({
    queryKey: qk.themes.videoJob(selectedId ?? 0),
    queryFn: () => api.themes.videoJob(selectedId!),
    enabled: selectedId != null && !selected?.filePath,
    refetchInterval: (q) => (q.state.data?.state === 'fetching' ? 700 : false),
    refetchOnWindowFocus: false
  })

  // Every <video> this mounts starts at the remembered volume.
  const attachVideo = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el
    if (!el) return
    const prefs = loadVideoPrefs()
    el.volume = prefs.volume
    el.muted = prefs.muted
    // Space and the arrow keys belong to the video until another control is used.
    if (document.activeElement?.getAttribute('role') === 'dialog') el.focus()
  }, [])

  // Music pauses rather than stops, so a 90-second opening does not cost the queue.
  const musicRef = useRef(music)
  musicRef.current = music
  function pauseMusic(): void {
    if (musicRef.current.isPlaying) musicRef.current.toggle()
  }

  useEffect(() => {
    claimMediaSession({
      title,
      artist: anime,
      playing,
      play: () => void videoRef.current?.play().catch(() => undefined),
      pause: () => videoRef.current?.pause(),
      seekTo: (s) => {
        if (videoRef.current) videoRef.current.currentTime = s
      },
      seekBy: (d) => {
        if (videoRef.current) videoRef.current.currentTime += d
      }
    })
  }, [claimMediaSession, title, anime, playing])

  async function lookUp(): Promise<void> {
    setBusy('lookup')
    setNote(null)
    try {
      qc.setQueryData(qk.themes.videos(themeId), await api.themes.fetchVideos(themeId))
    } catch (e) {
      if (alive.current) setNote(errorMessage(e))
    } finally {
      if (alive.current) setBusy(null)
    }
  }

  async function startStream(v: ThemeVideo): Promise<void> {
    setNote(null)
    setProblem(null)
    try {
      const status = await api.themes.streamVideo(v.id)
      if (!alive.current) return
      qc.setQueryData(qk.themes.videoJob(v.id), status)
      if (status.state !== 'saved') streamed.current.add(v.id)
      setSource({ id: v.id, src: `navimg://themestream/${v.id}`, saved: false, autoPlay: true })
    } catch (e) {
      if (alive.current) setNote(errorMessage(e))
    }
  }

  async function download(v: ThemeVideo): Promise<void> {
    setBusy('save')
    setNote(null)
    setChoice(v.id)
    // Main registers the fetch before this resolves, so the progress poll that
    // follows sees it.
    const saving = api.themes.saveVideo(v.id)
    void qc.invalidateQueries({ queryKey: qk.themes.videoJob(v.id) })
    try {
      await saving
      streamed.current.delete(v.id)
      await qc.invalidateQueries({ queryKey: qk.themes.videos(themeId) })
      if (!alive.current) return
      setNote('Downloaded.')
      // A playing stream carries on; otherwise the copy is ready to play. Read
      // from the cache: this render's rows predate the refetch.
      const now = qc
        .getQueryData<ThemeVideo[]>(qk.themes.videos(themeId))
        ?.find((row) => row.id === v.id)
      if (now?.filePath && selectedRef.current?.id === v.id) {
        setSource((s) => s ?? savedSource(now, false))
      }
    } catch (e) {
      if (alive.current) setNote(errorMessage(e))
    } finally {
      if (alive.current) setBusy(null)
      void qc.invalidateQueries({ queryKey: qk.themes.videoJob(v.id) })
    }
  }

  async function removeSaved(v: ThemeVideo): Promise<void> {
    setBusy('remove')
    setNote(null)
    setChoice(v.id)
    // Release the file first: Windows refuses to delete one that is open, and an
    // unmounted <video> holds it until collected.
    videoRef.current?.pause()
    videoRef.current?.removeAttribute('src')
    videoRef.current?.load()
    setSource(null)
    try {
      await api.themes.removeSavedVideo(v.id)
      await qc.invalidateQueries({ queryKey: qk.themes.videos(themeId) })
      await qc.invalidateQueries({ queryKey: qk.themes.videoJob(v.id) })
      if (alive.current) setProblem(null)
    } catch (e) {
      if (alive.current) {
        setNote(errorMessage(e))
        setSource(savedSource(v, false))
      }
    } finally {
      if (alive.current) setBusy(null)
    }
  }

  // The saved copy may have vanished since the list was read: read it again.
  // A copy that is still listed is what fails; one that is gone leaves the
  // version waiting for a press.
  async function retry(): Promise<void> {
    const failed = source
    const { data } = await refetch()
    if (!alive.current) return
    const v = data?.find((row) => row.id === selectedRef.current?.id)
    const next = v ? savedSource(v, true) : null
    if (failed?.saved && next?.src === failed.src) {
      setProblem('The saved copy could not be played.')
      return
    }
    setProblem(null)
    setSource(next)
  }

  const fetching = job?.state === 'fetching'
  const versions = new Set(videos?.map((v) => v.version ?? 1))
  return (
    <>
      <div className="theme-dark relative flex aspect-video max-h-[68vh] w-full items-center justify-center overflow-hidden rounded bg-black">
        {source && !problem ? (
          <video
            key={source.src}
            ref={attachVideo}
            src={source.src}
            className="h-full w-full object-contain"
            aria-label={`${title}, ${anime}`}
            controls
            autoPlay={source.autoPlay}
            onPlay={() => {
              pauseMusic()
              setPlaying(true)
            }}
            onPause={() => setPlaying(false)}
            onVolumeChange={(e) =>
              saveVideoPrefs({
                ...loadVideoPrefs(),
                volume: e.currentTarget.volume,
                muted: e.currentTarget.muted
              })
            }
            onError={() => {
              setPlaying(false)
              if (source.saved) {
                void retry()
                return
              }
              setSource(null)
              // Main knows why: a dropped connection, or a file that is not a video.
              const id = source.id
              void api.themes
                .videoJob(id)
                .catch(() => null)
                .then((st) => {
                  if (!alive.current) return
                  setNote(
                    st?.state === 'failed' && st.error
                      ? `The stream stopped: ${st.error}`
                      : 'The stream stopped. Check the connection, then press Stream again.'
                  )
                  void qc.invalidateQueries({ queryKey: qk.themes.videoJob(id) })
                })
            }}
          />
        ) : (
          <div className="p-6 text-center text-sm text-gray-300" role="status">
            {problem ??
              (error
                ? errorMessage(error)
                : isFetching || busy === 'remove'
                  ? 'Loading…'
                  : videos && videos.length === 0
                    ? 'No videos are known for this song yet.'
                    : selected
                      ? `Not downloaded${selected.size ? ` · ${formatBytes(selected.size)}` : ''}. Nothing is fetched until you press Stream or Download.`
                      : 'Loading…')}
            {(problem || (error && !isFetching)) && (
              <div className="mt-3">
                <button className="btn-ghost" onClick={() => void retry()}>
                  Try again
                </button>
              </div>
            )}
            {!problem && !error && videos && videos.length === 0 && !isFetching && (
              <div className="mt-3">
                <button
                  className="btn-ghost"
                  disabled={busy != null}
                  onClick={() => void lookUp()}
                >
                  {busy === 'lookup' ? 'Looking up…' : 'Look up videos'}
                </button>
              </div>
            )}
            {!problem && selected && !selected.filePath && (
              <div className="mt-3">
                <button
                  className="btn-primary"
                  disabled={busy === 'remove'}
                  onClick={() => void startStream(selected)}
                >
                  Stream
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {selected && videos && (
        <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-3">
          <Field label="Version" className="min-w-[16rem] flex-1">
            <select
              className="input w-full"
              value={selected.id}
              disabled={busy === 'remove'}
              onChange={(e) => {
                setNote(null)
                setChoice(Number(e.target.value))
              }}
            >
              {videos.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.filePath ? 'Saved · ' : ''}
                  {themeVideoLabel(v, versions.size > 1)}
                  {v.episodes ? ` · Ep. ${v.episodes}` : ''}
                  {v.size ? ` · ${formatBytes(v.size)}` : ''}
                </option>
              ))}
            </select>
          </Field>
          <label className="flex items-center gap-2 py-2 text-sm">
            <input
              type="checkbox"
              checked={creditless}
              disabled={busy === 'remove'}
              onChange={(e) => {
                setCreditless(e.target.checked)
                savePreferCreditless(e.target.checked)
                const v =
                  videos && pickThemeVideo(videos, { creditless: e.target.checked, anySaved: false })
                setChoice(v?.id ?? null)
              }}
            />
            Prefer credit-free
          </label>
          {selected.filePath ? (
            <button
              className="btn-ghost"
              disabled={busy != null}
              onClick={() => void removeSaved(selected)}
            >
              {busy === 'remove' ? 'Removing…' : 'Remove saved copy'}
            </button>
          ) : (
            <button
              className="btn-ghost"
              disabled={busy != null}
              onClick={() => void download(selected)}
            >
              {busy === 'save'
                ? `Downloading…${job && job.written ? ` ${fetchedText(job)}` : ''}`
                : 'Download'}
            </button>
          )}
        </div>
      )}
      <p className="mt-2 min-h-[1rem] text-xs text-gray-400" role="status">
        {note ??
          (fetching && busy !== 'save' && job
            ? `Fetched ${fetchedText(job)}${job.keep ? ', keeping it' : ''}`
            : job?.state === 'ready' && !selected?.filePath
              ? 'Streamed in full. Download keeps it without fetching again; otherwise it is deleted when the app closes.'
              : null)}
      </p>
    </>
  )
}
