import { EventEmitter } from 'events'
import { existsSync, statSync, unlinkSync } from 'fs'
import { mkdir, open, readdir, stat, unlink } from 'fs/promises'
import { dirname, join } from 'path'
import { runWithActivitySignal } from './activityContext'
import { getSqlite } from './db/connection'
import { absoluteMediaPath, sanitizeFileBase } from './files'
import { fetchWithRetry } from './http'
import { parseByteRange } from './httpRange'
import { streamResponseToFile } from './streamDownload'
import * as tasks from './tasks'
import { chooseThemes, fetchAnimeThemes, isThemeVideoUrl, syncThemeVideos, themeFileBase } from './themes'
import { THEME_VIDEO_PREFIX } from './themeVideoFiles'
import {
  nextRead,
  servesTailUpstream,
  upstreamRangeMatches,
  type StreamJobState
} from './themeVideoStreamCore'
import * as repo from './repos/themeVideoRepo'
import type { ThemeVideo, ThemeVideoJob } from '@shared/types'

// Opening and ending videos from AnimeThemes, fetched only when the user presses
// Stream or Download. The ones the user keeps live in the theme audio folder, so
// every tool that moves, measures or backs up that folder carries them.
const MAX_THEME_VIDEO_BYTES = 1024 * 1024 * 1024
const SAVE_TIMEOUT_MS = 30 * 60_000
const EBML_MAGIC = Buffer.from([0x1a, 0x45, 0xdf, 0xa3]) // every WebM starts here

// A saved copy that was deleted outside the app shows as not saved. The row
// keeps its path, so a folder that is only unmounted comes back by itself.
function withPresence(video: ThemeVideo): ThemeVideo {
  return video.filePath && !existsSync(absoluteMediaPath(video.filePath))
    ? { ...video, filePath: null }
    : video
}

// The downloaded videos still on disk and their size, for the Songs page header.
export function savedSummary(): { savedVideos: number; savedVideoBytes: number } {
  let savedVideos = 0
  let savedVideoBytes = 0
  for (const rel of repo.savedFiles()) {
    try {
      savedVideoBytes += statSync(absoluteMediaPath(rel)).size
      savedVideos += 1
    } catch {
      // Missing (deleted outside the app or an unplugged drive): not counted.
    }
  }
  return { savedVideos, savedVideoBytes }
}

export function list(themeId: number): ThemeVideo[] {
  return repo.listForTheme(themeId).map(withPresence)
}

// Asks AnimeThemes for a title's videos. Touches theme_video only: songs, hearts
// and artists are the theme import's business.
export async function fetchForTheme(themeId: number): Promise<ThemeVideo[]> {
  const theme = repo.theme(themeId)
  if (!theme) throw new Error('Theme song not found')
  if (!theme.anilistId || !theme.externalId) {
    throw new Error('This song has no AnimeThemes id to find a video for')
  }
  const themes = await fetchAnimeThemes(theme.anilistId)
  if (!themes) throw new Error('AnimeThemes found no match for this anime')
  const db = getSqlite()
  db.transaction(() => syncThemeVideos(db, theme.mediaId, chooseThemes(db, theme.mediaId, themes)))()
  return list(themeId)
}

// The AnimeThemes id makes the name unique: two versions of one opening never
// share a file.
export function themeVideoFileName(theme: repo.ThemeRef, externalId: string): string {
  const base = sanitizeFileBase(themeFileBase(theme.anime, theme.slug, theme.title))
  return `${base} [${externalId.replace(/\D/g, '')}].webm`
}

async function assertWebm(path: string): Promise<void> {
  const file = await open(path, 'r')
  try {
    const head = Buffer.alloc(EBML_MAGIC.length)
    await file.read(head, 0, head.length, 0)
    if (!head.equals(EBML_MAGIC)) throw new Error('AnimeThemes did not send a video')
  } finally {
    await file.close()
  }
}

function progressText(done: number, total: number): string {
  const mb = (n: number): string => (n / 1e6).toFixed(1)
  return total ? `${mb(done)} of ${mb(total)} MB` : `${mb(done)} MB`
}

// One fetch per video, whichever button started it. Stream fetches the whole
// file into a partial beside the saved videos and holds it there; Download
// starts the same job or tells a running or finished one to keep its file, so
// watching first and keeping afterwards never fetches twice. A partial nobody
// keeps is deleted when its dialog stops it unfinished, and at quit.
interface Job {
  videoId: number
  controller: AbortController
  keep: boolean
  state: StreamJobState
  written: number
  // The response's declared length; -1 until it answers, 0 when it declares none.
  total: number
  tmpPath: string | null
  finalPath: string | null
  url: string
  error: string | null
  events: EventEmitter
  release: (() => void) | null
  promise: Promise<ThemeVideo>
}

const jobs = new Map<number, Job>()

function changed(job: Job): void {
  job.events.emit('change')
}

// A job that failed, or was stopped and has not finished winding down, cannot
// be joined: the next press starts a new one.
function liveJob(videoId: number): Job | null {
  const job = jobs.get(videoId)
  return job && job.state !== 'failed' && !job.controller.signal.aborted ? job : null
}

// Download: keep the file. A running or held stream is kept as it is.
export function save(videoId: number): Promise<ThemeVideo> {
  const job = liveJob(videoId)
  if (job) {
    job.keep = true
    job.release?.()
    return job.promise
  }
  return startJob(videoId, true).promise
}

// Stream: fetch the file for the player without keeping it. Returns at once;
// the player follows the job through navimg://themestream/<id>.
export function stream(videoId: number): ThemeVideoJob {
  const video = repo.get(videoId)
  if (video?.filePath && existsSync(absoluteMediaPath(video.filePath))) return jobStatus(videoId)
  if (!liveJob(videoId)) {
    // A failed stream reports through jobStatus and the player; Download reports
    // its own failure to the caller that awaits it.
    startJob(videoId, false).promise.catch(() => {})
  }
  return jobStatus(videoId)
}

// The dialog closed or moved on: an unfinished stream nobody kept stops and its
// partial is deleted. A finished one is held until quit, and a kept one goes on.
export function stopStream(videoId: number): void {
  const job = jobs.get(videoId)
  if (job && !job.keep && job.state === 'fetching') job.controller.abort()
}

export function jobStatus(videoId: number): ThemeVideoJob {
  const job = jobs.get(videoId)
  if (job) {
    return {
      state: job.state,
      written: job.written,
      total: Math.max(job.total, 0),
      keep: job.keep,
      error: job.error
    }
  }
  const video = repo.get(videoId)
  const saved = !!video?.filePath && existsSync(absoluteMediaPath(video.filePath))
  return { state: saved ? 'saved' : 'idle', written: 0, total: 0, keep: saved, error: null }
}

// In the before-quit registry: every job stops, a held stream included, and no
// row is written after the database closes. The partials are removed here too,
// since the app may exit before the aborted pipelines clean up after themselves
// (a crash's leftovers are swept by the next fetch).
export function cancelThemeVideoSaves(): void {
  for (const job of jobs.values()) {
    job.controller.abort()
    if (job.tmpPath && job.state !== 'saved') {
      try {
        unlinkSync(job.tmpPath)
      } catch {
        // Still open on Windows, or already gone; the next fetch sweeps it.
      }
    }
  }
}

// Tests only: forget every job (each test builds a fresh database).
export function __resetJobs(): void {
  cancelThemeVideoSaves()
  jobs.clear()
}

function startJob(videoId: number, keep: boolean): Job {
  const controller = new AbortController()
  const job: Job = {
    videoId,
    controller,
    keep,
    state: 'fetching',
    written: 0,
    total: -1,
    tmpPath: null,
    finalPath: null,
    url: '',
    error: null,
    events: new EventEmitter(),
    release: null,
    promise: Promise.resolve(null as never)
  }
  job.events.setMaxListeners(0)
  jobs.set(videoId, job)
  job.promise = runJob(job).then(
    (video) => {
      if (jobs.get(videoId) === job) jobs.delete(videoId)
      return video
    },
    (err) => {
      job.state = 'failed'
      job.error = err instanceof Error ? err.message : String(err)
      // A stopped job leaves nothing behind; a failed one stays to say why until
      // the next press replaces it.
      if (jobs.get(videoId) === job && controller.signal.aborted) jobs.delete(videoId)
      changed(job)
      throw err
    }
  )
  return job
}

async function runJob(job: Job): Promise<ThemeVideo> {
  const { videoId, controller } = job
  const video = repo.get(videoId)
  const theme = video?.themeId ? repo.theme(video.themeId) : null
  if (!video || !theme) throw new Error('Theme video not found')
  if (video.filePath && existsSync(absoluteMediaPath(video.filePath))) {
    job.state = 'saved'
    changed(job)
    return video
  }
  if (!isThemeVideoUrl(video.url)) throw new Error('This video has no AnimeThemes address')
  job.url = video.url

  const task = tasks.create({
    kind: 'themeVideo',
    label: `Video: ${themeFileBase(theme.anime, theme.slug, theme.title)}`,
    route: `/anime/${theme.mediaId}`,
    controls: { cancel: () => controller.abort() }
  })
  try {
    const filePath = await runWithActivitySignal(controller.signal, () =>
      download(video, theme, job, task)
    )
    task.settle({ state: 'done' })
    return { ...video, filePath }
  } catch (err) {
    if (controller.signal.aborted) {
      task.settle({ state: 'cancelled' })
      throw new tasks.TaskCancelledError('Fetching the video')
    }
    task.settle({ state: 'error', error: err instanceof Error ? err.message : String(err) })
    throw err
  }
}

// What a crash mid-fetch left behind. A partial is named after the process that
// writes it, so one from this run belongs to a fetch still going (or one whose
// own cleanup is running) and is left alone.
async function sweepPartials(dir: string): Promise<void> {
  for (const name of await readdir(dir).catch(() => [] as string[])) {
    const pid = /\.webm\.part-(\d+)-\d+$/.exec(name)?.[1]
    if (pid && Number(pid) !== process.pid) await unlink(join(dir, name)).catch(() => {})
  }
}

// Follows redirects by hand, so no host but AnimeThemes' own is ever contacted.
async function fetchVideo(
  url: string,
  extra?: { headers?: Record<string, string>; taskSignal?: AbortSignal }
): Promise<Response> {
  let current = url
  for (let hop = 0; hop < 5; hop++) {
    const res = await fetchWithRetry(current, {
      timeoutMs: SAVE_TIMEOUT_MS,
      redirect: 'manual',
      ...extra
    })
    if (res.status < 300 || res.status >= 400) {
      // Redirects are followed, so the address that answered is checked too.
      if (res.url && !isThemeVideoUrl(res.url)) {
        await res.body?.cancel().catch(() => {})
        throw new Error('AnimeThemes sent the download to another site')
      }
      return res
    }
    await res.body?.cancel().catch(() => {})
    const location = res.headers.get('location')
    const next = location ? new URL(location, current).toString() : null
    if (!isThemeVideoUrl(next)) throw new Error('AnimeThemes sent the download to another site')
    current = next
  }
  throw new Error('AnimeThemes redirected the download too many times')
}

async function download(
  video: ThemeVideo & { externalId: string },
  theme: repo.ThemeRef,
  job: Job,
  task: tasks.TaskHandle
): Promise<string> {
  const signal = job.controller.signal
  const relPath = `${THEME_VIDEO_PREFIX}${themeVideoFileName(theme, video.externalId)}`
  const destination = absoluteMediaPath(relPath)
  await mkdir(dirname(destination), { recursive: true })
  await sweepPartials(dirname(destination))
  const res = await fetchVideo(video.url)
  if (!res.ok) throw new Error(`AnimeThemes video download failed (${res.status})`)
  const declared = Number(res.headers.get('content-length')) || 0
  job.total = declared
  changed(job)
  await streamResponseToFile(res, destination, {
    label: 'Theme video',
    maxInputBytes: MAX_THEME_VIDEO_BYTES,
    replace: true,
    signal,
    onTemp: (path) => {
      job.tmpPath = path
    },
    onProgress: (done, total) => {
      job.written = done
      changed(job)
      const size = total || (video.size ?? 0)
      task.progress({ detail: progressText(done, size), done, total: size })
    },
    validateTemp: async (path) => {
      await assertWebm(path)
      if (declared && (await stat(path)).size !== declared) {
        throw new Error('The video download was incomplete')
      }
    },
    // The file is complete and checked. A stream nobody kept waits here, held
    // for the player, until Download keeps it or a stop or quit deletes it.
    beforeCommit: async () => {
      signal.throwIfAborted()
      job.state = 'ready'
      changed(job)
      if (!job.keep) {
        // A held file is not work in progress; a kept one ends with its commit.
        task.settle({ state: 'done' })
        await new Promise<void>((resolve, reject) => {
          job.release = resolve
          signal.addEventListener('abort', () => reject(signal.reason), { once: true })
        })
      }
      // A stop or quit that lands now is handled below, before the database is
      // touched (it may be closing).
      signal.throwIfAborted()
      // Set before the rename, so a reader that loses the partial finds the file.
      job.finalPath = destination
    }
  })
  if (signal.aborted) {
    await unlink(destination).catch(() => {})
    signal.throwIfAborted()
  }
  if (!repo.setFilePath(video.id, relPath)) {
    job.finalPath = null
    await unlink(destination).catch(() => {})
    throw new Error('This title was removed while its video was downloading')
  }
  job.state = 'saved'
  changed(job)
  return relPath
}

const STREAM_HEADERS = {
  'content-type': 'video/webm',
  'accept-ranges': 'bytes',
  'access-control-allow-origin': '*',
  'access-control-expose-headers': 'content-length, content-range'
}

// Resolves on the job's next change, or after `ms` at most: the writer can lag
// the byte count a little, so a read that finds nothing yet looks again soon.
function nextChange(job: Job, ms: number): Promise<void> {
  return new Promise((resolve) => {
    const done = (): void => {
      clearTimeout(timer)
      job.events.off('change', done)
      resolve()
    }
    const timer = setTimeout(done, ms)
    job.events.on('change', done)
  })
}

async function until(job: Job, ready: () => boolean): Promise<void> {
  while (!ready()) await nextChange(job, 1000)
}

// One slice, opened and closed again, so no handle outlives the read (Windows
// would refuse the rename that keeps the file). The partial becomes the saved
// file mid-play; a read that loses one finds the other.
async function readSlice(job: Job, from: number, to: number): Promise<Buffer> {
  const paths = job.state === 'saved' ? [job.finalPath, job.tmpPath] : [job.tmpPath, job.finalPath]
  for (const path of paths) {
    if (!path) continue
    try {
      const file = await open(path, 'r')
      try {
        const buf = Buffer.alloc(to - from + 1)
        const { bytesRead } = await file.read(buf, 0, buf.length, from)
        return buf.subarray(0, bytesRead)
      } finally {
        await file.close()
      }
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err
    }
  }
  // Not created yet: the writer opens the partial a moment after the job starts.
  return Buffer.alloc(0)
}

function growingBody(job: Job, start: number, end: number): ReadableStream<Uint8Array> {
  let pos = start
  let cancelled = false
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (!cancelled) {
        // A failed or stopped fetch deletes its partial: nothing more can be read.
        if (job.state === 'failed') {
          return controller.error(new Error('The video stopped downloading'))
        }
        const step = nextRead(pos, end, job.written, job.state)
        if (step.kind === 'done') return controller.close()
        if (step.kind === 'fail') return controller.error(new Error('The video stopped downloading'))
        if (step.kind === 'read') {
          const slice = await readSlice(job, step.from, step.to)
          if (slice.length) {
            pos += slice.length
            controller.enqueue(new Uint8Array(slice))
            return
          }
          // A complete file that cannot be read has gone; the writer only lags
          // while the fetch runs.
          if (job.state !== 'fetching') {
            return controller.error(new Error('The video file is gone'))
          }
        }
        await nextChange(job, 250)
      }
    },
    cancel() {
      cancelled = true
    }
  })
}

// The last bytes of a file still downloading, fetched on their own (see
// TAIL_BYTES). Null when AnimeThemes does not answer with exactly that range.
async function fetchTail(job: Job, start: number, end: number): Promise<Response | null> {
  try {
    // Stops with the job: a closed dialog or quit cancels it too.
    const res = await fetchVideo(job.url, {
      headers: { range: `bytes=${start}-${end}` },
      taskSignal: job.controller.signal
    })
    if (res.status !== 206 || !upstreamRangeMatches(res.headers.get('content-range'), start, end, job.total)) {
      await res.body?.cancel().catch(() => {})
      return null
    }
    return new Response(res.body, {
      status: 206,
      headers: {
        ...STREAM_HEADERS,
        'content-range': `bytes ${start}-${end}/${job.total}`,
        'content-length': String(end - start + 1)
      }
    })
  } catch {
    return null
  }
}

// navimg://themestream/<id>: the player's view of a video being fetched. With no
// fetch under way it hands back the saved file's path for the plain file branch,
// or null when there is nothing to play.
export async function streamRequest(videoId: number, request: Request): Promise<Response | string | null> {
  const job = jobs.get(videoId)
  if (!job) return repo.get(videoId)?.filePath ?? null
  await until(job, () => job.total >= 0 || job.state !== 'fetching')
  // A response that declared no length plays once it is complete.
  if (job.total === 0) await until(job, () => job.state !== 'fetching')
  if (job.state === 'failed') return null
  // Already saved before this job could fetch anything.
  if (job.total < 0) return repo.get(videoId)?.filePath ?? null
  const size = job.total || job.written
  const range = parseByteRange(request.headers.get('range'), size)
  if (range === 'unsatisfiable') {
    return new Response(null, {
      status: 416,
      headers: { ...STREAM_HEADERS, 'content-range': `bytes */${size}` }
    })
  }
  const start = range ? range.start : 0
  const end = range ? range.end : size - 1
  if (servesTailUpstream(start, size, job.written, job.state)) {
    const tail = await fetchTail(job, start, end)
    if (tail) return tail
  }
  return new Response(growingBody(job, start, end) as unknown as BodyInit, {
    status: range ? 206 : 200,
    headers: range
      ? {
          ...STREAM_HEADERS,
          'content-range': `bytes ${start}-${end}/${size}`,
          'content-length': String(end - start + 1)
        }
      : { ...STREAM_HEADERS, 'content-length': String(size) }
  })
}

// Deletes the saved copy; the video can be streamed or downloaded again. The path is forgotten only
// once the file is gone, so a locked file can be retried.
export async function removeSaved(videoId: number): Promise<void> {
  const video = repo.get(videoId)
  if (!video?.filePath) return
  if (!video.filePath.startsWith(THEME_VIDEO_PREFIX)) throw new Error('Not a saved theme video')
  try {
    await unlink(absoluteMediaPath(video.filePath))
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err
  }
  repo.setFilePath(videoId, null)
}
