import { getSqlite } from './db/connection'
import { downloadImages, downloadAudio } from './files'
import { currentActivitySignal } from './activityContext'
import { fetchWithRetry, MAX_API_RESPONSE_BYTES } from './http'
import { updateActivity } from './progress'
import { gql } from './anilist'
import { logWarn } from './logBus'
import { createThrottle } from './requestThrottle'
import { deleteSavedVideoFiles } from './themeVideoFiles'
import type { ThemeImportSummary } from '@shared/types'

// AnimeThemes.moe — opening/ending songs (+ audio) for anime, keyed off the same
// AniList ids the library already imports. Public GraphQL API (their JSON:API was
// deprecated 2026-07 and went dark 2026-11); it 403s without a User-Agent and
// allows 90 requests a minute. Artists are stored as person rows so they reuse
// the people pages.
const AT_URL = 'https://rs.animethemes.moe/graphql'
const AT_UA = 'NaviHUB/0.1 (personal media tracker)'
const AT_SOURCE = 'animethemes'
export const animeThemesThrottle = createThrottle(700)

// One request answers the whole lookup, for one anime or a batch of them. The
// server caps query complexity (200) and depth (15); this one passes for the
// largest catalogues (79 themes) and for 20 anime at once.
const AT_QUERY = `query ($site: ResourceSite!, $id: [Int!]) {
  filterAnimeByExternalSite(site: $site, id: $id) {
    id
    resourcesV2 { site externalId }
    themes {
      id slug type sequence
      song {
        title { romaji native }
        staff { role artist { id name { main } imagesV2 { facet link } } }
      }
      entries {
        version episodes spoiler nsfw
        videos {
          nodes {
            id link resolution nc subbed lyrics uncen overlap source size
            audio { link }
          }
        }
      }
    }
  }
}`
const AT_BATCH_SIZE = 20

/* eslint-disable @typescript-eslint/no-explicit-any */
// The server answered, and the answer is unusable: a GraphQL error or an
// unexpected shape. Unlike an unreachable host, a smaller question may work.
class AnimeThemesAnswerError extends Error {}

// The raw AnimeThemes entries each of one external site's ids maps to. Usually
// one, but a special or a recap edition can share the series' id; an id with no
// mapping is absent. GraphQL reports errors with HTTP 200, and importThemes
// deletes whatever is missing from the list returned here, so anything but a
// well-formed answer throws. fetchWithRetry supplies the 5xx/network retries,
// capped 429 waits, and a request timeout.
async function lookupAnime(
  site: 'ANILIST' | 'MAL',
  externalIds: number[]
): Promise<Map<number, any[]>> {
  await animeThemesThrottle.take(currentActivitySignal())
  const res = await fetchWithRetry(AT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': AT_UA
    },
    body: JSON.stringify({ query: AT_QUERY, variables: { site, id: externalIds } }),
    maxResponseBytes: MAX_API_RESPONSE_BYTES
  })
  if (!res.ok) {
    const message = `AnimeThemes request failed (${res.status})`
    // A refusal of the query itself (too large, invalid) may pass when asked
    // smaller. A block (401/403), an outage or exhausted rate-limit waits will
    // not, and asking 20 times over would only multiply the traffic.
    if (res.status === 400 || res.status === 413 || res.status === 422) {
      throw new AnimeThemesAnswerError(message)
    }
    throw new Error(message)
  }
  const json = await res.json()
  if (json?.errors?.length) {
    throw new AnimeThemesAnswerError(
      `AnimeThemes request failed: ${json.errors[0]?.message ?? 'unknown error'}`
    )
  }
  const anime = json?.data?.filterAnimeByExternalSite
  // A theme without an id or a type would be dropped on the way in, and the
  // clean replace would then delete the song it stands for.
  const wellFormed = (t: any): boolean =>
    typeof t?.id === 'number' && typeof t.type === 'string' && typeof t.slug === 'string'
  if (
    !Array.isArray(anime) ||
    !anime.every(
      (a) =>
        typeof a?.id === 'number' &&
        Array.isArray(a.themes) &&
        a.themes.every(wellFormed) &&
        Array.isArray(a.resourcesV2)
    )
  ) {
    throw new AnimeThemesAnswerError('AnimeThemes returned an unexpected response')
  }
  const byId = new Map<number, any[]>()
  for (const a of anime) {
    // A single lookup needs no attribution: whatever came back was asked for.
    const ids =
      externalIds.length === 1
        ? externalIds
        : externalIds.filter((id) =>
            a.resourcesV2.some((r: any) => r?.site === site && Number(r.externalId) === id)
          )
    for (const id of ids) byId.set(id, [...(byId.get(id) ?? []), a])
  }
  return byId
}

export interface NormalizedArtist {
  externalId: string
  name: string
  imageUrl: string | null
}
export interface NormalizedTheme {
  externalId: string
  // The AnimeThemes anime (edition) it belongs to. One AniList id can match a
  // series and its specials; selectThemes picks between them. Not stored.
  edition: number
  slug: string | null
  type: string | null
  sequence: number | null
  title: string | null
  audioUrl: string | null
  artists: NormalizedArtist[]
  videos: NormalizedVideo[]
}
export interface NormalizedVideo {
  externalId: string
  url: string
  version: number | null
  episodes: string | null
  spoiler: boolean
  nsfw: boolean
  resolution: number | null
  creditless: boolean
  subbed: boolean
  lyrics: boolean
  uncensored: boolean
  overlap: string | null
  source: string | null
  size: number | null
  audioUrl: string | null // the song's audio cut from this video
}

export interface ThemeImportOptions {
  withAudio?: boolean
  // Bulk repair keeps healthy local files and downloads only new/missing ones.
  onlyMissingAudio?: boolean
  // A caller that already compared the upstream set can pass it through so
  // refresh never performs the AnimeThemes request twice.
  themes?: NormalizedTheme[]
}

// Readable audio filename base, e.g. "Berserk OP1 - Tell Me Why". Leads with the
// anime so songs group by show in a file browser; song title is appended when
// known. (downloadAudio sanitizes illegal characters.)
export function themeFileBase(
  anime: string,
  slug: string | null,
  title: string | null
): string {
  const head = [anime, slug].filter(Boolean).join(' ')
  return title ? `${head} - ${title}` : head
}

// AniList exposes each anime's MyAnimeList id as `idMal`; used as a fallback
// key when AnimeThemes has an anime mapped by MAL but not by AniList. An id is
// absent on any miss, an unreachable AniList included: the saved songs of a title
// found through this fallback are kept when the lookup comes back empty.
async function fetchMalIds(anilistIds: number[]): Promise<Map<number, number>> {
  const out = new Map<number, number>()
  if (!anilistIds.length) return out
  try {
    const data = await gql(
      'query ($ids: [Int]) { Page(perPage: 50) { media(id_in: $ids, type: ANIME) { id idMal } } }',
      { ids: anilistIds }
    )
    for (const m of data?.Page?.media ?? []) {
      if (typeof m?.idMal === 'number' && m.idMal > 0) out.set(Number(m.id), m.idMal)
    }
  } catch (err) {
    if (currentActivitySignal()?.aborted) throw err
    logWarn('app', `AniList could not be asked for ${anilistIds.length} MyAnimeList id(s): ${String(err)}`)
  }
  return out
}

// Pick an artist's display image (prefer the larger cover).
function artistImage(artist: any): string | null {
  const imgs = artist?.imagesV2 ?? []
  const large = imgs.find((i: any) => /large/i.test(i.facet ?? ''))
  return (large ?? imgs[0])?.link ?? null
}

// A theme's entries, non-spoiler ones first.
function orderedEntries(theme: any): any[] {
  const entries: any[] = theme.entries ?? []
  return [...entries.filter((e) => !e.spoiler), ...entries.filter((e) => e.spoiler)]
}

// The song itself is the same in every entry; a non-spoiler one is preferred,
// and a video without an audio track is passed over.
function themeAudioUrl(theme: any): string | null {
  for (const entry of orderedEntries(theme)) {
    for (const video of entry.videos?.nodes ?? []) {
      if (video?.audio?.link) return video.audio.link
    }
  }
  return null
}

// Only AnimeThemes' own hosts are ever streamed or downloaded.
export function isThemeVideoUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && /(^|\.)animethemes\.moe$/.test(url.hostname)
  } catch {
    return false
  }
}

// Every video of a theme, non-spoiler entries first. A file shared by several
// entries is one row holding the episodes of all of them.
function themeVideos(theme: any): NormalizedVideo[] {
  const byId = new Map<string, NormalizedVideo>()
  for (const e of orderedEntries(theme)) {
    for (const v of e.videos?.nodes ?? []) {
      if (!isThemeVideoUrl(v?.link)) continue
      const externalId = String(v.id)
      const known = byId.get(externalId)
      if (known) {
        if (e.episodes && !known.episodes?.split(' / ').includes(e.episodes)) {
          known.episodes = known.episodes ? `${known.episodes} / ${e.episodes}` : e.episodes
        }
        continue
      }
      byId.set(externalId, {
        externalId,
        url: v.link,
        version: typeof e.version === 'number' ? e.version : null,
        episodes: e.episodes || null,
        spoiler: !!e.spoiler,
        nsfw: !!e.nsfw,
        resolution: typeof v.resolution === 'number' ? v.resolution : null,
        creditless: !!v.nc,
        subbed: !!v.subbed,
        lyrics: !!v.lyrics,
        uncensored: !!v.uncen,
        overlap: v.overlap && v.overlap !== 'NONE' ? String(v.overlap) : null,
        source: v.source ?? null,
        size: typeof v.size === 'number' ? v.size : null,
        audioUrl: typeof v.audio?.link === 'string' ? v.audio.link : null
      })
    }
  }
  return [...byId.values()]
}

// Performers only: staff carries a role, and the API may add others (composer,
// arranger) that do not belong in theme_artist.
function themeArtists(theme: any): NormalizedArtist[] {
  const byId = new Map<string, NormalizedArtist>()
  for (const s of theme.song?.staff ?? []) {
    if (!/^perform/i.test(s.role ?? '') || !s.artist) continue
    const externalId = String(s.artist.id)
    if (byId.has(externalId)) continue
    byId.set(externalId, {
      externalId,
      name: s.artist.name?.main ?? 'Unknown',
      imageUrl: artistImage(s.artist)
    })
  }
  return [...byId.values()]
}

// Every theme of every matched AnimeThemes entry, the entry with the most
// openings and endings first (then the older id), so the series leads its
// specials whatever order the server sends. selectThemes decides which to keep.
export function normalizeThemes(anime: any[]): NormalizedTheme[] {
  const songs = (a: any): number =>
    a.themes.filter((t: any) => t.type === 'OP' || t.type === 'ED').length
  return [...anime]
    .sort((a, b) => songs(b) - songs(a) || Number(a.id) - Number(b.id))
    .flatMap((a) => a.themes.map((t: any) => ({ t, edition: Number(a.id) })))
    .map(({ t, edition }) => ({
      externalId: String(t.id),
      edition,
      slug: t.slug ?? null,
      type: t.type ?? null,
      sequence: typeof t.sequence === 'number' ? t.sequence : null,
      title: t.song?.title?.romaji ?? t.song?.title?.native ?? null,
      audioUrl: themeAudioUrl(t),
      artists: themeArtists(t),
      videos: themeVideos(t)
    }))
}

// Which fetched themes a title keeps. Pure, so the headless importer can share it.
// - A theme another title in the library already holds stays with that title:
//   AnimeThemes ids are unique across the library.
// - Insert songs (IN) are left out, since the Songs page and quizzes know only OP
//   and ED, unless the title already has one: its heart and links stay.
// - Two editions repeating a song under the same slug and title would share one
//   audio file name, so one edition's copy is kept: the one already saved, else
//   the leading edition's.
export function selectThemes(
  themes: readonly NormalizedTheme[],
  saved: ReadonlySet<string>,
  heldElsewhere: ReadonlySet<string>
): NormalizedTheme[] {
  const candidates = themes.filter(
    (t) =>
      !heldElsewhere.has(t.externalId) &&
      (t.type === 'OP' || t.type === 'ED' || saved.has(t.externalId))
  )
  const key = (t: NormalizedTheme): string => JSON.stringify([t.slug, t.title])
  const winner = new Map<string, number>()
  for (const t of candidates) {
    if (saved.has(t.externalId) && !winner.has(key(t))) winner.set(key(t), t.edition)
  }
  for (const t of candidates) if (!winner.has(key(t))) winner.set(key(t), t.edition)
  return candidates.filter((t) => winner.get(key(t)) === t.edition)
}

// selectThemes for one title of the library.
export function chooseThemes(
  db: any,
  mediaId: number,
  themes: readonly NormalizedTheme[]
): NormalizedTheme[] {
  const saved = new Set(
    (
      db
        .prepare('SELECT external_id FROM theme_song WHERE media_id=? AND external_id IS NOT NULL')
        .all(mediaId) as { external_id: string }[]
    ).map((r) => r.external_id)
  )
  const ids = themes.map((t) => t.externalId)
  const heldElsewhere = new Set(
    ids.length
      ? (
          db
            .prepare(
              `SELECT external_id FROM theme_song
               WHERE external_source=? AND media_id<>? AND external_id IN (${ids.map(() => '?').join(',')})`
            )
            .all(AT_SOURCE, mediaId, ...ids) as { external_id: string }[]
        ).map((r) => r.external_id)
      : []
  )
  return selectThemes(themes, saved, heldElsewhere)
}

// Resolve AniList anime ids to their themes. Falls back to an anime's MyAnimeList
// id when AnimeThemes has no AniList mapping (some entries carry only the MAL
// link). An id catalogued under neither is absent.
async function lookupByAniList(anilistIds: number[]): Promise<Map<number, NormalizedTheme[]>> {
  const found = await lookupAnime('ANILIST', anilistIds)
  const malIds = await fetchMalIds(anilistIds.filter((id) => !found.has(id)))
  if (malIds.size) {
    const byMal = await lookupAnime('MAL', [...new Set(malIds.values())])
    for (const [anilistId, malId] of malIds) {
      const anime = byMal.get(malId)
      if (anime) found.set(anilistId, anime)
    }
  }
  return new Map([...found].map(([id, anime]) => [id, normalizeThemes(anime)] as const))
}

// One anime's themes, or null when it is not catalogued.
export async function fetchAnimeThemes(anilistId: number): Promise<NormalizedTheme[] | null> {
  return (await lookupByAniList([anilistId])).get(anilistId) ?? null
}

export type ThemeLookup = (anilistId: number) => Promise<NormalizedTheme[] | null>

// The same lookup for a run over many anime, asked in the order given: the first
// id of a group fetches the whole group in one request. A group the server
// refuses or garbles falls back to one request per anime, so one bad answer
// costs the titles it is about; a host that does not answer fails the title and
// the next one asks for the group again.
export function batchedThemeLookup(anilistIds: number[]): ThemeLookup {
  const ids = [...new Set(anilistIds)]
  const order = new Map(ids.map((id, i) => [id, i] as const))
  let group: Map<number, NormalizedTheme[]> | null = null
  let groupIndex = -1
  return async (anilistId) => {
    const at = order.get(anilistId)
    if (at === undefined) return fetchAnimeThemes(anilistId)
    const index = Math.floor(at / AT_BATCH_SIZE)
    if (index !== groupIndex) {
      try {
        group = await lookupByAniList(
          ids.slice(index * AT_BATCH_SIZE, (index + 1) * AT_BATCH_SIZE)
        )
      } catch (err) {
        if (!(err instanceof AnimeThemesAnswerError)) throw err
        group = null
        logWarn('app', `AnimeThemes batch lookup failed, asking one by one: ${err.message}`)
      }
      groupIndex = index
    }
    return group ? (group.get(anilistId) ?? null) : fetchAnimeThemes(anilistId)
  }
}

// An anime AnimeThemes does not list, or lists with no songs, has nothing to
// mirror. With songs already saved, the lookup (or the AniList fallback) is more
// likely wrong than the songs, so they are kept.
function hasSavedThemes(db: any, mediaId: number): boolean {
  return !!db.prepare('SELECT 1 FROM theme_song WHERE media_id=? LIMIT 1').get(mediaId)
}

// Mirrors a title's video rows from the fetched payload: no network. A row with a
// saved file is never removed, so a video that leaves AnimeThemes stays playable
// for as long as its song is listed.
// Returns whether anything changed. Call inside a transaction.
export function syncThemeVideos(db: any, mediaId: number, themes: NormalizedTheme[]): boolean {
  let changes = 0
  const upsert = db.prepare(
    `INSERT INTO theme_video
       (media_id, theme_external_id, external_id, url, version, episodes, spoiler, nsfw,
        resolution, creditless, subbed, lyrics, uncensored, overlap, source, size, audio_url, sort_order)
     VALUES (@mediaId, @theme, @externalId, @url, @version, @episodes, @spoiler, @nsfw,
        @resolution, @creditless, @subbed, @lyrics, @uncensored, @overlap, @source, @size, @audioUrl, @sort)
     ON CONFLICT(media_id, theme_external_id, external_id) DO UPDATE SET
       url=excluded.url, version=excluded.version, episodes=excluded.episodes,
       spoiler=excluded.spoiler, nsfw=excluded.nsfw, resolution=excluded.resolution,
       creditless=excluded.creditless, subbed=excluded.subbed, lyrics=excluded.lyrics,
       uncensored=excluded.uncensored, overlap=excluded.overlap, source=excluded.source,
       size=excluded.size, audio_url=excluded.audio_url, sort_order=excluded.sort_order
     WHERE (url, version, episodes, spoiler, nsfw, resolution, creditless, subbed, lyrics,
            uncensored, overlap, source, size, audio_url, sort_order)
       IS NOT (excluded.url, excluded.version, excluded.episodes, excluded.spoiler, excluded.nsfw,
            excluded.resolution, excluded.creditless, excluded.subbed, excluded.lyrics,
            excluded.uncensored, excluded.overlap, excluded.source, excluded.size,
            excluded.audio_url, excluded.sort_order)`
  )
  const keep = new Set<string>()
  for (const theme of themes) {
    theme.videos.forEach((v, sort) => {
      keep.add(`${theme.externalId}:${v.externalId}`)
      changes += upsert.run({
        ...v,
        mediaId,
        theme: theme.externalId,
        sort,
        spoiler: Number(v.spoiler),
        nsfw: Number(v.nsfw),
        creditless: Number(v.creditless),
        subbed: Number(v.subbed),
        lyrics: Number(v.lyrics),
        uncensored: Number(v.uncensored)
      }).changes
    })
  }
  const stale = (
    db
      .prepare(
        `SELECT id, theme_external_id, external_id FROM theme_video
         WHERE media_id=? AND file_path IS NULL`
      )
      .all(mediaId) as { id: number; theme_external_id: string; external_id: string }[]
  ).filter((row) => !keep.has(`${row.theme_external_id}:${row.external_id}`))
  const remove = db.prepare('DELETE FROM theme_video WHERE id=?')
  for (const row of stale) changes += remove.run(row.id).changes
  return changes > 0
}

// Upsert an artist as a person row (dedup by AnimeThemes id), refreshing the
// photo if missing. Synchronous — the photo is pre-downloaded so this can run
// inside the import transaction.
function upsertArtist(db: any, artist: NormalizedArtist, photo: string | null): number {
  const ext = artist.externalId
  const row = db
    .prepare('SELECT id, photo_path FROM person WHERE external_source=? AND external_id=?')
    .get(AT_SOURCE, ext) as { id: number; photo_path: string | null } | undefined
  if (row) {
    if (!row.photo_path && photo) {
      db.prepare('UPDATE person SET photo_path=? WHERE id=?').run(photo, row.id)
    }
    return row.id
  }
  const info = db
    .prepare(
      'INSERT INTO person (name, photo_path, external_source, external_id) VALUES (?, ?, ?, ?)'
    )
    .run(artist.name, photo, AT_SOURCE, ext)
  return Number(info.lastInsertRowid)
}

// Imports (or refreshes) the OP/ED songs for one anime. Replaces any previously
// imported themes for this media so re-import stays authoritative. `withAudio`
// downloads .ogg files locally (otherwise only streaming URLs are stored), and
// `onlyMissingAudio` retains healthy files during bulk repair.
export async function importThemes(
  mediaId: number,
  opts: ThemeImportOptions = {}
): Promise<ThemeImportSummary> {
  const withAudio = opts.withAudio !== false
  const db = getSqlite()

  const media = db
    .prepare('SELECT external_source, external_id, media_type, title FROM media_item WHERE id=?')
    .get(mediaId) as
    | {
        external_source: string | null
        external_id: string | null
        media_type: string
        title: string
      }
    | undefined
  if (!media) throw new Error('Media not found')
  if (media.media_type !== 'anime')
    throw new Error('Theme songs are only available for anime')
  if (media.external_source !== 'anilist' || !media.external_id)
    throw new Error('This anime has no AniList id to match against AnimeThemes')

  let themes = opts.themes
  if (!themes) {
    const fetched = await fetchAnimeThemes(Number(media.external_id))
    themes = fetched ? chooseThemes(db, mediaId, fetched) : []
    if (!themes.length && hasSavedThemes(db, mediaId)) {
      throw new Error(
        fetched
          ? 'AnimeThemes lists no songs for this anime; its saved songs were kept'
          : 'AnimeThemes found no match for this anime; its saved songs were kept'
      )
    }
  }

  // Phase 1 — all network work: required audio files and artist images are on
  // disk before a single row changes, so the clean replace below can run in one
  // synchronous transaction (same two-phase shape as the other importers).
  updateActivity({ phase: 'audio', done: 0, total: themes.length })
  const audioPaths = new Map<string, string | null>()
  const existingAudio = new Map(
    (
      db
        .prepare('SELECT external_id, audio_path FROM theme_song WHERE media_id=?')
        .all(mediaId) as { external_id: string | null; audio_path: string | null }[]
    )
      .filter((row): row is { external_id: string; audio_path: string | null } => !!row.external_id)
      .map((row) => [row.external_id, row.audio_path] as const)
  )
  let audioDone = 0
  let audioDownloaded = 0
  for (const t of themes) {
    const saved = existingAudio.get(t.externalId) ?? null
    const fresh =
      withAudio && t.audioUrl && !(opts.onlyMissingAudio && saved)
        ? await downloadAudio(t.audioUrl, themeFileBase(media.title, t.slug, t.title))
        : null
    if (fresh) audioDownloaded++
    // A failed or skipped download never drops a file the song already has.
    audioPaths.set(t.externalId, fresh ?? saved)
    updateActivity({ phase: 'audio', done: ++audioDone, total: themes.length })
  }
  const artistImages = await downloadImages(
    themes.flatMap((t) => (t.artists ?? []).map((a) => a.imageUrl))
  )

  // Phase 2 — one transaction: clean replace. Drop prior themes (cascades
  // theme_artist) and artist credits, reinsert from the fresh fetch. A crash
  // can no longer leave the anime with its themes deleted but not replaced.
  updateActivity({ phase: 'writing' })
  let orphanedVideos: string[] = []
  const summary = db.transaction((): ThemeImportSummary => {
    // `favorite` is the one personal column on theme_song, and this is a clean
    // replace — carry the hearts across by AnimeThemes id (the rows' dedup key)
    // so a refresh can't silently empty the Songs page's favorites.
    const favorited = new Set(
      (
        db
          .prepare('SELECT external_id FROM theme_song WHERE media_id=? AND favorite=1')
          .all(mediaId) as { external_id: string | null }[]
      )
        .map((r) => r.external_id)
        .filter((id): id is string => !!id)
    )
    syncThemeVideos(db, mediaId, themes)
    db.prepare('DELETE FROM theme_song WHERE media_id=?').run(mediaId)
    db.prepare("DELETE FROM credit WHERE media_id=? AND role='artist'").run(mediaId)

    let songs = 0
    const artistIds = new Set<number>()
    let order = 0

    for (const t of themes) {
      const audioPath = audioPaths.get(t.externalId) ?? null
      const info = db
        .prepare(
          `INSERT INTO theme_song
           (media_id, slug, type, sequence, title, audio_url, audio_path, sort_order, favorite, external_source, external_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          mediaId,
          t.slug,
          t.type,
          t.sequence,
          t.title,
          t.audioUrl,
          audioPath,
          order++,
          favorited.has(t.externalId) ? 1 : 0,
          AT_SOURCE,
          t.externalId
        )
      const themeSongId = Number(info.lastInsertRowid)
      songs++

      let aOrder = 0
      for (const a of t.artists) {
        const photo = a.imageUrl ? (artistImages.get(a.imageUrl) ?? null) : null
        const personId = upsertArtist(db, a, photo)
        artistIds.add(personId)
        db.prepare(
          'INSERT OR IGNORE INTO theme_artist (theme_song_id, person_id, sort_order) VALUES (?, ?, ?)'
        ).run(themeSongId, personId, aOrder++)
        // Person -> media credit so artists show up in the Artists browse page and
        // their own detail page, exactly like voice actors.
        db.prepare(
          "INSERT INTO credit (media_id, person_id, role) SELECT ?, ?, 'artist' WHERE NOT EXISTS " +
            "(SELECT 1 FROM credit WHERE media_id=? AND person_id=? AND role='artist' AND character_id IS NULL)"
        ).run(mediaId, personId, mediaId, personId)
      }
    }

    // Sweep AnimeThemes artists no longer linked to any theme — clearing their
    // list memberships first (list_item has no FK; imports must clean up the
    // same way manual deletes do).
    db.prepare(
      `DELETE FROM list_item
       WHERE list_id IN (SELECT id FROM list WHERE entity_kind = 'person')
       AND entity_id IN (SELECT id FROM person WHERE external_source = ?
                         AND id NOT IN (SELECT person_id FROM theme_artist))`
    ).run(AT_SOURCE)
    db.prepare(
      `DELETE FROM person WHERE external_source=? AND id NOT IN (SELECT person_id FROM theme_artist)`
    ).run(AT_SOURCE)

    // A saved video whose song is gone can no longer be reached from any page,
    // so its row and file go with the song.
    const orphanRows = db
      .prepare(
        `SELECT id, file_path FROM theme_video
         WHERE media_id=? AND file_path IS NOT NULL
           AND theme_external_id NOT IN
             (SELECT external_id FROM theme_song WHERE media_id=? AND external_id IS NOT NULL)`
      )
      .all(mediaId, mediaId) as { id: number; file_path: string }[]
    const dropVideo = db.prepare('DELETE FROM theme_video WHERE id=?')
    for (const row of orphanRows) dropVideo.run(row.id)
    orphanedVideos = orphanRows.map((row) => row.file_path)

    return { mediaId, songs, artists: artistIds.size, audioDownloaded }
  })()
  await deleteSavedVideoFiles(orphanedVideos)
  return summary
}

// Compare a fetched AnimeThemes payload with the local set. IDs are the
// authoritative identity; the audio check also repairs rows that have a
// source clip but no local download. This is deliberately pure apart from the
// supplied database handle so the refresh runner can test it without HTTP.
export function themeSetNeedsRefresh(
  db: any,
  mediaId: number,
  themes: NormalizedTheme[]
): boolean {
  const rows = db.prepare('SELECT external_id, audio_url, audio_path FROM theme_song WHERE media_id=?').all(mediaId) as {
    external_id: string | null
    audio_url: string | null
    audio_path: string | null
  }[]
  if (rows.length !== themes.length) return true
  const local = new Map(rows.map((row) => [row.external_id, row]))
  for (const theme of themes) {
    const row = local.get(theme.externalId)
    if (!row || (theme.audioUrl && !row.audio_path)) return true
  }
  return local.size !== themes.length
}

// One AnimeThemes lookup followed by an ID/audio comparison. Returns false
// when the title is already complete, allowing bulk refresh to count it as a
// skip without rewriting rows or downloading anything. Video rows are mirrored
// either way, which is how songs saved before videos existed get theirs.
export async function refreshThemes(
  mediaId: number,
  lookup: ThemeLookup = fetchAnimeThemes
): Promise<boolean> {
  const media = getSqlite()
    .prepare('SELECT external_source, external_id, media_type FROM media_item WHERE id=?')
    .get(mediaId) as { external_source: string | null; external_id: string | null; media_type: string } | undefined
  if (!media) throw new Error('Media not found')
  if (media.media_type !== 'anime') throw new Error('Theme songs are only available for anime')
  if (media.external_source !== 'anilist' || !media.external_id) {
    throw new Error('This anime has no AniList id to match against AnimeThemes')
  }
  const db = getSqlite()
  const raw = await lookup(Number(media.external_id))
  const fetched = raw ? chooseThemes(db, mediaId, raw) : null
  if (!fetched?.length && hasSavedThemes(db, mediaId)) {
    // A skip, not a failure: in a mixed refresh the title's other aspects still
    // run, and a row of unlisted titles does not abandon the source.
    logWarn('app', `AnimeThemes lists no songs for media ${mediaId}; saved songs kept`)
    return false
  }
  if (!fetched) return false
  if (!themeSetNeedsRefresh(db, mediaId, fetched)) {
    return db.transaction(() => syncThemeVideos(db, mediaId, fetched))()
  }
  await importThemes(mediaId, { themes: fetched, onlyMissingAudio: true })
  return true
}
