import { existsSync } from 'fs'
import { mkdir, open, readdir, stat, unlink } from 'fs/promises'
import { dirname, join } from 'path'
import { runWithActivitySignal } from './activityContext'
import { getSqlite } from './db/connection'
import { absoluteMediaPath, sanitizeFileBase } from './files'
import { fetchWithRetry } from './http'
import { streamResponseToFile } from './streamDownload'
import * as tasks from './tasks'
import { chooseThemes, fetchAnimeThemes, isThemeVideoUrl, syncThemeVideos, themeFileBase } from './themes'
import { THEME_VIDEO_PREFIX } from './themeVideoFiles'
import * as repo from './repos/themeVideoRepo'
import type { ThemeVideo } from '@shared/types'

// Opening and ending videos. They stream from AnimeThemes; the ones the user
// saves live in the theme audio folder, so every tool that moves, measures or
// backs up that folder carries them.
const MAX_THEME_VIDEO_BYTES = 1024 * 1024 * 1024
const SAVE_TIMEOUT_MS = 30 * 60_000
const EBML_MAGIC = Buffer.from([0x1a, 0x45, 0xdf, 0xa3]) // every WebM starts here

// A saved copy that was deleted outside the app falls back to streaming. The row
// keeps its path, so a folder that is only unmounted comes back by itself.
function withPresence(video: ThemeVideo): ThemeVideo {
  return video.filePath && !existsSync(absoluteMediaPath(video.filePath))
    ? { ...video, filePath: null }
    : video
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

// Each save is its own task rather than the shared import activity: several can
// run at once, and stopping one must not stop another or report over an import.
const saving = new Map<number, { job: Promise<ThemeVideo>; controller: AbortController }>()

// A second press while a save runs joins it.
export function save(videoId: number): Promise<ThemeVideo> {
  const running = saving.get(videoId)
  if (running) return running.job
  const controller = new AbortController()
  const job = runSave(videoId, controller).finally(() => saving.delete(videoId))
  saving.set(videoId, { job, controller })
  return job
}

// In the before-quit registry: an aborted download removes its partial file and
// writes no row after the database closes.
export function cancelThemeVideoSaves(): void {
  for (const { controller } of saving.values()) controller.abort()
}

async function runSave(videoId: number, controller: AbortController): Promise<ThemeVideo> {
  const video = repo.get(videoId)
  const theme = video?.themeId ? repo.theme(video.themeId) : null
  if (!video || !theme) throw new Error('Theme video not found')
  if (video.filePath && existsSync(absoluteMediaPath(video.filePath))) return video
  if (!isThemeVideoUrl(video.url)) throw new Error('This video has no AnimeThemes address')

  const task = tasks.create({
    kind: 'themeVideo',
    label: `Save video: ${themeFileBase(theme.anime, theme.slug, theme.title)}`,
    route: `/anime/${theme.mediaId}`,
    controls: { cancel: () => controller.abort() }
  })
  try {
    const filePath = await runWithActivitySignal(controller.signal, () =>
      download(video, theme, controller.signal, task)
    )
    task.settle({ state: 'done' })
    return { ...video, filePath }
  } catch (err) {
    if (controller.signal.aborted) {
      task.settle({ state: 'cancelled' })
      throw new tasks.TaskCancelledError('Saving the video')
    }
    task.settle({ state: 'error', error: err instanceof Error ? err.message : String(err) })
    throw err
  }
}

// What a crash mid-save left behind. A partial is named after the process that
// writes it, so one from this run belongs to a save still going (or one whose
// own cleanup is running) and is left alone.
async function sweepPartials(dir: string): Promise<void> {
  for (const name of await readdir(dir).catch(() => [] as string[])) {
    const pid = /\.webm\.part-(\d+)-\d+$/.exec(name)?.[1]
    if (pid && Number(pid) !== process.pid) await unlink(join(dir, name)).catch(() => {})
  }
}

// Follows redirects by hand, so no host but AnimeThemes' own is ever contacted.
async function fetchVideo(url: string): Promise<Response> {
  let current = url
  for (let hop = 0; hop < 5; hop++) {
    const res = await fetchWithRetry(current, { timeoutMs: SAVE_TIMEOUT_MS, redirect: 'manual' })
    if (res.status < 300 || res.status >= 400) return res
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
  signal: AbortSignal,
  task: tasks.TaskHandle
): Promise<string> {
  const relPath = `${THEME_VIDEO_PREFIX}${themeVideoFileName(theme, video.externalId)}`
  const destination = absoluteMediaPath(relPath)
  await mkdir(dirname(destination), { recursive: true })
  await sweepPartials(dirname(destination))
  const res = await fetchVideo(video.url)
  if (!res.ok) throw new Error(`AnimeThemes video download failed (${res.status})`)
  // Redirects are followed, so the address that answered is checked too.
  if (res.url && !isThemeVideoUrl(res.url)) {
    throw new Error('AnimeThemes sent the download to another site')
  }
  const declared = Number(res.headers.get('content-length')) || 0
  await streamResponseToFile(res, destination, {
    label: 'Theme video',
    maxInputBytes: MAX_THEME_VIDEO_BYTES,
    replace: true,
    signal,
    onProgress: (done, total) => {
      const size = total || (video.size ?? 0)
      task.progress({ detail: progressText(done, size), done, total: size })
    },
    validateTemp: async (path) => {
      await assertWebm(path)
      if (declared && (await stat(path)).size !== declared) {
        throw new Error('The video download was incomplete')
      }
    },
    // A stop before the rename removes the partial; one that lands during it is
    // handled below, before the database is touched (it may be closing).
    beforeCommit: () => signal.throwIfAborted()
  })
  if (signal.aborted) {
    await unlink(destination).catch(() => {})
    signal.throwIfAborted()
  }
  if (!repo.setFilePath(video.id, relPath)) {
    await unlink(destination).catch(() => {})
    throw new Error('This title was removed while its video was downloading')
  }
  return relPath
}

// Deletes the saved copy; the video streams again. The path is forgotten only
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
