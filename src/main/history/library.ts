// The History section's window onto this machine's library: which linked
// titles are owned (by importer external id), the user's own links, and the
// cast that portrays a historical person. Every query is bounded by the small
// set of titles one page links, and seeks idx_media_external / credit indexes.
//
// A curated title keyed `wikidata` (games and books, whose library rows come
// from several importers) matches any title whose media_external_link carries
// that Wikidata item: the games catalog and Hardcover record it, so one key
// finds a RAWG-era, Steam or LaunchBox game alike.

import { getSqlite } from '../db/connection'
import type { MediaType } from '@shared/types'
import { externalKey, type CastRow, type LibraryItem, type LibraryPort } from './historyViews'

interface ItemRow {
  id: number
  title: string
  media_type: MediaType
  release_date: string | null
  cover_path: string | null
  status: string | null
  external_source: string | null
  external_id: string | null
}

const COLS = 'id, title, media_type, release_date, cover_path, status, external_source, external_id'

function toItem(r: ItemRow): LibraryItem {
  const y = r.release_date ? Number(r.release_date.slice(0, 4)) : NaN
  return {
    id: r.id,
    title: r.title,
    mediaType: r.media_type,
    year: Number.isFinite(y) ? y : null,
    cover: r.cover_path,
    status: r.status,
    source: r.external_source,
    externalId: r.external_id
  }
}

export const library: LibraryPort = {
  byExternal(keys) {
    const out = new Map<string, LibraryItem>()
    if (keys.length === 0) return out
    const stmt = getSqlite().prepare(
      `SELECT ${COLS} FROM media_item WHERE external_source = ? AND external_id = ? AND media_type = ? LIMIT 1`
    )
    const linked = getSqlite().prepare(
      `SELECT ${COLS.split(', ').map((c) => `m.${c}`).join(', ')}
       FROM media_external_link l JOIN media_item m ON m.id = l.media_id
       WHERE l.source = 'wikidata' AND l.external_id = ? AND m.media_type = ? LIMIT 1`
    )
    for (const k of keys) {
      const key = externalKey(k)
      if (out.has(key)) continue
      const row = (stmt.get(k.source, k.externalId, k.mediaType) ??
        (k.source === 'wikidata' ? linked.get(k.externalId, k.mediaType) : undefined)) as ItemRow | undefined
      if (row) out.set(key, toItem(row))
    }
    return out
  },

  byIds(ids) {
    const out = new Map<number, LibraryItem>()
    if (ids.length === 0) return out
    const stmt = getSqlite().prepare(`SELECT ${COLS} FROM media_item WHERE id = ?`)
    for (const id of new Set(ids)) {
      const row = stmt.get(id) as ItemRow | undefined
      if (row) out.set(id, toItem(row))
    }
    return out
  },

  cast(mediaIds) {
    const out = new Map<number, CastRow[]>()
    if (mediaIds.length === 0) return out
    // Credits name the actor; media_character alone (anime and game casts
    // without a credited voice) still yields the character for matching.
    const credited = getSqlite().prepare(
      `SELECT cr.character_id AS characterId, c.name AS characterName, p.id AS personId,
              p.name AS personName, p.photo_path AS photo
       FROM credit cr
       JOIN person p ON p.id = cr.person_id
       LEFT JOIN character c ON c.id = cr.character_id
       WHERE cr.media_id = ?`
    )
    for (const id of new Set(mediaIds)) out.set(id, credited.all(id) as CastRow[])
    return out
  }
}

export function libraryItem(id: number): LibraryItem | null {
  const row = getSqlite().prepare(`SELECT ${COLS} FROM media_item WHERE id = ?`).get(id) as ItemRow | undefined
  return row ? toItem(row) : null
}

/**
 * The keys a library title answers to in curated History media files: its own
 * importer id and, when the title carries one, its Wikidata item. A manual
 * unlink stores an empty id, which is no key.
 */
export function historyTitleKeys(item: LibraryItem): Array<{ mediaType: MediaType; source: string; externalId: string }> {
  const keys = item.source && item.externalId ? [{ mediaType: item.mediaType, source: item.source, externalId: item.externalId }] : []
  const qid = getSqlite()
    .prepare(`SELECT external_id FROM media_external_link WHERE media_id = ? AND source = 'wikidata' AND external_id <> ''`)
    .get(item.id) as { external_id: string } | undefined
  if (qid && !(item.source === 'wikidata' && item.externalId === qid.external_id)) {
    keys.push({ mediaType: item.mediaType, source: 'wikidata', externalId: qid.external_id })
  }
  return keys
}
