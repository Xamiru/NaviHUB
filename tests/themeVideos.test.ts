import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'
import type { ThemeVideo } from '../src/shared/types'

let db: Database.Database
let root: string
let respond: (init?: { headers?: Record<string, string> }) => Response
const fetched: string[] = []

vi.mock('../src/main/db/connection', () => ({ getSqlite: () => db }))
vi.mock('../src/main/files', () => ({
  absoluteMediaPath: (rel: string) => join(root, rel),
  sanitizeFileBase: (s: string) => s.replace(/[/\\:*?"<>|]+/g, ' ')
}))
vi.mock('../src/main/progress', () => ({ updateActivity: () => {} }))
vi.mock('../src/main/http', () => ({
  MAX_API_RESPONSE_BYTES: 1,
  fetchWithRetry: async (url: string, init?: { headers?: Record<string, string> }) => {
    fetched.push(url)
    return respond(init)
  }
}))

import * as themeVideos from '../src/main/themeVideos'
import * as tasks from '../src/main/tasks'
import * as repo from '../src/main/repos/themeVideoRepo'
import { deleteSavedVideoFiles } from '../src/main/themeVideoFiles'
import { pickThemeVideo, themeVideoLabel } from '../src/shared/themeVideo'

const WEBM = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(60, 7)])
const ok = (body: Buffer = WEBM, length = body.length): Response =>
  new Response(new Uint8Array(body), { headers: { 'content-length': String(length) } })

let mediaId: number
let themeId: number
let videoId: number

beforeEach(() => {
  db = createTestDb()
  root = mkdtempSync(join(tmpdir(), 'navihub-theme-video-'))
  fetched.length = 0
  tasks.__reset()
  respond = () => ok()
  mediaId = Number(
    db
      .prepare(
        `INSERT INTO media_item (media_type, title, external_source, external_id)
         VALUES ('anime', 'Re:ZERO', 'anilist', '1')`
      )
      .run().lastInsertRowid
  )
  themeId = Number(
    db
      .prepare(
        `INSERT INTO theme_song (media_id, slug, title, external_source, external_id)
         VALUES (?, 'OP1', 'Redo', 'animethemes', '50')`
      )
      .run(mediaId).lastInsertRowid
  )
  videoId = Number(
    db
      .prepare(
        `INSERT INTO theme_video (media_id, theme_external_id, external_id, url, size)
         VALUES (?, '50', '777', 'https://v.animethemes.moe/ReZero-OP1.webm', 64)`
      )
      .run(mediaId).lastInsertRowid
  )
})
afterEach(async () => {
  themeVideos.__resetJobs()
  await tick()
  rmSync(root, { recursive: true, force: true })
})

const tick = (ms = 30): Promise<void> => new Promise((r) => setTimeout(r, ms))
// A response whose body arrives when the test says so.
function held(total = WEBM.length): {
  response: Response
  push: (b: Buffer) => void
  end: () => void
  fail: () => void
} {
  let ctrl!: ReadableStreamDefaultController<Uint8Array>
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      ctrl = c
    }
  })
  return {
    response: new Response(body, { headers: { 'content-length': String(total) } }),
    push: (b) => ctrl.enqueue(new Uint8Array(b)),
    end: () => ctrl.close(),
    fail: () => ctrl.error(new Error('connection reset'))
  }
}
async function waitState(state: string): Promise<void> {
  for (let i = 0; i < 200; i++) {
    if (themeVideos.jobStatus(videoId).state === state) return
    await tick(10)
  }
  throw new Error(`never reached ${state}: ${themeVideos.jobStatus(videoId).state}`)
}

const path = (): string | null =>
  db.prepare('SELECT file_path FROM theme_video WHERE id=?').pluck().get(videoId) as string | null
const folder = (): string[] => {
  const dir = join(root, 'audio/theme-videos')
  return existsSync(dir) ? readdirSync(dir) : []
}

describe('saving a theme video', () => {
  it('downloads it beside the theme audio under a readable, unique name', async () => {
    const saved = await themeVideos.save(videoId)
    expect(saved.filePath).toBe('audio/theme-videos/Re ZERO OP1 - Redo [777].webm')
    expect(readFileSync(join(root, saved.filePath!))).toEqual(WEBM)
    expect(themeVideos.list(themeId)[0].filePath).toBe(saved.filePath)
    // Already saved: no second download.
    await themeVideos.save(videoId)
    expect(fetched).toHaveLength(1)
  })

  it('joins a save that is already running', async () => {
    await Promise.all([themeVideos.save(videoId), themeVideos.save(videoId)])
    expect(fetched).toHaveLength(1)
  })

  it.each([
    ['an error page', () => ok(Buffer.from('<html>blocked</html>'))],
    ['a truncated file', () => ok(WEBM, WEBM.length + 10)],
    ['an HTTP error', () => new Response('no', { status: 503 })]
  ])('leaves nothing behind after %s', async (_name, reply) => {
    respond = reply
    await expect(themeVideos.save(videoId)).rejects.toThrow()
    expect(path()).toBeNull()
    expect(folder()).toEqual([])
    // A failed save can be tried again.
    respond = () => ok()
    expect((await themeVideos.save(videoId)).filePath).toBeTruthy()
  })

  it('refuses an address outside AnimeThemes', async () => {
    db.prepare(`UPDATE theme_video SET url='https://evil.test/a.webm'`).run()
    await expect(themeVideos.save(videoId)).rejects.toThrow('AnimeThemes address')
    expect(fetched).toEqual([])
  })

  it('refuses a redirect to another site', async () => {
    respond = () => Object.defineProperty(ok(), 'url', { value: 'https://evil.test/a.webm' })
    await expect(themeVideos.save(videoId)).rejects.toThrow('another site')
    expect(folder()).toEqual([])
  })

  it('follows a redirect within AnimeThemes, and never contacts another site', async () => {
    const hops = [
      () => new Response(null, { status: 302, headers: { location: '/moved/ReZero-OP1.webm' } }),
      () => ok()
    ]
    respond = () => hops.shift()!()
    expect((await themeVideos.save(videoId)).filePath).toBeTruthy()
    expect(fetched).toEqual([
      'https://v.animethemes.moe/ReZero-OP1.webm',
      'https://v.animethemes.moe/moved/ReZero-OP1.webm'
    ])

    await themeVideos.removeSaved(videoId)
    fetched.length = 0
    respond = () => new Response(null, { status: 301, headers: { location: 'https://evil.test/a.webm' } })
    await expect(themeVideos.save(videoId)).rejects.toThrow('another site')
    expect(fetched).toEqual(['https://v.animethemes.moe/ReZero-OP1.webm'])
    expect(folder()).toEqual([])
  })

  it('accepts a complete file whose size differs from the listing', async () => {
    db.prepare('UPDATE theme_video SET size=999').run()
    expect((await themeVideos.save(videoId)).filePath).toBeTruthy()
  })

  it('stops on quit: no partial file, no row, and the task reads cancelled', async () => {
    respond = () =>
      new Response(
        new ReadableStream({
          start(c) {
            c.enqueue(new Uint8Array(WEBM)) // never closes
          }
        })
      )
    const job = themeVideos.save(videoId)
    const settled = expect(job).rejects.toThrow(/cancel/i)
    await new Promise((r) => setTimeout(r, 50))
    expect(folder()).toHaveLength(1)
    themeVideos.cancelThemeVideoSaves()
    await settled
    expect(folder()).toEqual([])
    expect(path()).toBeNull()
  })

  it("sweeps the partial an earlier run left, and nothing of this run's", async () => {
    mkdirSync(join(root, 'audio/theme-videos'), { recursive: true })
    const live = `Other [2].webm.part-${process.pid}-9`
    writeFileSync(join(root, 'audio/theme-videos/Old [1].webm.part-123-4'), 'x')
    writeFileSync(join(root, 'audio/theme-videos', live), 'x')
    writeFileSync(join(root, 'audio/theme-videos/Mine.webm'), 'x')
    await themeVideos.save(videoId)
    expect(folder().sort()).toEqual([live, 'Mine.webm', 'Re ZERO OP1 - Redo [777].webm'].sort())
  })

  it('removes the file when the title was deleted during the download', async () => {
    respond = () => {
      db.prepare('DELETE FROM media_item WHERE id=?').run(mediaId)
      return ok()
    }
    await expect(themeVideos.save(videoId)).rejects.toThrow('removed while')
    expect(folder()).toEqual([])
  })
})

describe('streaming a theme video', () => {
  it('holds a finished stream without saving it, and Download keeps it with no second fetch', async () => {
    themeVideos.stream(videoId)
    await waitState('ready')
    expect(path()).toBeNull()
    expect(folder()).toHaveLength(1)
    expect(folder()[0]).toMatch(/\.webm\.part-/)
    // Closing the dialog leaves a finished stream for a later Download.
    themeVideos.stopStream(videoId)
    await tick()
    expect(themeVideos.jobStatus(videoId).state).toBe('ready')
    const saved = await themeVideos.save(videoId)
    expect(saved.filePath).toBe('audio/theme-videos/Re ZERO OP1 - Redo [777].webm')
    expect(folder()).toEqual(['Re ZERO OP1 - Redo [777].webm'])
    expect(readFileSync(join(root, saved.filePath!))).toEqual(WEBM)
    expect(fetched).toHaveLength(1)
    expect(themeVideos.jobStatus(videoId).state).toBe('saved')
  })

  it('keeps a stream that Download joined while it was still fetching', async () => {
    const r = held()
    respond = () => r.response
    themeVideos.stream(videoId)
    await tick()
    const saving = themeVideos.save(videoId)
    expect(themeVideos.jobStatus(videoId).keep).toBe(true)
    themeVideos.stopStream(videoId) // a kept fetch goes on
    r.push(WEBM)
    r.end()
    expect((await saving).filePath).toBeTruthy()
    expect(fetched).toHaveLength(1)
  })

  it('stops an unfinished stream nobody kept and deletes its partial', async () => {
    const r = held()
    respond = () => r.response
    themeVideos.stream(videoId)
    r.push(WEBM.subarray(0, 10))
    await tick()
    expect(folder()).toHaveLength(1)
    themeVideos.stopStream(videoId)
    await waitState('idle')
    expect(folder()).toEqual([])
    expect(path()).toBeNull()
  })

  it('deletes a held stream at quit', async () => {
    themeVideos.stream(videoId)
    await waitState('ready')
    themeVideos.cancelThemeVideoSaves()
    await waitState('idle')
    expect(folder()).toEqual([])
    expect(path()).toBeNull()
  })

  it('reports a failed stream until the next press', async () => {
    respond = () => new Response('no', { status: 503 })
    themeVideos.stream(videoId)
    await waitState('failed')
    expect(themeVideos.jobStatus(videoId).error).toMatch(/503/)
    respond = () => ok()
    themeVideos.stream(videoId)
    await waitState('ready')
  })

  it('does not fetch a video that is already saved', async () => {
    await themeVideos.save(videoId)
    expect(themeVideos.stream(videoId).state).toBe('saved')
    expect(fetched).toHaveLength(1)
  })
})

describe('the player reading a stream', () => {
  const req = (range?: string): Request =>
    new Request('navimg://themestream/1', { headers: range ? { range } : {} })

  it('serves the bytes as they arrive, then the saved file once kept', async () => {
    const r = held()
    respond = () => r.response
    themeVideos.stream(videoId)
    const res = (await themeVideos.streamRequest(videoId, req('bytes=0-'))) as Response
    expect(res.status).toBe(206)
    expect(res.headers.get('content-range')).toBe(`bytes 0-${WEBM.length - 1}/${WEBM.length}`)
    const body = res.arrayBuffer()
    r.push(WEBM.subarray(0, 20))
    await tick()
    r.push(WEBM.subarray(20))
    r.end()
    expect(Buffer.from(await body)).toEqual(WEBM)
    await themeVideos.save(videoId)
    expect(await themeVideos.streamRequest(videoId, req())).toBe(
      'audio/theme-videos/Re ZERO OP1 - Redo [777].webm'
    )
  })

  it('keeps reading when Download turns the partial into the saved file', async () => {
    const big = Buffer.concat([WEBM, Buffer.alloc(600_000, 3)])
    respond = () => ok(big)
    themeVideos.stream(videoId)
    await waitState('ready')
    const res = (await themeVideos.streamRequest(videoId, req())) as Response
    const reader = res.body!.getReader()
    const first = await reader.read()
    expect(first.value!.length).toBeLessThan(big.length)
    await themeVideos.save(videoId)
    expect(folder()).toEqual(['Re ZERO OP1 - Redo [777].webm'])
    // The reader started on the partial and finishes on the renamed file.
    const parts = [Buffer.from(first.value!)]
    for (let r = await reader.read(); !r.done; r = await reader.read()) parts.push(Buffer.from(r.value))
    expect(Buffer.concat(parts)).toEqual(big)
    expect(fetched).toHaveLength(1)
  })

  it('ends a response when its stream is stopped', async () => {
    const r = held()
    respond = () => r.response
    themeVideos.stream(videoId)
    const res = (await themeVideos.streamRequest(videoId, req())) as Response
    const body = res.arrayBuffer()
    r.push(WEBM.subarray(0, 10))
    await tick()
    themeVideos.stopStream(videoId)
    await expect(body).rejects.toThrow()
  })

  it('ends a response when the connection drops mid-stream', async () => {
    const r = held()
    respond = () => r.response
    themeVideos.stream(videoId)
    r.push(WEBM.subarray(0, 20))
    await tick()
    const res = (await themeVideos.streamRequest(videoId, req())) as Response
    const body = res.arrayBuffer()
    r.fail()
    await expect(body).rejects.toThrow()
    expect(themeVideos.jobStatus(videoId).state).toBe('failed')
    expect(folder()).toEqual([])
  })

  it('fetches the end of the file on its own while the download has not reached it', async () => {
    const total = 4 * 1024 * 1024
    const r = held(total)
    const tail = Buffer.alloc(100, 9)
    const asked: string[] = []
    respond = (init) => {
      const range = init?.headers?.range
      if (!range) return r.response
      asked.push(range)
      return new Response(new Uint8Array(tail), {
        status: 206,
        headers: { 'content-range': `bytes ${total - 100}-${total - 1}/${total}` }
      })
    }
    themeVideos.stream(videoId)
    const res = (await themeVideos.streamRequest(videoId, req(`bytes=${total - 100}-`))) as Response
    expect(res.headers.get('content-range')).toBe(`bytes ${total - 100}-${total - 1}/${total}`)
    expect(Buffer.from(await res.arrayBuffer())).toEqual(tail)
    expect(asked).toEqual([`bytes=${total - 100}-${total - 1}`])
    expect(fetched).toEqual([
      'https://v.animethemes.moe/ReZero-OP1.webm',
      'https://v.animethemes.moe/ReZero-OP1.webm'
    ])
  })

  it('has nothing to play with no fetch and no saved copy', async () => {
    expect(await themeVideos.streamRequest(videoId, req())).toBeNull()
  })
})

describe('a saved copy', () => {
  it('is deleted on request and can be fetched again', async () => {
    await themeVideos.save(videoId)
    await themeVideos.removeSaved(videoId)
    expect(folder()).toEqual([])
    expect(path()).toBeNull()
    await themeVideos.removeSaved(videoId) // nothing left to do
  })

  it('that is missing on disk shows as not saved, and keeps its path for when it returns', async () => {
    const { filePath } = await themeVideos.save(videoId)
    rmSync(join(root, filePath!))
    expect(themeVideos.list(themeId)[0].filePath).toBeNull()
    expect(path()).toBe(filePath)
    writeFileSync(join(root, filePath!), WEBM)
    expect(themeVideos.list(themeId)[0].filePath).toBe(filePath)
  })

  it('is counted with its size on disk, and not once it is gone', async () => {
    expect(themeVideos.savedSummary()).toEqual({ savedVideos: 0, savedVideoBytes: 0 })
    const { filePath } = await themeVideos.save(videoId)
    expect(themeVideos.savedSummary()).toEqual({ savedVideos: 1, savedVideoBytes: WEBM.length })
    rmSync(join(root, filePath!))
    expect(themeVideos.savedSummary()).toEqual({ savedVideos: 0, savedVideoBytes: 0 })
  })

  it('goes with its title', async () => {
    const { filePath } = await themeVideos.save(videoId)
    const files = repo.savedFilesForMedia(mediaId)
    expect(files).toEqual([filePath])
    db.prepare('DELETE FROM media_item WHERE id=?').run(mediaId)
    await deleteSavedVideoFiles([...files, 'audio/Re ZERO OP1.ogg', 'audio/theme-videos/gone.webm'])
    expect(folder()).toEqual([])
  })

  it('outside the theme video folder is never deleted', async () => {
    mkdirSync(join(root, 'audio'), { recursive: true })
    writeFileSync(join(root, 'audio/keep.ogg'), 'x')
    await deleteSavedVideoFiles(['audio/keep.ogg', 'media/keep.ogg'])
    expect(existsSync(join(root, 'audio/keep.ogg'))).toBe(true)
    db.prepare(`UPDATE theme_video SET file_path='audio/Re ZERO OP1.ogg'`).run()
    await expect(themeVideos.removeSaved(videoId)).rejects.toThrow('Not a saved theme video')
  })

  it('follows its theme when a refresh re-inserts the song', () => {
    db.prepare('DELETE FROM theme_song').run()
    const again = Number(
      db
        .prepare(
          `INSERT INTO theme_song (media_id, slug, title, external_source, external_id)
           VALUES (?, 'OP1', 'Redo', 'animethemes', '50')`
        )
        .run(mediaId).lastInsertRowid
    )
    expect(themeVideos.list(again).map((v) => v.id)).toEqual([videoId])
  })
})

const v = (id: number, over: Partial<ThemeVideo> = {}): ThemeVideo => ({
  id, url: '', version: 1, episodes: null, spoiler: false, nsfw: false, resolution: 720, creditless: false,
  subbed: false, lyrics: false, uncensored: false, overlap: null, source: 'BD', size: 1, filePath: null, ...over
})

describe('pickThemeVideo', () => {
  const pick = (videos: ThemeVideo[], creditless = true): number | undefined =>
    pickThemeVideo(videos, { creditless })?.id

  it('follows the credits preference, then the clean cut, then resolution', () => {
    const videos = [v(1), v(2, { creditless: true, lyrics: true, resolution: 1080 }), v(3, { creditless: true }), v(4, { resolution: 1080 })]
    expect(pick(videos)).toBe(3)
    expect(pick(videos, false)).toBe(4)
    expect(pick([])).toBeUndefined()
  })

  it('never opens on a spoiler version while another exists, and a saved copy wins', () => {
    expect(pick([v(1, { spoiler: true, creditless: true }), v(2)])).toBe(2)
    expect(pick([v(1, { spoiler: true })])).toBe(1)
    expect(pick([v(1, { nsfw: true, creditless: true }), v(2)])).toBe(2)
    const saved = [v(1, { creditless: true }), v(2, { filePath: 'audio/theme-videos/a.webm' })]
    expect(pick(saved)).toBe(2)
    expect(pickThemeVideo(saved, { creditless: true, anySaved: false })?.id).toBe(1)
  })

  it('labels what sets a version apart', () => {
    expect(themeVideoLabel(v(1, { version: 2, creditless: true, spoiler: true, overlap: 'OVER' }), true)).toBe(
      'v2 · 720p · Credit-free · BD · Overlaps the episode · Spoilers'
    )
    expect(themeVideoLabel(v(1, { resolution: null, source: null }), false)).toBe('With credits')
  })
})
