import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'

// History's window onto the library: a curated title keyed by its Wikidata
// item matches a game or book whatever importer created the row, through the
// media_external_link the games catalog or Hardcover recorded.

let db: Database.Database

vi.mock('../src/main/db/connection', () => ({ getSqlite: () => db }))

import { historyTitleKeys, library, libraryItem } from '../src/main/history/library'

beforeEach(() => {
  db = createTestDb()
  const add = db.prepare('INSERT INTO media_item (id, media_type, title, external_source, external_id) VALUES (?, ?, ?, ?, ?)')
  add.run(1, 'game', 'A strategy game', 'rawg', '123')
  add.run(2, 'game', 'Another game', 'steam', '456')
  add.run(3, 'book', 'A history book', 'hardcover', '789')
  add.run(4, 'anime', 'An anime', 'anilist', '101')
  const link = db.prepare("INSERT INTO media_external_link (media_id, source, external_id, method) VALUES (?, 'wikidata', ?, ?)")
  link.run(1, 'Q100', 'xref')
  link.run(2, '', 'manual') // the user unlinked it: no key
  link.run(3, 'Q300', 'wikidata')
})

describe('History library matching', () => {
  it('finds titles by importer id and by their Wikidata item', () => {
    const owned = library.byExternal([
      { mediaType: 'game', source: 'wikidata', externalId: 'Q100' },
      { mediaType: 'book', source: 'wikidata', externalId: 'Q300' },
      { mediaType: 'anime', source: 'anilist', externalId: '101' },
      // The item exists but on a book, not a game: no match across media types.
      { mediaType: 'game', source: 'wikidata', externalId: 'Q300' },
      { mediaType: 'game', source: 'wikidata', externalId: 'Q999' }
    ])
    expect([...owned.entries()].map(([k, v]) => [k, v.id])).toEqual([
      ['wikidata|game|Q100', 1],
      ['wikidata|book|Q300', 3],
      ['anilist|anime|101', 4]
    ])
  })

  it('gives a title its importer key and its Wikidata key, never an unlinked one', () => {
    expect(historyTitleKeys(libraryItem(1)!)).toEqual([
      { mediaType: 'game', source: 'rawg', externalId: '123' },
      { mediaType: 'game', source: 'wikidata', externalId: 'Q100' }
    ])
    expect(historyTitleKeys(libraryItem(2)!)).toEqual([{ mediaType: 'game', source: 'steam', externalId: '456' }])
    expect(historyTitleKeys(libraryItem(4)!)).toEqual([{ mediaType: 'anime', source: 'anilist', externalId: '101' }])
  })
})
