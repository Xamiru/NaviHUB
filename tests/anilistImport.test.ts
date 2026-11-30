import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'
import { anilistThrottle, importAnime, importManga } from '../src/main/anilist'

// The shared request spacing is real time; importer tests only need the writes.
anilistThrottle.intervalMs = 0

// End-to-end import against the real schema with the network mocked out: the
// GraphQL layer returns fixtures and image downloads resolve to null paths.
// This covers the trickiest invariants in the app — dedup by external id,
// personal tracking surviving re-import, and the authoritative character prune.

let db: Database.Database
vi.mock('../src/main/db/connection', () => ({
  getSqlite: () => db
}))

// Downloads resolve to null paths by default (the schema does not care what a
// cover path holds). `imageFor` lets one test say "this URL landed on disk" so
// a path column can be checked without pretending every image downloaded.
const images = vi.hoisted(() => ({ resolve: null as ((url: string) => string | null) | null }))
vi.mock('../src/main/files', () => ({
  downloadImages: async (urls: (string | null | undefined)[]) =>
    new Map(
      urls.filter(Boolean).map((u) => [u as string, images.resolve ? images.resolve(u as string) : null])
    ),
  downloadImage: async () => null
}))

// The current fixture served by the mocked fetch; tests swap it per scenario.
let fixture: Record<string, unknown>
vi.mock('../src/main/http', () => ({
  MAX_API_RESPONSE_BYTES: 32 * 1024 * 1024,
  fetchWithRetry: async (_url: string, init?: RequestInit) => {
    const body = JSON.parse(String(init?.body ?? '{}'))
    // Page 2+ character requests would carry variables.page — the fixtures used
    // here keep hasNextPage=false, so only the detail query is ever issued.
    expect(body.variables.page).toBeUndefined()
    return { ok: true, status: 200, json: async () => ({ data: fixture }) }
  }
}))

function charEdge(
  role: string,
  id: number,
  name: string,
  vaId: number,
  vaName: string,
  gender = 'Female'
) {
  return {
    role,
    node: {
      id,
      name: { full: name, native: null },
      gender,
      image: { large: `https://img/c${id}.png` }
    },
    voiceActors: [
      { id: vaId, name: { full: vaName, native: null }, image: { large: `https://img/p${vaId}.png` } }
    ]
  }
}

function animeFixture(overrides: Record<string, unknown> = {}) {
  return {
    Media: {
      id: 101,
      title: { romaji: 'Test Anime', english: null, native: 'テスト' },
      description: 'Line one.<br><b>Line two.</b>',
      episodes: 12,
      duration: 24,
      averageScore: 85,
      season: 'SPRING',
      seasonYear: 2020,
      startDate: { year: 2020, month: 4, day: 1 },
      coverImage: { large: 'https://img/cover.png', extraLarge: 'https://img/cover-xl.png' },
      genres: ['Action', 'Drama'],
      studios: {
        edges: [
          { isMain: true, node: { id: 11, name: 'Studio Main' } },
          { isMain: false, node: { id: 12, name: 'Producer Co' } }
        ]
      },
      relations: {
        edges: [
          {
            relationType: 'SEQUEL',
            node: { id: 102, type: 'ANIME', title: { romaji: 'Test Anime 2' } }
          },
          // Not in RELATION_TYPES — must be skipped.
          { relationType: 'CHARACTER', node: { id: 999, type: 'ANIME', title: { romaji: 'X' } } }
        ]
      },
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [
          charEdge('MAIN', 201, 'Alice', 301, 'Seiyuu A'),
          charEdge('SUPPORTING', 202, 'Bob', 302, 'Seiyuu B')
        ]
      },
      staff: {
        edges: [
          {
            role: 'Director',
            node: { id: 401, name: { full: 'Director D', native: null }, image: {} }
          }
        ]
      },
      ...overrides
    }
  }
}

function mangaFixture(overrides: Record<string, unknown> = {}) {
  return {
    Media: {
      id: 201,
      title: { romaji: 'Test Manga', english: null, native: 'テスト漫画' },
      description: 'Manga description',
      chapters: 10,
      averageScore: 80,
      startDate: { year: 2021, month: 1, day: 2 },
      coverImage: { large: 'https://img/manga-cover.png', extraLarge: 'https://img/manga-cover-xl.png' },
      genres: ['Action', 'Drama'],
      relations: { edges: [] },
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [
          {
            role: 'MAIN',
            node: {
              id: 501,
              name: { full: 'Manga Hero', native: '漫画主人公' },
              gender: 'Male',
              image: { large: 'https://img/mc501.png' }
            }
          }
        ]
      },
      staff: {
        edges: [
          {
            role: 'Story & Art',
            node: { id: 601, name: { full: 'Manga Author', native: '漫画作者' }, image: {} }
          }
        ]
      },
      ...overrides
    }
  }
}

beforeEach(() => {
  db = createTestDb()
  fixture = animeFixture()
  images.resolve = null
})

describe('importAnime', () => {
  it('imports media, studio, genres, characters with VAs, staff and relations', async () => {
    const summary = await importAnime(101)
    expect(summary).toMatchObject({ created: true, studios: 1, cast: 2, staff: 1 })
    expect(summary.title).toBe('Test Anime')

    const media = db
      .prepare(`SELECT * FROM media_item WHERE external_source='anilist' AND external_id='101'`)
      .get() as Record<string, unknown>
    expect(media.title).toBe('Test Anime')
    expect(media.total_units).toBe(12)
    expect(media.release_date).toBe('2020-04-01')
    expect(media.synopsis).toBe('Line one.\nLine two.')
    expect(JSON.parse(media.metadata as string)).toEqual({
      averageScore: 85,
      epDuration: 24,
      season: 'SPRING',
      seasonYear: 2020
    })

    // Only the main studio; genres become tags; skipped relation types stay out.
    expect(db.prepare('SELECT name FROM company').all()).toEqual([{ name: 'Studio Main' }])
    expect(db.prepare('SELECT COUNT(*) AS n FROM tag').get()).toEqual({ n: 2 })
    expect(db.prepare('SELECT relation_type FROM media_relation').all()).toEqual([
      { relation_type: 'SEQUEL' }
    ])

    // MAIN role ranks above SUPPORTING via credit.importance.
    const credits = db
      .prepare(
        `SELECT ch.name AS character, ch.gender, p.name AS person, cr.importance
         FROM credit cr JOIN character ch ON ch.id = cr.character_id
         JOIN person p ON p.id = cr.person_id
         WHERE cr.role = 'voice_actor' ORDER BY cr.importance`
      )
      .all()
    expect(credits).toEqual([
      { character: 'Alice', gender: 'female', person: 'Seiyuu A', importance: 0 },
      { character: 'Bob', gender: 'female', person: 'Seiyuu B', importance: 1 }
    ])
  })

  it('refreshes canonical character gender on re-import', async () => {
    await importAnime(101)
    expect(db.prepare(`SELECT gender FROM character WHERE name='Alice'`).get()).toEqual({
      gender: 'female'
    })

    fixture = animeFixture({
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [charEdge('MAIN', 201, 'Alice', 301, 'Seiyuu A', 'Non-binary')]
      }
    })
    await importAnime(101)
    expect(db.prepare(`SELECT gender FROM character WHERE name='Alice'`).get()).toEqual({
      gender: 'nonbinary'
    })
  })

  it('authoritatively reconciles anime studios, genres, recasts, staff roles and canonical entities', async () => {
    await importAnime(101)
    const alice = db.prepare(`SELECT id FROM character WHERE external_id='201'`).get() as { id: number }
    const oldVa = db.prepare(`SELECT id FROM person WHERE external_id='301'`).get() as { id: number }

    // AniList changed the studio name, genres, character/person metadata, VA,
    // and staff role. Bob, the old VA and the old director must not survive.
    images.resolve = (url) => {
      if (url.includes('c201')) return 'media/new-character.png'
      if (url.includes('p304')) return 'media/new-va.png'
      return null
    }
    fixture = animeFixture({
      studios: { edges: [{ isMain: true, node: { id: 11, name: 'Studio Main Renamed' } }] },
      genres: ['Comedy'],
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [
          {
            ...charEdge('MAIN', 201, 'Alice Renamed', 304, 'Seiyuu Recast', 'Male'),
            node: {
              id: 201,
              name: { full: 'Alice Renamed', native: 'アリス改' },
              gender: 'Male',
              image: { large: 'https://img/c201.png' }
            },
            voiceActors: [
              {
                id: 304,
                name: { full: 'Seiyuu Recast', native: '新声優' },
                image: { large: 'https://img/p304.png' }
              }
            ]
          }
        ]
      },
      staff: {
        edges: [
          {
            role: 'Screenplay',
            node: {
              id: 401,
              name: { full: 'Writer D', native: '脚本家D' },
              image: {}
            }
          }
        ]
      }
    })
    await importAnime(101)

    expect(db.prepare(`SELECT name FROM company WHERE external_source='anilist' AND external_id='11'`).get()).toEqual({
      name: 'Studio Main Renamed'
    })
    expect(db.prepare(`SELECT t.name FROM media_tag mt JOIN tag t ON t.id=mt.tag_id`).all()).toEqual([
      { name: 'Comedy' }
    ])
    expect(db.prepare(`SELECT name, name_native, gender, image_path FROM character WHERE id=?`).get(alice.id)).toEqual({
      name: 'Alice Renamed',
      name_native: 'アリス改',
      gender: 'male',
      image_path: 'media/new-character.png'
    })
    expect(db.prepare(`SELECT name, name_native, photo_path FROM person WHERE external_id='304'`).get()).toEqual({
      name: 'Seiyuu Recast',
      name_native: '新声優',
      photo_path: 'media/new-va.png'
    })
    expect(db.prepare(`SELECT COUNT(*) AS n FROM credit WHERE person_id=?`).get(oldVa.id)).toEqual({ n: 0 })
    expect(db.prepare(`SELECT role FROM credit WHERE character_id IS NULL`).all()).toEqual([
      { role: 'writer' }
    ])
    expect(db.prepare(`SELECT name FROM character ORDER BY name`).all()).toEqual([
      { name: 'Alice Renamed' }
    ])
  })

  it('imports ranked descriptive tags and reconciles them without touching manual tags', async () => {
    const tag = (name: string, rank: number, flags: Record<string, boolean> = {}) => ({
      name,
      rank,
      isMediaSpoiler: false,
      isGeneralSpoiler: false,
      isAdult: false,
      ...flags
    })
    fixture = animeFixture({
      tags: [
        tag('Time Travel', 90),
        tag('Weak Vote', 40),
        tag('Twist Ending', 85, { isMediaSpoiler: true }),
        tag('Tragedy', 80, { isGeneralSpoiler: true }),
        tag('Explicit', 95, { isAdult: true })
      ]
    })
    await importAnime(101)
    const mediaId = (db.prepare('SELECT id FROM media_item').get() as { id: number }).id
    const names = () =>
      (
        db
          .prepare(
            `SELECT t.name FROM media_tag mt JOIN tag t ON t.id=mt.tag_id
             WHERE mt.media_id=? ORDER BY t.name`
          )
          .all(mediaId) as { name: string }[]
      ).map((r) => r.name)
    expect(names()).toEqual(['Action', 'Drama', 'Time Travel'])
    expect(db.prepare(`SELECT category FROM tag WHERE name='Time Travel'`).get()).toEqual({
      category: 'anilist'
    })
    // The rank is kept as the link's strength (0..1); genres stay unweighted.
    expect(
      db
        .prepare(
          `SELECT t.name, mt.weight FROM media_tag mt JOIN tag t ON t.id=mt.tag_id
           WHERE mt.media_id=? AND t.name IN ('Time Travel', 'Action') ORDER BY t.name`
        )
        .all(mediaId)
    ).toEqual([
      { name: 'Action', weight: null },
      { name: 'Time Travel', weight: 0.9 }
    ])

    // A hand-added tag has no category; AniList dropping Time Travel must not take it.
    const manual = Number(db.prepare(`INSERT INTO tag (name) VALUES ('Rewatch')`).run().lastInsertRowid)
    db.prepare('INSERT INTO media_tag (media_id, tag_id) VALUES (?, ?)').run(mediaId, manual)
    fixture = animeFixture({ tags: [tag('Isekai', 70)] })
    await importAnime(101)
    expect(names()).toEqual(['Action', 'Drama', 'Isekai', 'Rewatch'])
  })

  it('fills person bios and birthdays without overwriting a hand-written bio', async () => {
    const staffNode = (description: string) => ({
      edges: [
        {
          role: 'Director',
          node: {
            id: 401,
            name: { full: 'Director D', native: null },
            image: {},
            description,
            dateOfBirth: { year: 1965, month: 5, day: 23 }
          }
        }
      ]
    })
    fixture = animeFixture({
      staff: staffNode(
        '[Twitter](https://twitter.com/x) | [Blog](https://blog)\n\nBest known for __L__ in [Death Note](https://anilist.co/anime/1535). ~!Secret!~'
      )
    })
    await importAnime(101)
    expect(db.prepare(`SELECT bio, birthday FROM person WHERE external_id='401'`).get()).toEqual({
      bio: 'Best known for L in Death Note. Secret',
      birthday: '1965-05-23'
    })

    db.prepare(`UPDATE person SET bio='My own notes' WHERE external_id='401'`).run()
    fixture = animeFixture({ staff: staffNode('A newer AniList bio.') })
    await importAnime(101)
    expect(db.prepare(`SELECT bio FROM person WHERE external_id='401'`).get()).toEqual({
      bio: 'My own notes'
    })
  })

  it('liteCharacters (the bulk path) never paginates even when more pages exist', async () => {
    // hasNextPage=true would normally trigger a CHARS_QUERY page-2 request —
    // which the http mock rejects (it asserts variables.page is undefined).
    fixture = animeFixture({
      characters: {
        pageInfo: { hasNextPage: true },
        edges: [charEdge('MAIN', 201, 'Alice', 301, 'Seiyuu A')]
      }
    })
    const summary = await importAnime(101, { liteCharacters: true })
    expect(summary.cast).toBe(1) // the first page's characters still import
  })

  it('re-import updates canonical fields but preserves personal tracking', async () => {
    const { mediaId } = await importAnime(101)
    db.prepare(
      `UPDATE media_item SET status='Watching', score=8, progress=5, favorite=1 WHERE id=?`
    ).run(mediaId)

    fixture = animeFixture({
      title: { romaji: 'Test Anime (updated)', english: null, native: 'テスト' },
      episodes: 13
    })
    const summary = await importAnime(101)
    expect(summary.created).toBe(false)
    expect(summary.mediaId).toBe(mediaId)

    const media = db.prepare('SELECT * FROM media_item WHERE id=?').get(mediaId) as Record<
      string,
      unknown
    >
    expect(media.title).toBe('Test Anime (updated)')
    expect(media.total_units).toBe(13)
    expect(media.status).toBe('Watching')
    expect(media.score).toBe(8)
    expect(media.progress).toBe(5)
    expect(media.favorite).toBe(1)

    // No duplicate rows anywhere after a re-import.
    expect(db.prepare('SELECT COUNT(*) AS n FROM media_item').get()).toEqual({ n: 1 })
    expect(db.prepare('SELECT COUNT(*) AS n FROM character').get()).toEqual({ n: 2 })
    expect(db.prepare(`SELECT COUNT(*) AS n FROM credit WHERE role='voice_actor'`).get()).toEqual({
      n: 2
    })
  })

  it('writes no season metadata keys when AniList has no season', async () => {
    fixture = animeFixture({ season: null, seasonYear: null })
    await importAnime(101)
    const media = db
      .prepare(`SELECT metadata FROM media_item WHERE external_source='anilist' AND external_id='101'`)
      .get() as { metadata: string }
    expect(JSON.parse(media.metadata)).toEqual({ averageScore: 85, epDuration: 24 })
  })

  it('re-import refreshes the season and keeps sibling metadata keys', async () => {
    const { mediaId } = await importAnime(101)

    fixture = animeFixture({ season: 'WINTER', seasonYear: 2021 })
    await importAnime(101)

    const media = db.prepare('SELECT metadata FROM media_item WHERE id=?').get(mediaId) as {
      metadata: string
    }
    expect(JSON.parse(media.metadata)).toEqual({
      averageScore: 85,
      epDuration: 24,
      season: 'WINTER',
      seasonYear: 2021
    })
  })

  it('authoritative prune drops characters no longer in the source, including their list items', async () => {
    const { mediaId } = await importAnime(101)
    const bob = db.prepare(`SELECT id FROM character WHERE name='Bob'`).get() as { id: number }
    const alice = db.prepare(`SELECT id FROM character WHERE name='Alice'`).get() as { id: number }

    // Bob sits on a user list — the prune must clean this up too.
    db.prepare(`INSERT INTO list (title, entity_kind) VALUES ('Best boys', 'character')`).run()
    db.prepare(`INSERT INTO list_item (list_id, entity_id, sort_order) VALUES (1, ?, 0)`).run(
      bob.id
    )

    // Bob is replaced by Carol in the source.
    fixture = animeFixture({
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [
          charEdge('MAIN', 201, 'Alice', 301, 'Seiyuu A'),
          charEdge('SUPPORTING', 203, 'Carol', 303, 'Seiyuu C')
        ]
      }
    })
    await importAnime(101)

    const names = db.prepare('SELECT name FROM character ORDER BY name').all()
    expect(names).toEqual([{ name: 'Alice' }, { name: 'Carol' }])
    // Alice kept her row (same id) — she wasn't recreated.
    expect((db.prepare(`SELECT id FROM character WHERE name='Alice'`).get() as { id: number }).id).toBe(
      alice.id
    )
    // Bob's credit, link and list entry are gone.
    expect(
      db.prepare('SELECT COUNT(*) AS n FROM credit WHERE character_id=?').get(bob.id)
    ).toEqual({ n: 0 })
    expect(
      db.prepare('SELECT COUNT(*) AS n FROM media_character WHERE media_id=?').get(mediaId)
    ).toEqual({ n: 2 })
    expect(db.prepare('SELECT COUNT(*) AS n FROM list_item').get()).toEqual({ n: 0 })
  })

  it('rolls back everything if the import fails mid-write (atomicity)', async () => {
    // A staff edge with a null node makes upsertPerson throw inside the
    // transaction, after media/studios/characters were already written.
    fixture = animeFixture({ staff: { edges: [{ role: 'Director', node: null }] } })
    await expect(importAnime(101)).rejects.toThrow()

    expect(db.prepare('SELECT COUNT(*) AS n FROM media_item').get()).toEqual({ n: 0 })
    expect(db.prepare('SELECT COUNT(*) AS n FROM character').get()).toEqual({ n: 0 })
    expect(db.prepare('SELECT COUNT(*) AS n FROM company').get()).toEqual({ n: 0 })
  })
})

describe('importManga', () => {
  it('authoritatively reconciles genres, characters and mangaka roles', async () => {
    fixture = mangaFixture()
    const first = await importManga(201)
    const character = db.prepare(`SELECT id FROM character WHERE external_id='501'`).get() as { id: number }
    expect(first).toMatchObject({ created: true, cast: 1, staff: 1 })
    expect(db.prepare(`SELECT role FROM credit WHERE media_id=?`).all(first.mediaId)).toEqual([
      { role: 'mangaka' }
    ])

    images.resolve = (url) => (url.includes('mc501') ? 'media/manga-character-new.png' : null)
    fixture = mangaFixture({
      genres: ['Comedy'],
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [
          {
            role: 'MAIN',
            node: {
              id: 501,
              name: { full: 'Manga Hero Renamed', native: '漫画主人公改' },
              gender: 'Female',
              image: { large: 'https://img/mc501.png' }
            }
          }
        ]
      },
      staff: {
        edges: [
          {
            role: 'Editor',
            node: { id: 601, name: { full: 'Manga Editor', native: '漫画編集者' }, image: {} }
          }
        ]
      }
    })
    await importManga(201)

    expect(db.prepare(`SELECT t.name FROM media_tag mt JOIN tag t ON t.id=mt.tag_id WHERE mt.media_id=?`).all(first.mediaId)).toEqual([
      { name: 'Comedy' }
    ])
    expect(db.prepare(`SELECT name, name_native, gender, image_path FROM character WHERE id=?`).get(character.id)).toEqual({
      name: 'Manga Hero Renamed',
      name_native: '漫画主人公改',
      gender: 'female',
      image_path: 'media/manga-character-new.png'
    })
    expect(db.prepare(`SELECT name, name_native FROM person WHERE external_id='601'`).get()).toEqual({
      name: 'Manga Editor',
      name_native: '漫画編集者'
    })
    expect(db.prepare(`SELECT role FROM credit WHERE media_id=?`).all(first.mediaId)).toEqual([
      { role: 'staff' }
    ])
  })

  it('keeps the credit text and separates edition staff and source authors from mangaka', async () => {
    const person = (id: number, name: string) => ({ id, name: { full: name }, image: {} })
    fixture = mangaFixture({
      staff: {
        edges: [
          { role: 'Original Creator', node: person(701, 'Novel Author') },
          { role: 'Story', node: person(702, 'Manga Artist') },
          { role: 'Art', node: person(702, 'Manga Artist') },
          { role: 'Touch-up Art & Lettering', node: person(703, 'Letterer') },
          { role: 'Translator (English)', node: person(704, 'Translator') }
        ]
      }
    })
    const { mediaId } = await importManga(201)

    expect(
      db
        .prepare(
          `SELECT p.name, c.role, c.role_note FROM credit c JOIN person p ON p.id=c.person_id
           WHERE c.media_id=? AND c.character_id IS NULL ORDER BY c.id`
        )
        .all(mediaId)
    ).toEqual([
      { name: 'Novel Author', role: 'writer', role_note: 'Original Creator' },
      { name: 'Manga Artist', role: 'mangaka', role_note: 'Story, Art' },
      { name: 'Letterer', role: 'staff', role_note: 'Touch-up Art & Lettering' },
      { name: 'Translator', role: 'staff', role_note: 'Translator (English)' }
    ])

    // Re-import owns the writer credit too, so an unchanged payload is idempotent.
    await importManga(201)
    expect(
      db.prepare(`SELECT COUNT(*) AS n FROM credit WHERE media_id=? AND character_id IS NULL`).get(mediaId)
    ).toEqual({ n: 4 })
  })

  it('keeps a hand-made writer and does not repeat a role text that contains a comma', async () => {
    const person = (id: number, name: string) => ({ id, name: { full: name }, image: {} })
    fixture = mangaFixture({
      staff: {
        edges: [
          { role: 'Art (ch 1-3, 5)', node: person(702, 'Manga Artist') },
          { role: 'Art (ch 1-3, 5)', node: person(702, 'Manga Artist') }
        ]
      }
    })
    const { mediaId } = await importManga(201)
    const own = Number(db.prepare(`INSERT INTO person (name) VALUES ('My Writer')`).run().lastInsertRowid)
    db.prepare(`INSERT INTO credit (media_id, person_id, role) VALUES (?, ?, 'writer')`).run(mediaId, own)

    await importManga(201)
    expect(
      db
        .prepare(`SELECT person_id, role, role_note FROM credit WHERE media_id=? AND character_id IS NULL ORDER BY role`)
        .all(mediaId)
    ).toEqual([
      { person_id: expect.any(Number), role: 'mangaka', role_note: 'Art (ch 1-3, 5)' },
      { person_id: own, role: 'writer', role_note: null }
    ])
  })
})

describe('partial refresh (Library Refresh)', () => {
  // The invariant the whole feature turns on: `only` writes media_item columns
  // and NOTHING else. pruneCharacters' last two statements sweep orphans for the
  // whole SOURCE, not this media id, so a thin payload run through the normal
  // path would delete cast across the library.
  const counts = () => ({
    characters: (db.prepare('SELECT COUNT(*) AS n FROM character').get() as { n: number }).n,
    mediaCharacters: (db.prepare('SELECT COUNT(*) AS n FROM media_character').get() as { n: number })
      .n,
    credits: (db.prepare('SELECT COUNT(*) AS n FROM credit').get() as { n: number }).n,
    companies: (db.prepare('SELECT COUNT(*) AS n FROM media_company').get() as { n: number }).n,
    tags: (db.prepare('SELECT COUNT(*) AS n FROM media_tag').get() as { n: number }).n,
    relations: (db.prepare('SELECT COUNT(*) AS n FROM media_relation').get() as { n: number }).n
  })

  it('leaves every child row intact — cast, studios, genres and relations', async () => {
    await importAnime(101)
    const before = counts()
    // A full import must actually have written children, or this proves nothing.
    expect(before.characters).toBeGreaterThan(0)
    expect(before.credits).toBeGreaterThan(0)
    expect(before.companies).toBeGreaterThan(0)
    expect(before.tags).toBeGreaterThan(0)

    images.resolve = (url) => (url.includes('cover') ? 'media/dl-new-cover' : null)
    await importAnime(101, { only: ['cover'] })

    expect(counts()).toEqual(before)
    expect(db.prepare('SELECT cover_path FROM media_item').get()).toEqual({
      cover_path: 'media/dl-new-cover'
    })
  })

  it('writes only the chosen columns, leaving the others alone', async () => {
    await importAnime(101)
    db.prepare("UPDATE media_item SET title='Hand edited'").run()

    images.resolve = (url) => (url.includes('cover') ? 'media/dl-c2' : null)
    await importAnime(101, { only: ['cover'] })

    const row = db.prepare('SELECT title, cover_path FROM media_item').get() as {
      title: string
      cover_path: string
    }
    expect(row.cover_path).toBe('media/dl-c2') // asked for
    expect(row.title).toBe('Hand edited') // not asked for
  })

  it('a text refresh restores canonical fields and merges scores', async () => {
    await importAnime(101)
    db.prepare("UPDATE media_item SET title='Wrong', synopsis=NULL, total_units=NULL").run()
    await importAnime(101, { only: ['text'] })
    const row = db.prepare('SELECT title, synopsis, total_units, metadata FROM media_item').get() as {
      title: string
      synopsis: string
      total_units: number
      metadata: string
    }
    expect(row.title).toBe('Test Anime')
    expect(row.synopsis).toContain('Line one.')
    expect(row.total_units).toBe(12)
    expect(JSON.parse(row.metadata).averageScore).toBe(85)
  })

  it('never touches personal tracking', async () => {
    await importAnime(101)
    db.prepare('UPDATE media_item SET status=?, score=?, progress=?, rewatch_count=?').run(
      'Watching',
      9,
      7,
      2
    )
    await importAnime(101, { only: ['cover', 'text'] })
    expect(
      db.prepare('SELECT status, score, progress, rewatch_count FROM media_item').get()
    ).toEqual({ status: 'Watching', score: 9, progress: 7, rewatch_count: 2 })
  })

  it('refuses a title that is not in the library', async () => {
    await expect(importAnime(101, { only: ['cover'] })).rejects.toThrow(/not in the library/)
  })
})

describe('voice actors met first through a VN or game', () => {
  function withSeiyuu(native: string, full: string) {
    return animeFixture({
      characters: {
        pageInfo: { hasNextPage: false },
        edges: [
          {
            role: 'MAIN',
            node: { id: 201, name: { full: 'Ren', native: null }, gender: 'Male', image: {} },
            voiceActors: [{ id: 95, name: { full, native }, image: {} }]
          }
        ]
      }
    })
  }

  it('adopts the existing person instead of creating a second one', async () => {
    const gameVa = db
      .prepare(
        `INSERT INTO person (name, name_native, external_source, external_id)
         VALUES ('Fukuyama Jun', '福山潤', 'bangumi', '4925')`
      )
      .run().lastInsertRowid
    fixture = withSeiyuu('福山 潤', 'Jun Fukuyama')
    await importAnime(101)

    const people = db.prepare(`SELECT id, name, external_source, external_id FROM person`).all()
    expect(people).toEqual([
      { id: Number(gameVa), name: 'Jun Fukuyama', external_source: 'anilist', external_id: '95' },
      expect.objectContaining({ name: 'Director D' })
    ])
    const credit = db.prepare(`SELECT person_id FROM credit WHERE role='voice_actor'`).get()
    expect(credit).toEqual({ person_id: Number(gameVa) })
  })

  it('leaves a same-kanji person alone when the romaji names disagree', async () => {
    db.prepare(
      `INSERT INTO person (name, name_native, external_source, external_id)
       VALUES ('Fukuyama Kei', '福山潤', 'vndb', 's9')`
    ).run()
    fixture = withSeiyuu('福山潤', 'Jun Fukuyama')
    await importAnime(101)
    const sources = db
      .prepare(`SELECT external_source FROM person WHERE name_native LIKE '福山%' ORDER BY id`)
      .all()
    expect(sources).toEqual([{ external_source: 'vndb' }, { external_source: 'anilist' }])
  })
})
