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
import type { ThemeVideo } from '@shared/types'

// One theme the dialog can show; Previous and Next walk the list it was given.
export interface ThemeVideoTarget {
  themeId: number
  slug: string | null
  title: string | null
  anime: string
}

// Plays a theme's opening or ending video. It streams from AnimeThemes unless a
// copy was saved. The library's player (/watch) is for local files with episodes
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
  const music = usePlayerControls()
  const { claimMediaSession } = music

  // Music pauses rather than stops, so a 90-second opening does not cost the queue.
  const pauseMusic = useRef(music)
  pauseMusic.current = music
  // Once per opening: StrictMode runs this effect twice with the same stale
  // isPlaying, and a second toggle would start the music again.
  const pausedOnOpen = useRef(false)
  useEffect(() => {
    if (pausedOnOpen.current) return
    pausedOnOpen.current = true
    if (pauseMusic.current.isPlaying) pauseMusic.current.toggle()
  }, [])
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

function sourceOf(v: ThemeVideo): { id: number; src: string } {
  return { id: v.id, src: mediaUrl(v.filePath) ?? v.url }
}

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
  // Songs saved before videos existed have no rows yet. Opening this dialog is
  // the user asking for the video, so the first open looks them up.
  const {
    data: videos,
    error,
    isFetching,
    refetch
  } = useQuery({
    queryKey: qk.themes.videos(themeId),
    queryFn: async () => {
      const known = await api.themes.videos(themeId)
      return known.length ? known : api.themes.fetchVideos(themeId)
    },
    retry: false,
    // Read again on every opening: a saved copy may have been deleted or its
    // drive unplugged since. Only an empty list reaches the network.
    staleTime: 0,
    refetchOnWindowFocus: false
  })

  const [creditless, setCreditless] = useState(loadPreferCreditless)
  const [choice, setChoice] = useState<number | null>(null)
  const [busy, setBusy] = useState<'save' | 'remove' | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  // What is mounted. Saving a copy mid-play must not restart the video, so the
  // source changes only with the version or when its file is deleted.
  const [source, setSource] = useState<{ id: number; src: string } | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const alive = useRef(true)
  const fellBack = useRef(new Set<number>())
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
  useEffect(() => {
    const v = selectedRef.current
    setProblem(null)
    setSource(v ? sourceOf(v) : null)
  }, [selectedId])

  // Every <video> this mounts, a retry included, starts at the remembered volume.
  const attachVideo = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el
    if (!el) return
    const prefs = loadVideoPrefs()
    el.volume = prefs.volume
    el.muted = prefs.muted
    // Space and the arrow keys belong to the video until another control is used.
    if (document.activeElement?.getAttribute('role') === 'dialog') el.focus()
  }, [])

  // The saved copy may have appeared or vanished since the list was read, so a
  // retry reads it again and plays whichever exists now.
  async function retry(afterError = false): Promise<void> {
    const failed = source?.src
    const { data } = await refetch()
    if (!alive.current) return
    const v = data?.find((row) => row.id === selectedRef.current?.id)
    const next = v ? sourceOf(v) : null
    // The copy is still there, so the file itself is what fails. (A video gone
    // from the list needs nothing here: the picker moves on and mounts another.)
    if (afterError && next?.src === failed) {
      setProblem('The saved copy could not be played.')
      return
    }
    if (next) setSource(next)
    setProblem(null)
  }

  const { claimMediaSession } = usePlayerControls()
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

  async function save(v: ThemeVideo): Promise<void> {
    setBusy('save')
    setNote(null)
    setChoice(v.id)
    try {
      await api.themes.saveVideo(v.id)
      await qc.invalidateQueries({ queryKey: qk.themes.videos(themeId) })
      if (alive.current) setNote('Saved for offline.')
    } catch (e) {
      if (alive.current) setNote(errorMessage(e))
    } finally {
      if (alive.current) setBusy(null)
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
      if (alive.current) {
        setProblem(null)
        // The picker may have moved on while the file was being deleted.
        const now = selectedRef.current
        setSource(!now ? null : now.id === v.id ? { id: v.id, src: v.url } : sourceOf(now))
      }
    } catch (e) {
      if (alive.current) {
        setNote(errorMessage(e))
        setSource(sourceOf(v))
      }
    } finally {
      if (alive.current) setBusy(null)
    }
  }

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
            autoPlay
            onPlay={() => setPlaying(true)}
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
              // A saved copy that has gone missing since the list was read: read
              // it again, which streams instead. Once, so a broken file stops.
              if (source.src.startsWith('navimg:') && !fellBack.current.has(source.id)) {
                fellBack.current.add(source.id)
                void retry(true)
                return
              }
              setProblem(
                source.src.startsWith('navimg:')
                  ? 'The saved copy could not be played.'
                  : 'The video could not be streamed. Check the connection, or try another version.'
              )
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
                    ? 'AnimeThemes has no video for this song.'
                    : 'Loading…')}
            {(problem || (error && !isFetching)) && (
              <div className="mt-3">
                <button
                  className="btn-ghost"
                  onClick={() => void retry()}
                >
                  Try again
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
                const v = videos && pickThemeVideo(videos, { creditless: e.target.checked, anySaved: false })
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
            <button className="btn-ghost" disabled={busy != null} onClick={() => void save(selected)}>
              {busy === 'save' ? 'Saving…' : 'Save for offline'}
            </button>
          )}
        </div>
      )}
      <p className="mt-2 min-h-[1rem] text-xs text-gray-400" role="status">
        {note}
      </p>
    </>
  )
}
