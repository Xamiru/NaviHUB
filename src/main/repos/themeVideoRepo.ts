import { getSqlite } from '../db/connection'
import type { ThemeVideo } from '@shared/types'

// The videos of one theme. theme_video keys on the theme's external id within its
// title, because a theme refresh re-inserts every theme_song row under a new id.

export interface ThemeRef {
  mediaId: number
  anime: string
  anilistId: number | null
  externalId: string | null
  slug: string | null
  title: string | null
}

export function theme(themeId: number): ThemeRef | null {
  const row = getSqlite()
    .prepare(
      `SELECT ts.media_id, ts.external_id, ts.slug, ts.title, m.title AS anime,
              CASE WHEN m.external_source = 'anilist' THEN m.external_id END AS anilist_id
       FROM theme_song ts JOIN media_item m ON m.id = ts.media_id WHERE ts.id = ?`
    )
    .get(themeId) as Record<string, unknown> | undefined
  if (!row) return null
  return {
    mediaId: row.media_id as number,
    anime: row.anime as string,
    anilistId: row.anilist_id ? Number(row.anilist_id) : null,
    externalId: (row.external_id as string) ?? null,
    slug: (row.slug as string) ?? null,
    title: (row.title as string) ?? null
  }
}

function toVideo(r: Record<string, unknown>): ThemeVideo {
  return {
    id: r.id as number,
    url: r.url as string,
    version: (r.version as number) ?? null,
    episodes: (r.episodes as string) ?? null,
    spoiler: !!r.spoiler,
    nsfw: !!r.nsfw,
    resolution: (r.resolution as number) ?? null,
    creditless: !!r.creditless,
    subbed: !!r.subbed,
    lyrics: !!r.lyrics,
    uncensored: !!r.uncensored,
    overlap: (r.overlap as string) ?? null,
    source: (r.source as string) ?? null,
    size: (r.size as number) ?? null,
    filePath: (r.file_path as string) ?? null
  }
}

export function listForTheme(themeId: number): ThemeVideo[] {
  const rows = getSqlite()
    .prepare(
      `SELECT tv.* FROM theme_video tv
       JOIN theme_song ts ON ts.media_id = tv.media_id AND ts.external_id = tv.theme_external_id
       WHERE ts.id = ? ORDER BY COALESCE(tv.sort_order, 1000), tv.id`
    )
    .all(themeId) as Record<string, unknown>[]
  return rows.map(toVideo)
}

export function get(videoId: number): (ThemeVideo & { externalId: string; themeId: number | null }) | null {
  const row = getSqlite()
    .prepare(
      `SELECT tv.*, ts.id AS theme_id FROM theme_video tv
       LEFT JOIN theme_song ts ON ts.media_id = tv.media_id AND ts.external_id = tv.theme_external_id
       WHERE tv.id = ?`
    )
    .get(videoId) as Record<string, unknown> | undefined
  if (!row) return null
  return {
    ...toVideo(row),
    externalId: row.external_id as string,
    themeId: (row.theme_id as number) ?? null
  }
}

// False when the row went away meanwhile (the title was deleted).
export function setFilePath(videoId: number, filePath: string | null): boolean {
  return (
    getSqlite().prepare('UPDATE theme_video SET file_path = ? WHERE id = ?').run(filePath, videoId)
      .changes > 0
  )
}

// The saved copies of a title's videos, read before the title is deleted: the
// rows cascade with it, the files do not.
// Every downloaded video's path, for the Songs page's count and size.
export function savedFiles(): string[] {
  return getSqlite()
    .prepare('SELECT file_path FROM theme_video WHERE file_path IS NOT NULL')
    .pluck()
    .all() as string[]
}

export function savedFilesForMedia(mediaId: number): string[] {
  return getSqlite()
    .prepare('SELECT file_path FROM theme_video WHERE media_id = ? AND file_path IS NOT NULL')
    .pluck()
    .all(mediaId) as string[]
}
