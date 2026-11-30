import { getSqlite } from '../db/connection'
import { communityScoreSql } from './communityScore'
import {
  mapMedia,
  mapMediaSummary,
  mapMediaTag,
  mapPerson,
  mapCompany,
  mapCharacter
} from './mappers'
import * as listRepo from './listRepo'
import * as tierListRepo from './tierListRepo'
import * as settingsRepo from './settingsRepo'
import type {
  MediaItem,
  MediaSummary,
  MediaItemInput,
  MediaListFilter,
  MediaListPageRequest,
  MediaListPage,
  HomeLibraryOverview,
  SeasonalAnimeOverview,
  MediaListFacets,
  MediaDetail,
  CastEntry,
  MediaCharacterEntry,
  ThemeSong,
  CreditRole,
  MediaCompanyRole,
  MediaRelation,
  MediaType,
  LibraryTimeStats,
  LibraryInsights,
  TimeStatsItem,
  TimeStatsByType,
  JpMilestones,
  ResumePoint,
  ActivityHeatmap,
  ActivitySourceKey
} from '@shared/types'
import { parseStatuses } from '@shared/mediaProgress'
import {
  STAT_TYPES,
  ESTIMATED_TYPES,
  STAT_ROW_COLUMNS,
  COMPLETED_STATUS_SQL,
  completedLabels,
  isConsumed,
  rowMinutes,
  type StatRow,
  type TimeStatsConfig
} from '@shared/timeStats'
import { shuffle } from '@shared/shuffle'

// Columns that map 1:1 from MediaItemInput -> media_item (excluding tags).
const COL = {
  mediaType: 'media_type',
  title: 'title',
  titleOriginal: 'title_original',
  synopsis: 'synopsis',
  coverPath: 'cover_path',
  releaseDate: 'release_date',
  totalUnits: 'total_units',
  status: 'status',
  score: 'score',
  progress: 'progress',
  rewatchCount: 'rewatch_count',
  notes: 'notes',
  favorite: 'favorite',
  metadata: 'metadata'
} as const

function normalize(key: string, value: unknown): unknown {
  if (key === 'favorite') return value ? 1 : 0
  if (key === 'metadata') return value == null ? null : JSON.stringify(value)
  return value === undefined ? null : value
}

// ---- Derived SQL expressions shared by list filters, sorts and facets -------
// Every external source stores its rating under its own metadata key on its own
// scale; COALESCE folds them into ONE 0-100 "community score" so a single
// slider/sort works across anime, games, VNs and film. IMDb is 0-10 → ×10.
// The shared 0-100 community score (repos/communityScore.ts owns the rule).
const COMMUNITY_SQL = communityScoreSql('m')

// Release year: the date's year, falling back to AniList's canonical seasonYear
// for titles imported without a date.
const YEAR_SQL = `COALESCE(
  CAST(substr(m.release_date, 1, 4) AS INTEGER),
  CAST(json_extract(m.metadata, '$.seasonYear') AS INTEGER)
)`

// Airing season — mirrors seasonForItem() in @shared/season.ts: canonical
// metadata wins (AniList puts late-December premieres in the NEXT winter),
// month quarters are the fallback. Keep the two in step.
const SEASON_SQL = `CASE
  WHEN lower(json_extract(m.metadata, '$.season')) IN ('winter','spring','summer','fall')
    THEN lower(json_extract(m.metadata, '$.season'))
  WHEN m.release_date IS NULL THEN NULL
  WHEN CAST(substr(m.release_date, 6, 2) AS INTEGER) BETWEEN 1 AND 3 THEN 'winter'
  WHEN CAST(substr(m.release_date, 6, 2) AS INTEGER) BETWEEN 4 AND 6 THEN 'spring'
  WHEN CAST(substr(m.release_date, 6, 2) AS INTEGER) BETWEEN 7 AND 9 THEN 'summer'
  WHEN CAST(substr(m.release_date, 6, 2) AS INTEGER) BETWEEN 10 AND 12 THEN 'fall'
  ELSE NULL
END`

const RELEASE_YEAR_SQL = `CASE
  WHEN substr(m.release_date, 1, 10) GLOB
    '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    THEN CAST(substr(m.release_date, 1, 4) AS INTEGER)
  ELSE NULL
END`

// Seasonal browse follows seasonForItem(): a positive integer seasonYear is
// canonical only alongside a valid canonical season. Otherwise the release
// year wins, including when free-form metadata contains an unusable value.
const SEASON_YEAR_SQL = `CASE
  WHEN lower(json_extract(m.metadata, '$.season')) IN ('winter','spring','summer','fall')
    THEN COALESCE(
      CASE WHEN json_type(m.metadata, '$.seasonYear') IN ('integer','real')
        AND json_extract(m.metadata, '$.seasonYear') > 0
        AND json_extract(m.metadata, '$.seasonYear') =
          CAST(json_extract(m.metadata, '$.seasonYear') AS INTEGER)
        THEN CAST(json_extract(m.metadata, '$.seasonYear') AS INTEGER)
        ELSE NULL
      END,
      ${RELEASE_YEAR_SQL}
    )
  ELSE ${RELEASE_YEAR_SQL}
END`

const SEASON_KEYS = new Set(['winter', 'spring', 'summer', 'fall'])

// Card queries never ship detail prose or the full provider metadata object.
// Metacritic is the one metadata value rendered by a card today.
const MEDIA_SUMMARY_SQL = `m.id, m.media_type, m.title, m.title_original,
  NULL AS synopsis, m.cover_path, m.release_date, m.total_units, m.status,
  m.score, m.progress, m.rewatch_count, m.favorite,
  CASE WHEN json_valid(m.metadata) THEN
    CASE WHEN json_type(m.metadata, '$.metacritic') IN ('integer', 'real')
      THEN json_object('metacritic', json_extract(m.metadata, '$.metacritic'))
      ELSE NULL END
    ELSE NULL END AS metadata,
  m.created_at, m.updated_at`

const SEASONAL_SUMMARY_SQL = `m.id, m.media_type, m.title, m.title_original,
  NULL AS synopsis, m.cover_path, m.release_date, m.total_units, m.status,
  m.score, m.progress, m.rewatch_count, m.favorite,
  json_object('season', ${SEASON_SQL}, 'seasonYear', ${SEASON_YEAR_SQL}) AS metadata,
  m.created_at, m.updated_at`

// Sort key -> column/expression. A whitelist on purpose: the value reaches SQL
// by interpolation, so it must never come from the filter object directly.
const SORT_SQL: Record<NonNullable<MediaListFilter['sort']>, string> = {
  title: 'm.title',
  score: 'm.score',
  communityScore: COMMUNITY_SQL,
  updated: 'm.updated_at',
  added: 'm.created_at',
  release: 'm.release_date',
  progress: 'm.progress',
  units: 'm.total_units',
  timesConsumed: 'm.rewatch_count',
  random: 'RANDOM()'
}

function finite(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null
}

// WHERE clauses for everything except the media type. facets() deliberately
// ignores the active filters, so it doesn't share this. Exported for themeRepo:
// the Songs page narrows the anime library with the very same filter object, so
// it must produce byte-identical clauses (alias the media_item table as `m`).
export function buildWhere(filter: MediaListFilter): { where: string[]; params: unknown[] } {
  const where: string[] = ['m.media_type = ?']
  const params: unknown[] = [filter.mediaType]

  const statuses = (filter.statuses ?? []).filter((s) => typeof s === 'string' && s !== '')
  if (statuses.length) {
    where.push(`m.status IN (${statuses.map(() => '?').join(',')})`)
    params.push(...statuses)
  } else if (filter.status) {
    where.push('m.status = ?')
    params.push(filter.status)
  }

  if (filter.search) {
    where.push('(m.title LIKE ? OR m.title_original LIKE ?)')
    const q = `%${filter.search}%`
    params.push(q, q)
  }

  const tagIds = (filter.tagIds ?? []).filter((id) => Number.isInteger(id))
  const tags = tagIds.length ? tagIds : filter.tagId ? [filter.tagId] : []
  if (tags.length) {
    if (filter.tagMode === 'all') {
      // Every tag must be present — one EXISTS per tag.
      for (const id of tags) {
        where.push('EXISTS (SELECT 1 FROM media_tag mt WHERE mt.media_id = m.id AND mt.tag_id = ?)')
        params.push(id)
      }
    } else {
      where.push(
        `EXISTS (SELECT 1 FROM media_tag mt WHERE mt.media_id = m.id
                 AND mt.tag_id IN (${tags.map(() => '?').join(',')}))`
      )
      params.push(...tags)
    }
  }

  if (filter.favorite) where.push('m.favorite = 1')

  if (filter.unrated) {
    where.push('m.score IS NULL')
  } else {
    const scoreMin = finite(filter.scoreMin)
    const scoreMax = finite(filter.scoreMax)
    if (scoreMin != null) {
      where.push('m.score >= ?')
      params.push(scoreMin)
    }
    if (scoreMax != null) {
      where.push('m.score <= ?')
      params.push(scoreMax)
    }
  }

  const bounded = (expr: string, min: unknown, max: unknown): void => {
    const lo = finite(min)
    const hi = finite(max)
    if (lo != null) {
      where.push(`${expr} >= ?`)
      params.push(lo)
    }
    if (hi != null) {
      where.push(`${expr} <= ?`)
      params.push(hi)
    }
  }
  bounded(COMMUNITY_SQL, filter.communityMin, filter.communityMax)
  bounded(YEAR_SQL, filter.yearMin, filter.yearMax)
  bounded('m.total_units', filter.unitsMin, filter.unitsMax)

  const seasons = (filter.seasons ?? []).filter((s) => SEASON_KEYS.has(s))
  if (seasons.length) {
    where.push(`${SEASON_SQL} IN (${seasons.map(() => '?').join(',')})`)
    params.push(...seasons)
  }

  return { where, params }
}

// ORDER BY for a filtered media query. Appends the seed to `params` when the
// sort is 'random', so callers must pass the same array their WHERE params are
// in. `randomIdExpr` is the row id the shuffle hashes — themeRepo passes the
// SONG id so a random Songs page shuffles songs, not whole anime.
export function buildOrder(
  filter: MediaListFilter,
  params: unknown[],
  randomIdExpr = 'm.id'
): string {
  const sortCol = SORT_SQL[filter.sort as keyof typeof SORT_SQL] ?? SORT_SQL.updated
  const dir = filter.sortDir === 'asc' ? 'ASC' : 'DESC'
  // NULLs always sort last regardless of direction. 'random' is instead a
  // SEEDED hash of the row id: same seed -> same order, so a refetch (or the
  // renderer's scroll-fed batching) doesn't reshuffle under the user; the
  // renderer bumps the seed to deal a new hand.
  if (filter.sort === 'random') {
    // Multiplicative hash mod a prime. The MULTIPLIER carries the seed (an
    // additive seed would only rotate the same order) and is folded in JS so
    // `id * mult` can never overflow SQLite's 64-bit integers.
    const seed = Math.abs(Math.trunc(finite(filter.seed) ?? 0))
    const mult = ((seed * 2 + 1) * 2654435761) % 2147483647
    params.push(mult)
    return `((${randomIdExpr} * ?) % 2147483647) ASC`
  }
  return `(${sortCol} IS NULL) ASC, ${sortCol} ${dir}, m.title ASC`
}

export function list(filter: MediaListFilter): MediaItem[] {
  const db = getSqlite()
  const { where, params } = buildWhere(filter)
  const order = buildOrder(filter, params)

  const rows = db
    .prepare(
      `SELECT m.* FROM media_item m
       WHERE ${where.join(' AND ')}
       ORDER BY ${order}`
    )
    .all(...params)
  return rows.map(mapMedia)
}

export function listPage(request: MediaListPageRequest): MediaListPage {
  const db = getSqlite()
  const limit = Math.max(24, Math.min(192, Math.trunc(request.limit) || 96))
  const offset = Math.max(0, Math.trunc(request.offset) || 0)
  const { where, params } = buildWhere(request.filter)
  const countParams = [...params]
  const order = buildOrder(request.filter, params)
  const clause = where.join(' AND ')
  const total = (
    db.prepare(`SELECT COUNT(*) AS n FROM media_item m WHERE ${clause}`).get(...countParams) as {
      n: number
    }
  ).n
  const rows = db
    .prepare(
      `SELECT ${MEDIA_SUMMARY_SQL} FROM media_item m
       WHERE ${clause}
       ORDER BY ${order}
       LIMIT ? OFFSET ?`
    )
    .all(...params, limit, offset)
  const items = rows.map(mapMediaSummary)
  return { items, total, offset, hasMore: offset + items.length < total }
}

export function homeOverview(today: string): HomeLibraryOverview {
  const db = getSqlite()
  const rows = db
    .prepare(`SELECT ${MEDIA_SUMMARY_SQL} FROM media_item m`)
    .all()
    .map(mapMediaSummary)
  const statusesByType = new Map<MediaType, string[]>()
  const statusesFor = (type: MediaType): string[] => {
    const existing = statusesByType.get(type)
    if (existing) return existing
    const statuses = parseStatuses(settingsRepo.get(`${type}.statuses`), type)
    statusesByType.set(type, statuses)
    return statuses
  }
  const statusAt = (item: MediaSummary, index: number): boolean =>
    item.status === (statusesFor(item.mediaType)[index] ?? '')
  const continuing = rows.filter((item) => statusAt(item, 0)).sort(byUpdatedDesc)
  const completed = rows.filter((item) => statusAt(item, 1))
  const planned = rows.filter((item) => {
    const statuses = statusesFor(item.mediaType)
    return item.status === statuses.at(-1)
  })
  const spotlightBase = (planned.length ? planned : rows).sort((a, b) => a.id - b.id)
  // A bounded daily window walks the whole backlog in 24-title steps. Every
  // title becomes eligible without sending an unbounded shelf across IPC.
  const day = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000)
  const start = spotlightBase.length
    ? ((day * 24) % spotlightBase.length + spotlightBase.length) % spotlightBase.length
    : 0
  const spotlightWindow = Array.from(
    { length: Math.min(24, spotlightBase.length) },
    (_, index) => spotlightBase[(start + index) % spotlightBase.length]
  )
  const spotlightIds = spotlightWindow.map((item) => item.id)
  const synopsisById = new Map<number, string | null>()
  if (spotlightIds.length) {
    for (const row of db
      .prepare(
        `SELECT id, synopsis FROM media_item WHERE id IN (${spotlightIds.map(() => '?').join(',')})`
      )
      .all(...spotlightIds) as { id: number; synopsis: string | null }[]) {
      synopsisById.set(row.id, row.synopsis ?? null)
    }
  }
  const scores = rows.map((item) => item.score).filter((score): score is number => score != null)
  return {
    wall: shuffle(rows.filter((item) => item.coverPath)).slice(0, 24),
    recent: [...rows].sort(byCreatedDesc).slice(0, 10),
    continuing: continuing.slice(0, 12),
    // Home's "Start next": the backlog, newest additions first.
    planned: [...planned].sort(byCreatedDesc).slice(0, 12),
    favorites: rows.filter((item) => item.favorite).sort(byUpdatedDesc).slice(0, 12),
    spotlight: spotlightWindow.map((item) => ({
      ...item,
      synopsis: synopsisById.get(item.id) ?? null
    })),
    spotlightFromBacklog: planned.length > 0,
    stats: {
      titles: rows.length,
      inProgress: continuing.length,
      completed: completed.length,
      planned: planned.length,
      favorites: rows.filter((item) => item.favorite).length,
      avgScore: scores.length
        ? (scores.reduce((total, score) => total + score, 0) / scores.length).toFixed(1)
        : null
    }
  }
}

export function seasonalAnime(year: number, includeUnknown = false): SeasonalAnimeOverview {
  const db = getSqlite()
  const selectedYear = Math.max(1, Math.trunc(year))
  const known = `${SEASON_YEAR_SQL} IS NOT NULL AND ${SEASON_SQL} IS NOT NULL`
  const unknown = `${SEASON_YEAR_SQL} IS NULL OR ${SEASON_SQL} IS NULL`
  const years = db
    .prepare(
      `SELECT ${SEASON_YEAR_SQL} AS year, COUNT(*) AS count
       FROM media_item m
       WHERE m.media_type = 'anime' AND ${known}
       GROUP BY ${SEASON_YEAR_SQL}
       ORDER BY year DESC`
    )
    .all() as { year: number; count: number }[]
  const items = db
    .prepare(
      `SELECT ${SEASONAL_SUMMARY_SQL} FROM media_item m
       WHERE m.media_type = 'anime' AND ${known} AND ${SEASON_YEAR_SQL} = ?
       ORDER BY m.release_date ASC, m.title ASC`
    )
    .all(selectedYear)
    .map(mapMediaSummary)
  const unknownCount = (
    db
      .prepare(`SELECT COUNT(*) AS count FROM media_item m WHERE m.media_type = 'anime' AND (${unknown})`)
      .get() as { count: number }
  ).count
  const unknownItems = includeUnknown
    ? db
        .prepare(
          `SELECT ${SEASONAL_SUMMARY_SQL} FROM media_item m
           WHERE m.media_type = 'anime' AND (${unknown})
           ORDER BY m.title ASC`
        )
        .all()
        .map(mapMediaSummary)
    : []
  return { year: selectedYear, years, items, unknown: unknownItems, unknownCount }
}

const byCreatedDesc = (a: MediaSummary, b: MediaSummary): number =>
  b.createdAt.localeCompare(a.createdAt)
const byUpdatedDesc = (a: MediaSummary, b: MediaSummary): number =>
  b.updatedAt.localeCompare(a.updatedAt)

// Slider bounds for the list page's filter panel. Deliberately ignores the
// active filters: the sliders must not collapse around the current selection.
export function facets(mediaType: string): MediaListFacets {
  const row = getSqlite()
    .prepare(
      `SELECT MIN(${YEAR_SQL}) AS year_min,
              MAX(${YEAR_SQL}) AS year_max,
              MAX(m.total_units) AS units_max,
              COUNT(*) AS total
       FROM media_item m WHERE m.media_type = ?`
    )
    .get(mediaType) as {
    year_min: number | null
    year_max: number | null
    units_max: number | null
    total: number
  }
  return {
    yearMin: row.year_min ?? null,
    yearMax: row.year_max ?? null,
    unitsMax: row.units_max ?? null,
    total: row.total
  }
}

export function statusCounts(mediaType: string): Record<string, number> {
  const db = getSqlite()
  const rows = db
    .prepare(
      `SELECT status, COUNT(*) AS n FROM media_item
       WHERE media_type = ? GROUP BY status`
    )
    .all(mediaType) as { status: string | null; n: number }[]
  const out: Record<string, number> = {}
  for (const r of rows) if (r.status) out[r.status] = r.n
  return out
}

// ---- Library time stats (the /stats page) ----------------------------------
// Aggregate "time consumed" across every media type, normalized to MINUTES.
// Model: fetch the candidate rows once, do all per-type math in JS through
// @shared/timeStats (the quiz-pool child's creditTime uses the same rules).

function num(key: string, fallback: number): number {
  const v = Number(settingsRepo.get(key))
  return Number.isFinite(v) && v > 0 ? v : fallback
}

// Settings for the shared time math, read here because the quiz-pool child
// cannot reach settingsRepo. Completion is the positional second status, so a
// renamed "Completed" keeps counting (jpMilestones uses the same rule).
export function timeStatsConfig(): TimeStatsConfig {
  const completed: TimeStatsConfig['completed'] = {}
  for (const t of STAT_TYPES) completed[t] = parseStatuses(settingsRepo.get(`${t}.statuses`), t)[1]
  return {
    animeEp: num('stats.animeEpMinutes', 24),
    tvEp: num('stats.tvEpMinutes', 40),
    mangaCh: num('stats.mangaChapterMinutes', 5),
    bookPage: num('stats.bookPageMinutes', 1.5),
    completed
  }
}

// Every consumed row (optionally of one type) with its minutes.
function consumedItems(cfg: TimeStatsConfig, mediaType?: MediaType): TimeStatsItem[] {
  const types = mediaType ? [mediaType] : STAT_TYPES
  const labels = completedLabels(cfg)
  const rows = getSqlite()
    .prepare(
      `SELECT ${STAT_ROW_COLUMNS}
       FROM media_item m
       WHERE m.media_type IN (${types.map(() => '?').join(',')})
         AND (m.progress > 0 OR m.rewatch_count > 0
              OR ${COMPLETED_STATUS_SQL} IN (${labels.map(() => '?').join(',') || 'NULL'}))`
    )
    .all(...types, ...labels) as StatRow[]
  const out: TimeStatsItem[] = []
  for (const r of rows) {
    if (!isConsumed(r, cfg)) continue
    const { minutes, estimated } = rowMinutes(r, cfg)
    out.push({
      id: r.id,
      mediaType: r.media_type,
      title: r.title,
      coverPath: r.cover_path,
      minutes,
      estimated,
      progress: r.progress,
      totalUnits: r.total_units,
      rewatchCount: r.rewatch_count
    })
  }
  return out
}

export function timeStats(): LibraryTimeStats {
  const db = getSqlite()
  const items = consumedItems(timeStatsConfig())

  const placeholders = STAT_TYPES.map(() => '?').join(',')
  const libraryCount = (
    db
      .prepare(`SELECT COUNT(*) AS n FROM media_item WHERE media_type IN (${placeholders})`)
      .get(...STAT_TYPES) as { n: number }
  ).n

  const byTypeMap = new Map<
    MediaType,
    { minutes: number; itemCount: number; items: TimeStatsItem[]; estimated: boolean }
  >()
  for (const t of STAT_TYPES) {
    byTypeMap.set(t, { minutes: 0, itemCount: 0, items: [], estimated: ESTIMATED_TYPES.has(t) })
  }

  let totalMinutes = 0
  let longest: TimeStatsItem | null = null
  let mostRevisited: (TimeStatsItem & { times: number }) | null = null

  for (const item of items) {
    const bucket = byTypeMap.get(item.mediaType)!
    bucket.minutes += item.minutes
    bucket.itemCount += 1
    bucket.items.push(item)
    if (item.estimated) bucket.estimated = true
    totalMinutes += item.minutes
    if (item.minutes > 0 && (!longest || item.minutes > longest.minutes)) longest = item
    if (item.rewatchCount >= 2 && (!mostRevisited || item.rewatchCount > mostRevisited.times)) {
      mostRevisited = { ...item, times: item.rewatchCount }
    }
  }

  const byType: TimeStatsByType[] = STAT_TYPES.map((t) => {
    const b = byTypeMap.get(t)!
    return {
      mediaType: t,
      minutes: b.minutes,
      estimated: b.estimated,
      itemCount: b.itemCount,
      topItems: [...b.items].sort((a, c) => c.minutes - a.minutes).slice(0, 5)
    }
  })

  return {
    totalMinutes,
    consumedCount: items.length,
    libraryCount,
    byType,
    longest,
    mostRevisited
  }
}

// Every consumed title of one type, biggest first: the leaderboard's Show all.
export function timeStatsForType(mediaType: MediaType): TimeStatsItem[] {
  if (!STAT_TYPES.includes(mediaType)) return []
  return consumedItems(timeStatsConfig(), mediaType).sort(
    (a, b) => b.minutes - a.minutes || a.title.localeCompare(b.title)
  )
}

// Scores and release decades for /stats. Two GROUP BYs over media_item; the
// renderer buckets the raw scores against the user's score.max.
export function libraryInsights(): LibraryInsights {
  const db = getSqlite()
  const cfg = timeStatsConfig()
  const typeList = STAT_TYPES.map(() => '?').join(',')
  const scores = (
    db
      .prepare(
        `SELECT media_type, score, COUNT(*) AS n FROM media_item
         WHERE score IS NOT NULL AND score > 0 AND media_type IN (${typeList})
         GROUP BY media_type, score`
      )
      .all(...STAT_TYPES) as { media_type: MediaType; score: number; n: number }[]
  ).map((r) => ({ mediaType: r.media_type, score: r.score, count: r.n }))

  // Finished = the type's positional completed status, or a logged pass.
  const finishedBy = STAT_TYPES.filter((t) => cfg.completed[t])
  const finishedSql = finishedBy
    .map(() => `(m.media_type = ? AND ${COMPLETED_STATUS_SQL} = ?)`)
    .join(' OR ')
  const finishedArgs = finishedBy.flatMap((t) => [t, cfg.completed[t]!.trim().toLowerCase()])
  const rows = db
    .prepare(
      `SELECT m.media_type,
              CASE WHEN substr(m.release_date, 1, 4) GLOB '[0-9][0-9][0-9][0-9]'
                     THEN CAST(substr(m.release_date, 1, 4) AS INTEGER)
                   ELSE CAST(json_extract(m.metadata, '$.seasonYear') AS INTEGER)
              END AS year,
              COUNT(*) AS n
       FROM media_item m
       WHERE m.media_type IN (${typeList})
         AND (m.rewatch_count > 0${finishedSql ? ` OR ${finishedSql}` : ''})
       GROUP BY m.media_type, year`
    )
    .all(...STAT_TYPES, ...finishedArgs) as { media_type: MediaType; year: number | null; n: number }[]

  const decadeMap = new Map<string, { decade: number; mediaType: MediaType; count: number }>()
  let unknownYear = 0
  for (const r of rows) {
    if (!r.year || r.year < 1000) {
      unknownYear += r.n
      continue
    }
    const decade = Math.floor(r.year / 10) * 10
    const key = `${decade}:${r.media_type}`
    const cur = decadeMap.get(key)
    if (cur) cur.count += r.n
    else decadeMap.set(key, { decade, mediaType: r.media_type, count: r.n })
  }
  const decades = [...decadeMap.values()].sort(
    (a, b) => a.decade - b.decade || a.mediaType.localeCompare(b.mediaType)
  )
  return { scores, decades, unknownYear }
}

export function get(id: number): MediaDetail | null {
  const db = getSqlite()
  const row = db.prepare('SELECT * FROM media_item WHERE id = ?').get(id)
  if (!row) return null
  const base = mapMedia(row)

  // The full-page backdrop, if the user flagged one on the Art tab. At most one
  // row carries the flag (pictures.setBackground enforces it); ORDER BY id is
  // belt and braces.
  const backgroundRow = db
    .prepare(
      'SELECT file_path FROM media_image WHERE media_id = ? AND is_background = 1 ORDER BY id LIMIT 1'
    )
    .get(id) as { file_path: string } | undefined
  const backgroundPath = backgroundRow?.file_path ?? null

  const tags = db
    .prepare(
      `SELECT t.id, t.name, t.category, mt.weight, mt.tag_group FROM tag t JOIN media_tag mt ON mt.tag_id = t.id
       WHERE mt.media_id = ?
       ORDER BY t.category IS 'genre' DESC, mt.weight IS NULL, mt.weight DESC, t.name`
    )
    .all(id)
    .map(mapMediaTag)

  const companies = (
    db
      .prepare(
        `SELECT mc.id AS mc_id, mc.role AS mc_role,
                c.id, c.name, c.name_native, c.type, c.logo_path,
                c.external_source, c.external_id
         FROM media_company mc
         JOIN company c ON c.id = mc.company_id
         WHERE mc.media_id = ? ORDER BY c.name`
      )
      .all(id) as Record<string, unknown>[]
  ).map((r) => ({
    id: r.mc_id as number,
    role: r.mc_role as MediaCompanyRole,
    company: mapCompany(r)
  }))

  const cast: CastEntry[] = (
    db
      .prepare(
        `SELECT cr.id AS credit_id, cr.role AS credit_role, cr.language AS credit_language,
              cr.role_note AS credit_role_note,
                p.id AS p_id, p.name AS p_name, p.name_native AS p_name_native,
                p.photo_path AS p_photo_path, p.bio AS p_bio, p.birthday AS p_birthday,
                p.external_source AS p_external_source, p.external_id AS p_external_id,
                ch.id AS ch_id, ch.name AS ch_name, ch.name_native AS ch_name_native,
                ch.gender AS ch_gender, ch.image_path AS ch_image_path,
                ch.description AS ch_description
         FROM credit cr
         JOIN person p ON p.id = cr.person_id
         LEFT JOIN character ch ON ch.id = cr.character_id
         WHERE cr.media_id = ?
         ORDER BY COALESCE(cr.importance, 100) ASC, cr.id ASC`
      )
      .all(id) as Record<string, unknown>[]
  ).map((r) => ({
    creditId: r.credit_id as number,
    role: r.credit_role as CreditRole,
    language: (r.credit_language as string) ?? null,
    roleNote: (r.credit_role_note as string | null) ?? null,
    person: mapPerson({
      id: r.p_id,
      name: r.p_name,
      name_native: r.p_name_native,
      photo_path: r.p_photo_path,
      bio: r.p_bio,
      birthday: r.p_birthday,
      external_source: r.p_external_source,
      external_id: r.p_external_id
    }),
    character:
      r.ch_id == null
        ? null
        : mapCharacter({
            id: r.ch_id,
            name: r.ch_name,
            name_native: r.ch_name_native,
            gender: r.ch_gender,
            image_path: r.ch_image_path,
            description: r.ch_description
          })
  }))

  // Character-centric list: every linked character in source order, each with
  // all of its voice actors (so a char with multiple VAs appears once).
  const charRows = db
    .prepare(
      `SELECT mc.sort_order AS sort_order,
              ch.id AS ch_id, ch.name AS ch_name, ch.name_native AS ch_name_native,
              ch.gender AS ch_gender, ch.image_path AS ch_image_path,
              ch.description AS ch_description,
              cr.id AS credit_id, cr.language AS credit_language,
              p.id AS p_id, p.name AS p_name, p.name_native AS p_name_native,
              p.photo_path AS p_photo_path, p.bio AS p_bio, p.birthday AS p_birthday,
              p.external_source AS p_external_source, p.external_id AS p_external_id
       FROM media_character mc
       JOIN character ch ON ch.id = mc.character_id
       LEFT JOIN credit cr
         ON cr.media_id = mc.media_id AND cr.character_id = mc.character_id
            AND cr.role IN ('voice_actor', 'actor')
       LEFT JOIN person p ON p.id = cr.person_id
       WHERE mc.media_id = ?
       ORDER BY COALESCE(mc.sort_order, 1000000) ASC, ch.name ASC, cr.id ASC`
    )
    .all(id) as Record<string, unknown>[]

  const charMap = new Map<number, MediaCharacterEntry>()
  for (const r of charRows) {
    const chId = r.ch_id as number
    let entry = charMap.get(chId)
    if (!entry) {
      entry = {
        character: mapCharacter({
          id: r.ch_id,
          name: r.ch_name,
          name_native: r.ch_name_native,
          gender: r.ch_gender,
          image_path: r.ch_image_path,
          description: r.ch_description
        }),
        voices: []
      }
      charMap.set(chId, entry)
    }
    if (r.credit_id != null) {
      entry.voices.push({
        creditId: r.credit_id as number,
        language: (r.credit_language as string) ?? null,
        person: mapPerson({
          id: r.p_id,
          name: r.p_name,
          name_native: r.p_name_native,
          photo_path: r.p_photo_path,
          bio: r.p_bio,
          birthday: r.p_birthday,
          external_source: r.p_external_source,
          external_id: r.p_external_id
        })
      })
    }
  }
  const characters = [...charMap.values()]

  // Theme songs (anime OP/ED), each with its performing artist(s), in source order.
  const themeRows = db
    .prepare(
      `SELECT ts.id AS ts_id, ts.slug, ts.type, ts.sequence, ts.title,
              ts.audio_url, ts.audio_path, ts.sort_order, ts.favorite,
              p.id AS p_id, p.name AS p_name, p.name_native AS p_name_native,
              p.photo_path AS p_photo_path, p.bio AS p_bio, p.birthday AS p_birthday,
              p.external_source AS p_external_source, p.external_id AS p_external_id,
              ta.sort_order AS ta_order
       FROM theme_song ts
       LEFT JOIN theme_artist ta ON ta.theme_song_id = ts.id
       LEFT JOIN person p ON p.id = ta.person_id
       WHERE ts.media_id = ?
       ORDER BY COALESCE(ts.sort_order, 1000) ASC, ts.id ASC, COALESCE(ta.sort_order, 0) ASC`
    )
    .all(id) as Record<string, unknown>[]

  const themeMap = new Map<number, ThemeSong>()
  for (const r of themeRows) {
    const tid = r.ts_id as number
    let t = themeMap.get(tid)
    if (!t) {
      t = {
        id: tid,
        slug: (r.slug as string) ?? null,
        type: (r.type as string) ?? null,
        sequence: (r.sequence as number) ?? null,
        title: (r.title as string) ?? null,
        audioUrl: (r.audio_url as string) ?? null,
        audioPath: (r.audio_path as string) ?? null,
        favorite: !!r.favorite,
        artists: []
      }
      themeMap.set(tid, t)
    }
    if (r.p_id != null) {
      t.artists.push(
        mapPerson({
          id: r.p_id,
          name: r.p_name,
          name_native: r.p_name_native,
          photo_path: r.p_photo_path,
          bio: r.p_bio,
          birthday: r.p_birthday,
          external_source: r.p_external_source,
          external_id: r.p_external_id
        })
      )
    }
  }
  const themes = [...themeMap.values()]

  // Related titles (seasons + manga/novel source). Each stored relation is
  // resolved to a local media_item by the related work's AniList id; a LEFT JOIN
  // means un-imported relations still come back (media null) so the UI can show
  // them greyed. m2.* is the local row when present — mapMedia ignores the extra
  // mr.* columns; related_type/related_title differ in name so there's no clash.
  const relations: MediaRelation[] = (
    db
      .prepare(
        `SELECT mr.relation_type, mr.related_type, mr.related_title, m2.*
         FROM media_relation mr
         LEFT JOIN media_item m2 ON m2.id = COALESCE(
           -- related_type keeps one source's id spaces apart: TMDB movies and
           -- TV shows share numbers, so a book's adaptation edge to movie 278
           -- must never resolve to TV show 278.
           (SELECT x.id FROM media_item x
             WHERE x.external_source = mr.related_source AND x.external_id = mr.related_external_id
               AND (mr.related_type IS NULL OR x.media_type = mr.related_type)
             LIMIT 1),
           -- A game keyed by Steam or RAWG reaches its catalog work this way.
           (SELECT l.media_id FROM media_external_link l
             WHERE l.source = mr.related_source AND l.external_id = mr.related_external_id LIMIT 1))
         WHERE mr.media_id = ?
         ORDER BY COALESCE(mr.sort_order, 1000000) ASC`
      )
      .all(id) as Record<string, unknown>[]
  ).map((r) => {
    const local = r.id != null ? mapMedia(r) : null
    return {
      relationType: r.relation_type as string,
      media: local,
      title: (local?.title as string) ?? (r.related_title as string) ?? 'Untitled',
      mediaType: (local?.mediaType ?? (r.related_type as MediaType) ?? null) as MediaType | null
    }
  })

  // The other direction of a book's adaptation edges: a movie, show or anime
  // lists the library books it is based on as SOURCE. Read here rather than
  // written onto the adaptation's row, because TMDB and AniList re-imports own
  // (and replace) every relation stored on their titles.
  if (base.externalSource && base.externalId) {
    const sources = db
      .prepare(
        `SELECT b.* FROM media_relation mr JOIN media_item b ON b.id = mr.media_id
         WHERE mr.relation_type = 'ADAPTATION' AND mr.related_source = ? AND mr.related_external_id = ?
           AND mr.related_type = ? AND b.media_type = 'book'
         ORDER BY b.release_date, b.id`
      )
      .all(base.externalSource, String(base.externalId), base.mediaType) as Record<string, unknown>[]
    for (const b of sources) {
      if (relations.some((r) => r.media?.id === b.id)) continue
      const local = mapMedia(b)
      relations.push({ relationType: 'SOURCE', media: local, title: local.title, mediaType: 'book' })
    }
  }

  return {
    ...base,
    backgroundPath,
    tags,
    companies,
    cast,
    characters,
    themes,
    relations
  }
}

// Keeps the links that stay, so their imported weight and group survive an edit.
function setTags(mediaId: number, tagIds: number[]): void {
  const db = getSqlite()
  db.prepare(
    'DELETE FROM media_tag WHERE media_id = ? AND tag_id NOT IN (SELECT value FROM json_each(?))'
  ).run(mediaId, JSON.stringify(tagIds))
  const ins = db.prepare(
    'INSERT OR IGNORE INTO media_tag (media_id, tag_id) VALUES (?, ?)'
  )
  for (const t of tagIds) ins.run(mediaId, t)
}

export function create(input: MediaItemInput): number {
  const db = getSqlite()
  const cols: string[] = []
  const placeholders: string[] = []
  const values: unknown[] = []
  for (const [key, col] of Object.entries(COL)) {
    if (key in input) {
      cols.push(col)
      placeholders.push('?')
      values.push(normalize(key, (input as unknown as Record<string, unknown>)[key]))
    }
  }
  const tx = db.transaction(() => {
    const info = db
      .prepare(`INSERT INTO media_item (${cols.join(',')}) VALUES (${placeholders.join(',')})`)
      .run(...values)
    const id = Number(info.lastInsertRowid)
    if (input.tagIds) setTags(id, input.tagIds)
    return id
  })
  return tx()
}

export function update(id: number, input: Partial<MediaItemInput>): void {
  const db = getSqlite()
  const sets: string[] = []
  const values: unknown[] = []
  for (const [key, col] of Object.entries(COL)) {
    if (key in input) {
      sets.push(`${col} = ?`)
      values.push(normalize(key, (input as unknown as Record<string, unknown>)[key]))
    }
  }
  const tx = db.transaction(() => {
    if (sets.length) {
      sets.push(`updated_at = datetime('now')`)
      db.prepare(`UPDATE media_item SET ${sets.join(', ')} WHERE id = ?`).run(...values, id)
    }
    if (input.tagIds) setTags(id, input.tagIds)
  })
  tx()
}

export function remove(id: number): void {
  listRepo.removeEntityFromLists('media', id)
  tierListRepo.removeEntityFromTierLists('media', id)
  getSqlite().prepare('DELETE FROM media_item WHERE id = ?').run(id)
}

// Japanese-roadmap immersion milestones (TheMoeWay targets). "Completed" is the
// POSITIONAL second status per type — parseStatuses is the checklist's proven
// path for resolving user-renamed statuses in main. Novels = manga-type items
// backed by an EPUB chapter (light novels read in the book reader); AniList
// light novels without a local EPUB honestly count as manga.
export function jpMilestones(): JpMilestones {
  const db = getSqlite()
  const completedOf = (type: MediaType): string =>
    parseStatuses(settingsRepo.get(`${type}.statuses`), type)[1] ?? 'completed'

  const animeCompleted = (
    db
      .prepare(`SELECT COUNT(*) AS n FROM media_item WHERE media_type = 'anime' AND status = ?`)
      .get(completedOf('anime')) as { n: number }
  ).n

  const mangaDone = completedOf('manga')
  const novelsCompleted = (
    db
      .prepare(
        `SELECT COUNT(*) AS n FROM media_item m
         WHERE m.media_type = 'manga' AND m.status = ?
           AND EXISTS (SELECT 1 FROM manga_chapter c
                       WHERE c.media_id = m.id AND lower(c.dir_path) LIKE '%.epub')`
      )
      .get(mangaDone) as { n: number }
  ).n
  const mangaCompleted =
    (
      db
        .prepare(`SELECT COUNT(*) AS n FROM media_item WHERE media_type = 'manga' AND status = ?`)
        .get(mangaDone) as { n: number }
    ).n - novelsCompleted

  return { animeCompleted, mangaCompleted, novelsCompleted }
}

// "Pick up where you left off" — the four resume positions the app already
// stores, in one list. This is NOT the Continue strip: Continue is "in progress
// by status", this is "you were literally on page 143", so it links straight
// into the reader/player instead of the detail page.
//
// A chapter/file counts as in-flight when it has a saved position and has NOT
// been finished. dir_path rides along so the renderer can pick the image reader
// or the book reader through readerPath() — the one place that decision lives.
export function resumePoints(limit = 8): ResumePoint[] {
  const db = getSqlite()
  const rows = db
    .prepare(
      `SELECT * FROM (
         SELECT 'chapter' AS kind, c.id AS ref_id, c.media_id, c.dir_path, c.title AS part_title,
                c.last_read_page AS position, c.page_count AS total, c.updated_at AS at
         FROM manga_chapter c
         WHERE c.last_read_page IS NOT NULL AND c.last_read_page > 0 AND c.read_at IS NULL
         UNION ALL
         SELECT 'video', f.id, f.media_id, f.file_path, f.title,
                CAST(f.resume_seconds AS INTEGER), CAST(f.duration AS INTEGER), f.updated_at
         FROM video_file f
         WHERE f.resume_seconds IS NOT NULL AND f.resume_seconds > 0 AND f.watched_at IS NULL
       )
       ORDER BY at DESC LIMIT ?`
    )
    .all(limit) as {
    kind: 'chapter' | 'video'
    ref_id: number
    media_id: number
    dir_path: string
    part_title: string
    position: number
    total: number | null
    at: string
  }[]
  if (rows.length === 0) return []
  // One extra query rather than a join per row; the media rows are the same
  // shape every card in the app renders.
  const byId = new Map<number, MediaItem>()
  const ids = [...new Set(rows.map((r) => r.media_id))]
  for (const row of db
    .prepare(`SELECT * FROM media_item WHERE id IN (${ids.map(() => '?').join(',')})`)
    .all(...ids) as Record<string, unknown>[]) {
    const item = mapMedia(row)
    byId.set(item.id, item)
  }
  return rows.flatMap((r) => {
    const media = byId.get(r.media_id)
    if (!media) return []
    return [
      {
        kind: r.kind,
        refId: r.ref_id,
        media,
        dirPath: r.dir_path,
        partTitle: r.part_title,
        position: r.position,
        total: r.total,
        updatedAt: r.at
      }
    ]
  })
}

// One "what did I actually do" grid over every dated log the app keeps. Five
// separate histories existed and /stats rendered a calendar for none of them.
//
// Every query is bounded to the rendered window: the grid draws 52 weeks either
// way, so an unbounded GROUP BY would read all of history and grow forever
// while the output did not (the same bound checklistRepo's perDay set uses).
// Compared against the RAW column, never date(col,'localtime'): wrapping the
// column in a function makes idx_jp_review_log_time, idx_en_review_log_time,
// idx_music_play_log_played and idx_game_session_started unusable, so all six
// queries degraded to full scans of the largest tables in the database. The
// bound is generous (UTC vs local, plus the grid's first column can reach 369
// days back) — bucketing still happens in local time in the SELECT.
const ACTIVITY_WINDOW = `>= datetime('now', '-371 days')`

const ACTIVITY_SOURCES: {
  key: ActivitySourceKey
  label: string
  sql: string
  hasMinutes: boolean
}[] = [
  {
    key: 'jpReviews',
    label: 'Japanese reviews',
    sql: activitySql('jp_review_log', 'reviewed_at'),
    hasMinutes: false
  },
  {
    key: 'enReviews',
    label: 'English reviews',
    sql: activitySql('en_review_log', 'reviewed_at'),
    hasMinutes: false
  },
  {
    key: 'progress',
    label: 'Progress logged',
    sql: activitySql('checklist_log', 'created_at'),
    hasMinutes: false
  },
  // Both duration columns are seconds; a NULL track duration adds nothing.
  {
    key: 'music',
    label: 'Tracks played',
    sql: activitySql('music_play_log', 'played_at', 'duration'),
    hasMinutes: true
  },
  {
    key: 'quiz',
    label: 'Quiz rounds',
    sql: activitySql('quiz_session', 'played_at'),
    hasMinutes: false
  },
  {
    key: 'games',
    label: 'Play sessions',
    sql: activitySql('game_session', 'started_at', 'duration'),
    hasMinutes: true
  }
]

function activitySql(table: string, column: string, secondsColumn?: string): string {
  const minutes = secondsColumn ? `, ROUND(COALESCE(SUM(${secondsColumn}), 0) / 60.0) AS minutes` : ''
  return `SELECT date(${column}, 'localtime') AS day, COUNT(*) AS n${minutes} FROM ${table}
          WHERE ${column} ${ACTIVITY_WINDOW} GROUP BY day`
}

export function activityHeatmap(): ActivityHeatmap {
  const db = getSqlite()
  const totals = new Map<string, number>()
  const sources = ACTIVITY_SOURCES.map((src) => {
    const days = db.prepare(src.sql).all() as { day: string; n: number; minutes?: number }[]
    const mapped = days.map((d) =>
      src.hasMinutes ? { day: d.day, count: d.n, minutes: d.minutes ?? 0 } : { day: d.day, count: d.n }
    )
    for (const d of mapped) totals.set(d.day, (totals.get(d.day) ?? 0) + d.count)
    return { key: src.key, label: src.label, hasMinutes: src.hasMinutes, days: mapped }
  })
  return {
    combined: [...totals.entries()]
      .map(([day, count]) => ({ day, count }))
      .sort((a, b) => a.day.localeCompare(b.day)),
    sources
  }
}
