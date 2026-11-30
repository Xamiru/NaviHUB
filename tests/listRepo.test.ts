import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'
import * as listRepo from '../src/main/repos/listRepo'

let db: Database.Database
vi.mock('../src/main/db/connection', () => ({
  getSqlite: () => db
}))

beforeEach(() => {
  db = createTestDb()
})

function addMedia(title: string): number {
  return Number(
    db
      .prepare(`INSERT INTO media_item (media_type, title) VALUES ('anime', ?)`)
      .run(title).lastInsertRowid
  )
}

describe('listRepo', () => {
  it('creates a list and appends items in order', () => {
    const listId = listRepo.create({ title: 'Top anime', kind: 'media', ranked: true })
    const [a, b, c] = [addMedia('A'), addMedia('B'), addMedia('C')]
    listRepo.addItem(listId, a)
    listRepo.addItem(listId, b)
    listRepo.addItem(listId, c, 'a note')

    const detail = listRepo.get(listId)!
    expect(detail.ranked).toBe(true)
    expect(detail.items.map((i) => i.name)).toEqual(['A', 'B', 'C'])
    expect(detail.items[2].note).toBe('a note')
  })

  it('addItem is idempotent per (list, entity)', () => {
    const listId = listRepo.create({ title: 'L', kind: 'media' })
    const a = addMedia('A')
    const first = listRepo.addItem(listId, a)
    const again = listRepo.addItem(listId, a)
    expect(again).toBe(first)
    expect(listRepo.get(listId)!.items).toHaveLength(1)
  })

  it('reorder persists the new order atomically', () => {
    const listId = listRepo.create({ title: 'L', kind: 'media' })
    ;['A', 'B', 'C'].forEach((t) => listRepo.addItem(listId, addMedia(t)))
    const items = listRepo.get(listId)!.items
    listRepo.reorder(listId, [items[2].itemId, items[0].itemId, items[1].itemId])
    expect(listRepo.get(listId)!.items.map((i) => i.name)).toEqual(['C', 'A', 'B'])
  })

  it('list() reports item counts and preview images per kind', () => {
    const mediaList = listRepo.create({ title: 'Media', kind: 'media' })
    listRepo.addItem(mediaList, addMedia('A'))
    listRepo.addItem(mediaList, addMedia('B'))
    const emptyList = listRepo.create({ title: 'Empty', kind: 'person' })

    const all = listRepo.list()
    const media = all.find((l) => l.id === mediaList)!
    const empty = all.find((l) => l.id === emptyList)!
    expect(media.itemCount).toBe(2)
    expect(empty.itemCount).toBe(0)
  })

  it('items pointing at a deleted entity vanish from get() and forEntity reflects membership', () => {
    const listId = listRepo.create({ title: 'L', kind: 'media' })
    const a = addMedia('A')
    listRepo.addItem(listId, a)

    expect(listRepo.forEntity('media', a)[0].contains).toBe(true)

    listRepo.removeEntityFromLists('media', a)
    expect(listRepo.get(listId)!.items).toHaveLength(0)
    expect(listRepo.forEntity('media', a)[0].contains).toBe(false)
  })

  it('removeItemByEntity removes exactly that entity from that list', () => {
    const l1 = listRepo.create({ title: 'One', kind: 'media' })
    const l2 = listRepo.create({ title: 'Two', kind: 'media' })
    const a = addMedia('A')
    listRepo.addItem(l1, a)
    listRepo.addItem(l2, a)
    listRepo.removeItemByEntity(l1, a)
    expect(listRepo.get(l1)!.items).toHaveLength(0)
    expect(listRepo.get(l2)!.items).toHaveLength(1)
  })
  it('get() carries the title row for media lists', () => {
    const listId = listRepo.create({ title: 'L', kind: 'media', ranked: true })
    const id = Number(
      db
        .prepare(
          `INSERT INTO media_item (media_type, title, release_date, status, score, metadata)
           VALUES ('game', 'Game A', '2004-03-01', 'Completed', 9, '{"rawgRating":4.5}')`
        )
        .run().lastInsertRowid
    )
    listRepo.addItem(listId, id, 'best')
    const [item] = listRepo.get(listId)!.items
    expect(item.note).toBe('best')
    expect(item.subtitle).toBe('Game')
    expect(item.media).toMatchObject({
      id,
      mediaType: 'game',
      title: 'Game A',
      releaseDate: '2004-03-01',
      status: 'Completed',
      score: 9
    })
    expect(item.appearsIn).toBeNull()
  })

  it('get() gives each listed character its debut title', () => {
    const listId = listRepo.create({ title: 'Chars', kind: 'character' })
    const addTitle = (title: string, date: string | null): number =>
      Number(
        db
          .prepare(`INSERT INTO media_item (media_type, title, release_date) VALUES ('anime', ?, ?)`)
          .run(title, date).lastInsertRowid
      )
    const sequel = addTitle('Sequel', '2010-01-01')
    const original = addTitle('Original', '2001-01-01')
    const undated = addTitle('Undated', null)
    const charId = (name: string): number =>
      Number(db.prepare(`INSERT INTO character (name) VALUES (?)`).run(name).lastInsertRowid)
    const hero = charId('Hero')
    const loner = charId('Loner')
    const nobody = charId('Nobody')
    const link = db.prepare(
      `INSERT INTO media_character (media_id, character_id, sort_order) VALUES (?, ?, ?)`
    )
    link.run(sequel, hero, 0)
    link.run(original, hero, 5)
    link.run(undated, hero, 0)
    link.run(undated, loner, 1)
    listRepo.addItem(listId, hero)
    listRepo.addItem(listId, loner)
    listRepo.addItem(listId, nobody)

    const items = listRepo.get(listId)!.items
    expect(items.map((i) => i.appearsIn?.title ?? null)).toEqual(['Original', 'Undated', null])
    expect(items[0].appearsIn).toEqual({ id: original, title: 'Original', mediaType: 'anime' })
    expect(items.every((i) => i.media === null)).toBe(true)
  })
})
