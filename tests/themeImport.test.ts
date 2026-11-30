import { readFileSync } from 'fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'

// Offline AnimeThemes import against the real schema. The one thing worth
// locking down here: importThemes does a CLEAN REPLACE (delete + reinsert), so
// the Songs page's `favorite` hearts must be carried across by AnimeThemes id —
// otherwise "↻ Refresh from AnimeThemes" would silently empty them.

let db: Database.Database
const fileMocks = vi.hoisted(() => ({ audioCalls: [] as string[], audioDown: false }))
vi.mock('../src/main/db/connection', () => ({
  getSqlite: () => db
}))

vi.mock('../src/main/files', () => ({
  downloadImages: async (urls: (string | null | undefined)[]) =>
    new Map(urls.filter(Boolean).map((u) => [u as string, null])),
  downloadAudio: async (url: string) => {
    fileMocks.audioCalls.push(url)
    if (fileMocks.audioDown) return null
    return `audio/${fileMocks.audioCalls.length}`
  }
}))

vi.mock('../src/main/progress', () => ({ updateActivity: () => {} }))
const deletedVideos = vi.hoisted(() => [] as string[])
vi.mock('../src/main/themeVideoFiles', () => ({
  deleteSavedVideoFiles: async (paths: string[]) => {
    deletedVideos.push(...paths)
  }
}))

// Fixtures keyed by host and lookup site. `byAniList`/`byMal` are the anime the
// site maps to (null = no mapping); `reply` overrides the whole AnimeThemes body.
let themes: Record<string, unknown>[] = []
let extraAnime: { id: number; themes: Record<string, unknown>[] }[] = []
let byAniList = true
let byMal = false
let reply: unknown
let status = 200
let aniList: { ok: boolean; status: number; body: unknown }
const requests: { url: string; site?: string; id?: number[] }[] = []
vi.mock('../src/main/http', () => ({
  MAX_API_RESPONSE_BYTES: 32 * 1024 * 1024,
  fetchWithRetry: async (url: string, init: { body: string }) => {
    const { variables } = JSON.parse(init.body)
    if (url.includes('anilist')) {
      requests.push({ url })
      return { ok: aniList.ok, status: aniList.status, json: async () => aniList.body }
    }
    requests.push({ url, site: variables.site, id: variables.id })
    const found = variables.site === 'ANILIST' ? byAniList : byMal
    return {
      ok: status < 400,
      status,
      json: async () =>
        (typeof reply === 'function' ? reply(variables.site) : reply) ?? {
          data: {
            filterAnimeByExternalSite: found
              ? [...extraAnime, { id: 10, themes }].map((a) => ({ resourcesV2: [], ...a }))
              : []
          }
        }
    }
  }
}))

import {
  animeThemesThrottle,
  batchedThemeLookup,
  fetchAnimeThemes,
  importThemes,
  normalizeThemes,
  refreshThemes,
  selectThemes,
  themeSetNeedsRefresh
} from '../src/main/themes'
import { anilistThrottle } from '../src/main/anilist'

animeThemesThrottle.intervalMs = 0
anilistThrottle.intervalMs = 0

function staff(id: number, name: string, role = 'Performance') {
  return {
    role,
    artist: {
      id,
      name: { main: name },
      imagesV2: [
        { facet: 'SMALL_COVER', link: `https://x/${id}-small.jpg` },
        { facet: 'LARGE_COVER', link: `https://x/${id}-large.jpg` }
      ]
    }
  }
}

function entry(audio: string | null, spoiler = false) {
  return { spoiler, videos: { nodes: [{ audio: audio ? { link: audio } : null }] } }
}

function video(id: number, over: Record<string, unknown> = {}) {
  return {
    id,
    link: `https://v.animethemes.moe/${id}.webm`,
    resolution: 1080,
    nc: false,
    subbed: false,
    lyrics: false,
    uncen: false,
    overlap: 'NONE',
    source: 'BD',
    size: 1000 + id,
    audio: { link: `https://x/${id}.ogg` },
    ...over
  }
}

function theme(id: number, slug: string, title: string, artist?: string) {
  return {
    id,
    slug,
    type: slug.startsWith('OP') ? 'OP' : 'ED',
    sequence: 1,
    song: {
      title: { romaji: title, native: null },
      staff: artist ? [staff(900 + id, artist)] : []
    },
    entries: [entry(`https://x/${id}.ogg`)]
  }
}

let mediaId: number

beforeEach(() => {
  db = createTestDb()
  fileMocks.audioCalls.length = 0
  fileMocks.audioDown = false
  deletedVideos.length = 0
  requests.length = 0
  extraAnime = []
  byAniList = true
  byMal = false
  reply = undefined
  status = 200
  aniList = { ok: true, status: 200, body: { data: { Page: { media: [{ id: 1, idMal: 777 }] } } } }
  mediaId = Number(
    db
      .prepare(
        `INSERT INTO media_item (media_type, title, external_source, external_id)
         VALUES ('anime', 'Cowboy Bebop', 'anilist', '1')`
      )
      .run().lastInsertRowid
  )
  themes = [theme(1, 'OP1', 'Tank!', 'The Seatbelts'), theme(2, 'ED1', 'The Real Folk Blues')]
})

const songs = (): { external_id: string; title: string; favorite: number }[] =>
  db
    .prepare('SELECT external_id, title, favorite FROM theme_song ORDER BY sort_order')
    .all() as { external_id: string; title: string; favorite: number }[]

describe('importThemes', () => {
  it('imports songs with their artists, unfavorited', async () => {
    const summary = await importThemes(mediaId)
    expect(summary).toMatchObject({ mediaId, songs: 2, artists: 1 })
    expect(songs().map((s) => s.title)).toEqual(['Tank!', 'The Real Folk Blues'])
    expect(songs().every((s) => s.favorite === 0)).toBe(true)
  })

  it('keeps favorites across a re-import, and drops those of songs that vanish', async () => {
    await importThemes(mediaId)
    db.prepare(`UPDATE theme_song SET favorite=1 WHERE title='Tank!'`).run()

    // Refresh: the ED is gone upstream, a new OP2 appears, the title changed.
    themes = [theme(1, 'OP1', 'TANK! (remaster)', 'The Seatbelts'), theme(3, 'OP2', 'Rush')]
    await importThemes(mediaId)

    const rows = songs()
    expect(rows.map((s) => s.title)).toEqual(['TANK! (remaster)', 'Rush'])
    // Same AnimeThemes id -> still hearted, even though the row is brand new and
    // its canonical title was refreshed.
    expect(rows.find((s) => s.external_id === '1')?.favorite).toBe(1)
    expect(rows.find((s) => s.external_id === '3')?.favorite).toBe(0)
  })

  it('preserves retained audio and downloads only new songs or missing audio', async () => {
    await importThemes(mediaId)
    expect(fileMocks.audioCalls).toHaveLength(2)

    // Simulate one retained row whose file is missing from the DB record.
    db.prepare("UPDATE theme_song SET audio_path=NULL WHERE external_id='1'").run()
    fileMocks.audioCalls.length = 0
    await importThemes(mediaId, { onlyMissingAudio: true })

    expect(fileMocks.audioCalls).toHaveLength(1)
    expect(fileMocks.audioCalls[0]).toBe('https://x/1.ogg')
    expect(
      (db.prepare("SELECT audio_path FROM theme_song WHERE external_id='2'").get() as { audio_path: string }).audio_path
    ).toBe('audio/2')
  })

  it('keeps the saved audio when a re-download fails', async () => {
    await importThemes(mediaId)
    fileMocks.audioDown = true
    expect(await importThemes(mediaId)).toMatchObject({ audioDownloaded: 0 })
    expect(
      db.prepare('SELECT audio_path FROM theme_song ORDER BY sort_order').pluck().all()
    ).toEqual(['audio/1', 'audio/2'])
  })

  it('detects same-count replacements and treats identical complete sets as current', async () => {
    await importThemes(mediaId)
    const current = (await fetchAnimeThemes(1))!
    expect(themeSetNeedsRefresh(db, mediaId, current)).toBe(false)

    const replacement = [
      { ...current[0] },
      { ...current[1], externalId: '3', title: 'Rush' }
    ]
    expect(themeSetNeedsRefresh(db, mediaId, replacement)).toBe(true)
  })

  // A server glitch returning no songs is indistinguishable from a real removal,
  // and a refresh runs over the whole library: saved songs stay.
  it('keeps the saved songs when AnimeThemes lists the anime with none', async () => {
    await importThemes(mediaId)
    themes = [{ ...theme(3, 'IN', 'Insert'), type: 'IN' }]
    await expect(importThemes(mediaId)).rejects.toThrow('lists no songs')
    expect(await refreshThemes(mediaId)).toBe(false)
    expect(songs().map((s) => s.external_id)).toEqual(['1', '2'])
  })

  it('imports nothing, quietly, for a listed anime with no songs and none saved', async () => {
    themes = []
    expect(await importThemes(mediaId)).toMatchObject({ songs: 0 })
  })

  it('leaves insert songs out, unless the title already has one', async () => {
    themes = [...themes, { ...theme(3, 'IN', 'Insert'), type: 'IN', sequence: null }]
    await importThemes(mediaId)
    expect(songs().map((s) => s.external_id)).toEqual(['1', '2'])

    // Saved by an older version of the importer, and hearted.
    db.prepare(
      `INSERT INTO theme_song (media_id, type, slug, title, favorite, external_source, external_id)
       VALUES (?, 'IN', 'IN', 'Insert', 1, 'animethemes', '3')`
    ).run(mediaId)
    await importThemes(mediaId)
    expect(songs().map((s) => [s.external_id, s.favorite])).toEqual([['1', 0], ['2', 0], ['3', 1]])
  })

  it('leaves a song another title of the library holds with that title', async () => {
    const other = Number(
      db
        .prepare(
          `INSERT INTO media_item (media_type, title, external_source, external_id)
           VALUES ('anime', 'Cowboy Bebop: The Movie', 'anilist', '5')`
        )
        .run().lastInsertRowid
    )
    themes = [theme(2, 'ED1', 'The Real Folk Blues')]
    await importThemes(other)
    themes = [theme(1, 'OP1', 'Tank!'), theme(2, 'ED1', 'The Real Folk Blues')]
    await importThemes(mediaId)
    expect(songs().map((s) => s.external_id)).toEqual(['2', '1'])
    expect(
      db.prepare('SELECT external_id FROM theme_song WHERE media_id=?').pluck().all(mediaId)
    ).toEqual(['1'])
    // And the refresh does not keep re-importing it.
    expect(await refreshThemes(mediaId)).toBe(false)
  })
})

describe('fetchAnimeThemes', () => {
  it('asks AnimeThemes once by AniList id and reads the GraphQL shape', async () => {
    themes = [theme(1, 'OP1', 'Tank!', 'The Seatbelts')]
    expect(await fetchAnimeThemes(1)).toEqual([
      {
        externalId: '1',
        edition: 10,
        slug: 'OP1',
        type: 'OP',
        sequence: 1,
        title: 'Tank!',
        audioUrl: 'https://x/1.ogg',
        artists: [
          { externalId: '901', name: 'The Seatbelts', imageUrl: 'https://x/901-large.jpg' }
        ],
        videos: []
      }
    ])
    expect(requests).toEqual([
      { url: 'https://rs.animethemes.moe/graphql', site: 'ANILIST', id: [1] }
    ])
  })

  it('credits each performer once and leaves other roles out', async () => {
    themes = [
      {
        ...theme(1, 'OP1', 'Tank!'),
        song: {
          title: { romaji: null, native: 'タンク!' },
          staff: [staff(5, 'A'), staff(6, 'Composer', 'Composition'), staff(7, 'B'), staff(5, 'A')]
        }
      }
    ]
    const [t] = (await fetchAnimeThemes(1))!
    expect(t.title).toBe('タンク!')
    expect(t.artists.map((a) => a.externalId)).toEqual(['5', '7'])
  })

  it('prefers a non-spoiler entry and passes over a video without audio', async () => {
    themes = [
      {
        ...theme(1, 'OP1', 'Tank!'),
        entries: [entry('https://x/spoiler.ogg', true), entry(null), entry('https://x/safe.ogg')]
      },
      { ...theme(2, 'ED1', 'End'), entries: [] }
    ]
    expect((await fetchAnimeThemes(1))!.map((t) => t.audioUrl)).toEqual(['https://x/safe.ogg', null])
  })

  it('merges every entry the id maps to, the one with the most songs first', async () => {
    extraAnime = [{ id: 1, themes: [theme(8, 'ED1', 'Special ED')] }]
    expect((await fetchAnimeThemes(1))!.map((t) => t.externalId)).toEqual(['1', '2', '8'])
  })

  // Solid State Society and its 3D edition: same slugs, same songs. Both would
  // download to one file name and overwrite each other.
  it('imports one edition of a repeated song, whatever order the server sends', async () => {
    const edition = [theme(8, 'OP1', 'Tank!'), theme(9, 'ED1', 'The Real Folk Blues')]
    extraAnime = [{ id: 20, themes: edition }]
    await importThemes(mediaId)
    expect(songs().map((s) => s.external_id)).toEqual(['1', '2'])
    db.prepare('DELETE FROM theme_song').run()
    extraAnime = [{ id: 5, themes: edition }]
    await importThemes(mediaId)
    expect(songs().map((s) => s.external_id)).toEqual(['8', '9'])
  })

  // The edition that leads can change upstream; the saved one's hearts, audio,
  // full-version links and saved videos all key on its ids.
  it('keeps the edition already saved when another one would lead', async () => {
    await importThemes(mediaId)
    db.prepare(`UPDATE theme_song SET favorite=1 WHERE external_id='1'`).run()
    extraAnime = [
      { id: 5, themes: [theme(8, 'OP1', 'Tank!'), theme(9, 'ED1', 'The Real Folk Blues'), theme(7, 'ED2', 'New')] }
    ]
    await importThemes(mediaId)
    expect(songs().map((s) => [s.external_id, s.favorite])).toEqual([['7', 0], ['1', 1], ['2', 0]])
  })

  it('keeps two same-named themes of one entry', async () => {
    themes = [theme(1, 'OP1', 'Tank!'), theme(2, 'OP1', 'Tank!')]
    await importThemes(mediaId)
    expect(songs()).toHaveLength(2)
  })

  it('falls back to the MyAnimeList id, and returns null when neither maps', async () => {
    byAniList = false
    byMal = true
    expect(await fetchAnimeThemes(1)).toHaveLength(2)
    expect(requests.at(-1)).toMatchObject({ site: 'MAL', id: [777] })

    byMal = false
    expect(await fetchAnimeThemes(1)).toBeNull()

    aniList = { ok: false, status: 404, body: {} }
    expect(await fetchAnimeThemes(1)).toBeNull()
  })
})

const videoRows = (): Record<string, unknown>[] =>
  db
    .prepare(
      `SELECT theme_external_id AS theme, external_id AS video, episodes, spoiler, creditless, overlap, file_path
       FROM theme_video ORDER BY theme_external_id, sort_order`
    )
    .all() as Record<string, unknown>[]

describe('theme videos', () => {
  const withVideos = (...entries: unknown[]): void => {
    themes = [{ ...theme(1, 'OP1', 'Tank!', 'The Seatbelts'), entries }]
  }

  it('stores one row per file, non-spoiler first, with every entry it plays in', async () => {
    withVideos(
      { version: 2, episodes: '13', spoiler: true, nsfw: false, videos: { nodes: [video(21), video(20)] } },
      { version: 1, episodes: '1-12', spoiler: false, nsfw: false, videos: { nodes: [video(20, { nc: true, overlap: 'OVER' })] } }
    )
    await importThemes(mediaId)
    expect(videoRows()).toEqual([
      { theme: '1', video: '20', episodes: '1-12 / 13', spoiler: 0, creditless: 1, overlap: 'OVER', file_path: null },
      { theme: '1', video: '21', episodes: '13', spoiler: 1, creditless: 0, overlap: null, file_path: null }
    ])
  })

  it('ignores a link that is not AnimeThemes over https', async () => {
    withVideos({
      videos: {
        nodes: [
          video(1, { link: 'http://v.animethemes.moe/a.webm' }),
          video(2, { link: 'https://evil.test/a.webm' }),
          video(3, { link: 'https://animethemes.moe.evil.test/a.webm' }),
          video(4, { link: 'file:///etc/passwd' }),
          video(5)
        ]
      }
    })
    await importThemes(mediaId)
    expect(videoRows().map((r) => r.video)).toEqual(['5'])
  })

  it('gives videos to songs saved without them, then counts the title as unchanged', async () => {
    withVideos({ videos: { nodes: [video(20)] } })
    await importThemes(mediaId)
    db.prepare('DELETE FROM theme_video').run()
    const songIds = db.prepare('SELECT id FROM theme_song').pluck().all()

    expect(await refreshThemes(mediaId)).toBe(true)
    expect(videoRows()).toHaveLength(1)
    expect(await refreshThemes(mediaId)).toBe(false)
    expect(db.prepare('SELECT id FROM theme_song').pluck().all()).toEqual(songIds)
  })

  it('keeps a saved copy through a refresh, a re-import and its removal upstream', async () => {
    withVideos({ videos: { nodes: [video(20), video(21)] } })
    await importThemes(mediaId)
    db.prepare(`UPDATE theme_video SET file_path='audio/theme-videos/a.webm' WHERE external_id='20'`).run()
    const savedId = db.prepare(`SELECT id FROM theme_video WHERE external_id='20'`).pluck().get()

    withVideos({ videos: { nodes: [video(22)] } })
    expect(await refreshThemes(mediaId)).toBe(true)
    expect(videoRows().map((r) => [r.video, r.file_path])).toEqual([
      ['20', 'audio/theme-videos/a.webm'],
      ['22', null]
    ])
    await importThemes(mediaId)
    expect(videoRows()).toHaveLength(2)
    expect(db.prepare(`SELECT id FROM theme_video WHERE external_id='20'`).pluck().get()).toBe(savedId)
    expect(deletedVideos).toEqual([])
  })

  it('deletes a saved copy with its song, which no page can reach any more', async () => {
    withVideos({ videos: { nodes: [video(20)] } })
    themes = [...themes, theme(2, 'ED1', 'End')]
    await importThemes(mediaId)
    db.prepare(`UPDATE theme_video SET file_path='audio/theme-videos/a.webm'`).run()

    themes = [theme(2, 'ED1', 'End')]
    await importThemes(mediaId)
    expect(videoRows()).toEqual([])
    expect(deletedVideos).toEqual(['audio/theme-videos/a.webm'])
  })

  it('drops the rows with their title', async () => {
    withVideos({ videos: { nodes: [video(20)] } })
    await importThemes(mediaId)
    db.prepare('DELETE FROM media_item WHERE id=?').run(mediaId)
    expect(videoRows()).toEqual([])
  })
})

describe('batchedThemeLookup', () => {
  const anime = (id: number, site: string, externalId: number): Record<string, unknown> => ({
    id: 1000 + id,
    resourcesV2: [
      { site: 'SPOTIFY', externalId: null },
      { site, externalId }
    ],
    themes: [theme(id, 'OP1', `Song ${id}`)]
  })

  it('asks for 20 anime per request and hands each its own songs', async () => {
    const ids = Array.from({ length: 25 }, (_, i) => i + 1)
    reply = { data: { filterAnimeByExternalSite: ids.map((id) => anime(id, 'ANILIST', id)) } }
    const lookup = batchedThemeLookup(ids)
    for (const id of ids) {
      expect((await lookup(id))!.map((t) => t.externalId)).toEqual([String(id)])
    }
    expect(requests.map((r) => r.id?.length)).toEqual([20, 5])
  })

  it('finds the unmapped ones by MyAnimeList id in one AniList request', async () => {
    reply = (site: string) => ({
      data: {
        filterAnimeByExternalSite: site === 'MAL' ? [anime(2, 'MAL', 502)] : [anime(1, 'ANILIST', 1)]
      }
    })
    aniList.body = { data: { Page: { media: [{ id: 2, idMal: 502 }, { id: 3, idMal: null }] } } }
    const lookup = batchedThemeLookup([1, 2, 3])
    expect((await lookup(1))!.map((t) => t.externalId)).toEqual(['1'])
    expect((await lookup(2))!.map((t) => t.externalId)).toEqual(['2'])
    expect(await lookup(3)).toBeNull()
    expect(requests.map((r) => r.site ?? 'anilist')).toEqual(['ANILIST', 'anilist', 'MAL'])
  })

  it('falls back to one request per anime when a group fails', async () => {
    reply = { errors: [{ message: 'Query is too complex.' }] }
    const lookup = batchedThemeLookup([1, 2])
    await expect(lookup(1)).rejects.toThrow('too complex')
    reply = undefined
    expect(await lookup(2)).toHaveLength(2)
    expect(requests.map((r) => r.id)).toEqual([[1, 2], [1], [2]])
  })

  it('falls back to one request per anime when the server refuses the group', async () => {
    status = 400
    const lookup = batchedThemeLookup([1, 2])
    await expect(lookup(1)).rejects.toThrow('400')
    expect(requests.map((r) => r.id)).toEqual([[1, 2], [1]])
  })

  it('does not fan a block out into one request per anime', async () => {
    status = 403
    const lookup = batchedThemeLookup([1, 2])
    await expect(lookup(1)).rejects.toThrow('403')
    expect(requests.map((r) => r.id)).toEqual([[1, 2]])
  })

  it('does not multiply an outage: the next title asks for the group again', async () => {
    status = 503
    const lookup = batchedThemeLookup([1, 2])
    await expect(lookup(1)).rejects.toThrow('503')
    status = 200
    reply = { data: { filterAnimeByExternalSite: [anime(2, 'ANILIST', 2)] } }
    expect((await lookup(2))!.map((t) => t.externalId)).toEqual(['2'])
    expect(requests.filter((r) => r.site === 'ANILIST').map((r) => r.id)).toEqual([[1, 2], [1, 2]])
  })
})

// The import deletes whatever the answer leaves out, so an answer that is not
// clearly "these are the songs" must stop it.
describe('a bad answer keeps the saved songs', () => {
  const cases: [string, () => void][] = [
    ['a GraphQL error with HTTP 200', () => (reply = { errors: [{ message: 'Query is too complex.' }] })],
    [
      'errors beside partial data',
      () => (reply = { data: { filterAnimeByExternalSite: [{ themes: [] }] }, errors: [{ message: 'x' }] })
    ],
    ['no data', () => (reply = {})],
    ['null data', () => (reply = { data: null })],
    ['an anime without a theme list', () => (reply = { data: { filterAnimeByExternalSite: [{ id: 1, resourcesV2: [] }] } })],
    [
      'a theme without a type',
      () => (reply = { data: { filterAnimeByExternalSite: [{ id: 1, resourcesV2: [], themes: [{ id: 41, slug: 'OP1' }] }] } })
    ],
    ['HTTP 503', () => (status = 503)],
  ]

  const saved = (): unknown[] => [
    ...db.prepare('SELECT * FROM theme_song ORDER BY id').all(),
    ...db.prepare('SELECT * FROM theme_artist').all()
  ]

  it.each(cases)('%s', async (_name, break_) => {
    await importThemes(mediaId)
    db.prepare(`UPDATE theme_song SET favorite=1 WHERE external_id='1'`).run()
    const before = saved()
    break_()

    await expect(importThemes(mediaId)).rejects.toThrow()
    await expect(refreshThemes(mediaId)).rejects.toThrow()
    expect(saved()).toEqual(before)
  })

  // The fetch button says so; a library refresh skips the title, so its other
  // aspects still run and a row of them does not abandon the source.
  it.each([true, false])('an anime that is no longer listed (AniList up: %s)', async (up) => {
    await importThemes(mediaId)
    const before = saved()
    byAniList = false
    if (!up) aniList = { ok: false, status: 500, body: {} }

    await expect(importThemes(mediaId)).rejects.toThrow('saved songs were kept')
    expect(await refreshThemes(mediaId)).toBe(false)
    expect(saved()).toEqual(before)
  })

  // Most titles in a bulk backfill are uncatalogued, and ten failures in a row
  // abandon the run, so this stays a skip even when AniList is unreachable.
  it.each([true, false])('an unlisted anime with no saved songs is empty (AniList up: %s)', async (up) => {
    byAniList = false
    if (!up) aniList = { ok: false, status: 500, body: {} }
    expect(await importThemes(mediaId)).toMatchObject({ songs: 0 })
    expect(await refreshThemes(mediaId)).toBe(false)
  })
})

// The headless importer keeps its own copy of the query (known debt); a field
// added to one and not the other would silently import less.
describe('scripts/bulk-import.cjs', () => {
  it('reads the answer the same way', () => {
    const source = readFileSync('scripts/bulk-import.cjs', 'utf8')
    const block = source.match(/\/\/ at-normalize: start[\s\S]*?\/\/ at-normalize: end/)?.[0]
    expect(block).toBeTruthy()
    const anime = [
      { id: 3, themes: [theme(9, 'ED1', 'Special', 'Z'), theme(10, 'OP1', 'Tank!')] },
      {
        id: 4,
        themes: [
          theme(1, 'OP1', 'Tank!', 'The Seatbelts'),
          { ...theme(2, 'ED1', 'End'), song: null, sequence: null },
          { ...theme(3, 'IN', 'Insert'), type: 'IN' },
          {
            ...theme(4, 'ED2', ''),
            song: {
              title: { romaji: null, native: 'タンク' },
              staff: [staff(5, 'A'), staff(6, 'C', 'Composition'), staff(5, 'A')]
            },
            entries: [entry('https://x/spoiler.ogg', true), entry(null), entry('https://x/safe.ogg')]
          }
        ]
      }
    ]
    const fn = (name: string): ((...args: unknown[]) => unknown) =>
      new Function(`${block}\nreturn ${name}`)()
    const app = normalizeThemes(anime)
    expect(app).toHaveLength(6)
    // The headless importer stores no videos; the next refresh or first watch does.
    const headless = fn('atNormalizeThemes')(anime) as unknown[]
    expect(headless).toEqual(app.map(({ videos: _videos, ...song }) => song))
    for (const [saved, held] of [
      [[], []],
      [['10'], []],
      [['3'], ['9']]
    ]) {
      const args = [new Set(saved), new Set(held)]
      const ids = (list: unknown) => (list as { externalId: string }[]).map((t) => t.externalId)
      expect(ids(fn('atSelectThemes')(headless, ...args))).toEqual(
        ids(selectThemes(app, ...(args as [Set<string>, Set<string>])))
      )
    }
  })

  it('sends the same AnimeThemes query to the same endpoint', () => {
    const read = (path: string): string => readFileSync(path, 'utf8')
    const parts = (source: string): (string | undefined)[] => [
      source.match(/const AT_URL = '([^']+)'/)?.[1],
      source.match(/const AT_QUERY = `([^`]+)`/)?.[1]
    ]
    const app = parts(read('src/main/themes.ts'))
    expect(app.every(Boolean)).toBe(true)
    expect(parts(read('scripts/bulk-import.cjs'))).toEqual(app)
  })
})
