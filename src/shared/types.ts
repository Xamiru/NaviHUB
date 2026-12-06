// Shared types — the contract between the main process (DB) and the renderer (UI).
// Kept framework-free so both sides can import it.

import type { SrsState } from './srs'
import type { PlatformKey } from './emulation/platforms'
import type { PresetKey } from './emulation/emulatorPresets'
import type { JpReviewDirection } from './japanese/reviewDirections'
import type {
  ArchiveKind,
  Cite,
  Claim,
  EntityKind,
  FurtherReading,
  HistDate,
  HistoryArticle,
  HistoryEntity,
  HistoryInterpretation,
  HistorySource,
  KinRelation,
  MediaLinkKind,
  Quote,
  RegionKey
} from './history/schema'

export type MediaType = 'anime' | 'manga' | 'visual_novel' | 'game' | 'movie' | 'tv' | 'book'

export type CompanyType = 'studio' | 'publisher' | 'developer' | 'other'

export type CreditRole =
  | 'voice_actor'
  | 'actor'
  | 'director'
  | 'writer'
  | 'composer'
  | 'mangaka'
  | 'artist'
  | 'staff'

export type MediaCompanyRole =
  | 'animation_studio'
  | 'production_studio'
  | 'producer'
  | 'publisher'
  | 'developer'
  | 'other'

// ---- Core records (mirror the DB rows) ----

export interface MediaItem {
  id: number
  mediaType: MediaType
  title: string
  titleOriginal: string | null
  synopsis: string | null
  coverPath: string | null
  releaseDate: string | null
  totalUnits: number | null
  // personal tracking
  status: string | null
  score: number | null
  progress: number
  // Times consumed (watched/read/played) — the universal counter across types.
  rewatchCount: number
  notes: string | null
  favorite: boolean
  // extensibility / future import
  metadata: Record<string, unknown> | null
  externalSource: string | null
  externalId: string | null
  createdAt: string
  updatedAt: string
}

// Lightweight projection for cover cards and Home shelves. Detail-only fields
// (notes, provider ids and the full metadata blob) deliberately stay
// out of browse IPC payloads. `metadata` contains only card-visible values.
export interface MediaSummary {
  id: number
  mediaType: MediaType
  title: string
  titleOriginal: string | null
  synopsis: string | null
  coverPath: string | null
  releaseDate: string | null
  totalUnits: number | null
  status: string | null
  score: number | null
  progress: number
  rewatchCount: number
  favorite: boolean
  metadata: Record<string, unknown> | null
  createdAt: string
  updatedAt: string
}

export interface Person {
  id: number
  name: string
  nameNative: string | null
  photoPath: string | null
  bio: string | null
  birthday: string | null
  externalSource: string | null
  externalId: string | null
}

export interface Company {
  id: number
  name: string
  nameNative: string | null
  type: CompanyType
  logoPath: string | null
  externalSource: string | null
  externalId: string | null
}

export interface Character {
  id: number
  name: string
  nameNative: string | null
  gender: string | null
  imagePath: string | null
  description: string | null
}

export interface Tag {
  id: number
  name: string
  category: string | null
}

// A tag as linked to one title. weight is the source's strength for this title
// (0..1, null when unknown); group is the source's tag group, if it has one.
export type MediaTagGroup = 'content' | 'technical' | 'sexual'
export interface MediaTag extends Tag {
  weight: number | null
  group: MediaTagGroup | null
}

// Tag with per-media-type usage counts, for the /tags browse page.
export interface TagWithCounts extends Tag {
  counts: { mediaType: MediaType; count: number }[]
  total: number
}

// ---- Input payloads ----

export interface MediaItemInput {
  mediaType: MediaType
  title: string
  titleOriginal?: string | null
  synopsis?: string | null
  coverPath?: string | null
  releaseDate?: string | null
  totalUnits?: number | null
  status?: string | null
  score?: number | null
  progress?: number
  rewatchCount?: number
  notes?: string | null
  favorite?: boolean
  metadata?: Record<string, unknown> | null
  tagIds?: number[]
}

export type MediaSort =
  | 'title'
  | 'score'
  | 'communityScore'
  | 'updated'
  | 'added'
  | 'release'
  | 'progress'
  | 'units'
  | 'timesConsumed'
  | 'random'

// Airing seasons, lowercase — mirrors the Season union in @shared/season.ts
// (types.ts stays leaf-level, so the string is re-declared instead of imported).
export type SeasonKey = 'winter' | 'spring' | 'summer' | 'fall'

// Every field is optional and null/empty means "unconstrained" — the renderer
// omits a filter by clearing it, and the repo skips any clause it doesn't see.
// Numeric bounds are inclusive. `status`/`tagId` are the legacy single-value
// forms, still honored so HomePage-style callers don't have to change.
export interface MediaListFilter {
  mediaType: MediaType
  status?: string | null
  statuses?: string[] | null
  search?: string | null
  sort?: MediaSort
  sortDir?: 'asc' | 'desc'
  tagId?: number | null
  tagIds?: number[] | null
  // 'any' = has at least one of the tags (default), 'all' = has every one.
  tagMode?: 'any' | 'all'
  favorite?: boolean | null
  // No personal score yet. Mutually exclusive with scoreMin/scoreMax.
  unrated?: boolean | null
  scoreMin?: number | null
  scoreMax?: number | null
  // Normalized 0-100 external rating (AniList / Metacritic / VNDB / IMDb×10).
  communityMin?: number | null
  communityMax?: number | null
  yearMin?: number | null
  yearMax?: number | null
  // total_units — episodes / chapters / runtime minutes / hours, per media type.
  unitsMin?: number | null
  unitsMax?: number | null
  seasons?: SeasonKey[] | null
  // sort:'random' only — seeds the shuffle so it stays stable across refetches.
  seed?: number | null
}

// Data-derived bounds for the list page's range sliders, so each media type
// gets sliders that span its own library rather than hardcoded guesses.
export interface MediaListFacets {
  yearMin: number | null
  yearMax: number | null
  unitsMax: number | null
  total: number
}

export interface MediaListPageRequest {
  filter: MediaListFilter
  offset: number
  limit: number
}

export interface MediaListPage {
  items: MediaSummary[]
  total: number
  offset: number
  hasMore: boolean
}

export interface HomeLibraryOverview {
  wall: MediaSummary[]
  recent: MediaSummary[]
  continuing: MediaSummary[]
  planned: MediaSummary[]
  favorites: MediaSummary[]
  spotlight: MediaSummary[]
  spotlightFromBacklog: boolean
  stats: {
    titles: number
    inProgress: number
    completed: number
    planned: number
    favorites: number
    avgScore: string | null
  }
}

// Bounded projection for /anime/seasonal. The selected year's cards cross IPC,
// plus the small year/count index; undated cards are fetched only when their
// disclosure is open. Items keep only the two metadata keys seasonForItem uses.
export interface SeasonalAnimeOverview {
  year: number
  years: { year: number; count: number }[]
  items: MediaSummary[]
  unknown: MediaSummary[]
  unknownCount: number
}

// Grouped results for the global search bar.
export interface GlobalSearchResults {
  media: MediaItem[]
  people: Person[]
  companies: Company[]
  characters: Character[]
  history: HistorySearchHit[]
  /**
   * True only when History search ran and no page is named exactly (after
   * normalisation) as the query, so the palette may offer a page request. Absent when the
   * catalog could not answer: an empty `history` alone does not mean "no page".
   */
  historyRequestable?: boolean
}

// ---- Lists (user-curated collections) ----

// A list is type-scoped: it holds one kind of entity. 'company' == studios.
// Wrestling entities are list-able too: "Top 25 matches ever" is the canonical
// wrestling-fan artifact, and ranked lists already exist — rebuilding them
// inside the section would be pure duplication.
export type ListKind =
  | 'media'
  | 'person'
  | 'character'
  | 'company'
  | 'wrestlingEvent'
  | 'wrestlingMatch'
  | 'wrestlingWrestler'
  | 'wrestlingClip'
  | 'footballCompetition'
  | 'footballTeam'
  | 'footballPerson'
  | 'footballMatch'

export interface List {
  id: number
  title: string
  description: string | null
  kind: ListKind
  ranked: boolean
  createdAt: string
  updatedAt: string
}

// A resolved list entry: the list_item joined with the entity it points to,
// normalized so any kind renders the same way.
export interface ListEntry {
  itemId: number // list_item.id
  sortOrder: number
  note: string | null
  entityId: number
  name: string // media title or entity name
  subtitle: string | null // media type label / native name / company type
  imagePath: string | null
  mediaType: MediaType | null // set only when kind === 'media', for the route
  // The full title row (year, status, scores, synopsis) — media lists only.
  media?: MediaSummary | null
  // The character's debut title (earliest release), for "from <title>" —
  // character lists only.
  appearsIn?: { id: number; title: string; mediaType: MediaType } | null
}

export interface ListSummary extends List {
  itemCount: number
  previewImages: (string | null)[] // a few cover/photo paths for the index card
}

export interface ListDetail extends List {
  items: ListEntry[]
}

export interface ListInput {
  title: string
  description?: string | null
  kind: ListKind // required on create; immutable afterwards
  ranked?: boolean
}

// ---- Tier lists (TierMaker-style boards) ----

// A tier list scopes one ListKind onto labeled color rows plus an unranked
// pool. Same kind system as List; rows live in tier_row, placements in
// tier_item (row_id NULL = pool).
export interface TierList {
  id: number
  title: string
  description: string | null
  kind: ListKind
  createdAt: string
  updatedAt: string
}

export interface TierRowData {
  id: number
  label: string
  color: string // '#rrggbb'
}

// A resolved tile: tier_item joined with its entity, normalized like ListEntry.
export interface TierEntry {
  itemId: number // tier_item.id
  entityId: number
  name: string
  subtitle: string | null
  imagePath: string | null
  mediaType: MediaType | null // kind === 'media' only, for the route
}

export interface TierRowGroup {
  row: TierRowData
  items: TierEntry[]
}

export interface TierBoard extends TierList {
  rows: TierRowGroup[]
  pool: TierEntry[]
}

export interface TierListSummary extends TierList {
  itemCount: number // includes pool items
  // The board's first three tiers, each with its first few covers, so the
  // index card can show the board itself.
  previewRows: { label: string; color: string; images: (string | null)[] }[]
}

export interface TierListInput {
  title: string
  description?: string | null
  kind: ListKind // required on create; immutable afterwards. New boards seed S–F.
}

export interface TierRowInput {
  label: string
  color: string
}

// One container's ordering for persistBoard: a row id, or null for the pool,
// with its item ids in display order. The whole board is written in one
// transaction per drag.
export interface TierPlacement {
  rowId: number | null
  itemIds: number[]
}

// ---- Composite view models ----

export interface CastEntry {
  creditId: number
  person: Person
  character: Character | null
  role: CreditRole
  language: string | null
  // The source's own credit text ("Story & Art", "Original Creator"); null
  // for hand-added credits and rows imported before it was kept.
  roleNote: string | null
}

export interface MediaCompanyLink {
  id: number // the media_company row id (used to remove the link)
  role: MediaCompanyRole
  company: Company
}

// A character in a work, with all voice actors who played them (young/adult,
// different languages…). One entry per character, in the source's order.
export interface MediaCharacterEntry {
  character: Character
  voices: { creditId: number; person: Person; language: string | null }[]
}

// An anime opening/ending song with its performers. audioPath is a locally
// stored copy (preferred for playback); audioUrl is the remote .ogg fallback.
export interface ThemeSong {
  id: number
  slug: string | null // "OP1", "ED2"
  type: string | null // "OP" | "ED"
  sequence: number | null
  title: string | null
  audioUrl: string | null
  audioPath: string | null
  favorite: boolean // hearted on the Songs page / detail row
  artists: Person[]
}

// One opening/ending video AnimeThemes hosts for a theme.
export interface ThemeVideo {
  id: number
  url: string // streamed unless a copy is saved
  version: number | null // the theme's broadcast version (v1, v2, ...)
  episodes: string | null // "1-12"
  spoiler: boolean
  nsfw: boolean
  resolution: number | null
  creditless: boolean
  subbed: boolean
  lyrics: boolean
  uncensored: boolean
  overlap: string | null // 'OVER' | 'TRANS': the episode runs into the video
  source: string | null // 'BD' | 'DVD' | 'WEB' | ...
  size: number | null // bytes
  filePath: string | null // the copy saved for offline use
}

// A theme video's one fetch, shared by Stream and Download (themeVideos.ts).
// 'ready' is a complete stream held for the player until Download keeps it or
// the app quits; `keep` says Download was pressed.
export interface ThemeVideoJob {
  state: 'idle' | 'fetching' | 'ready' | 'saved' | 'failed'
  written: number
  total: number // 0 while unknown
  keep: boolean
  error: string | null
}

// ---- Theme song library (/anime/songs) ----
// One song flattened with the anime it belongs to, for the cross-library Songs
// page. Shaped like QuizSong (the quiz's own pool) plus the personal favorite
// flag and the artist ids the rows link to.
export interface ThemeSongEntry {
  themeId: number
  slug: string | null
  type: string | null // "OP" | "ED"
  title: string | null
  audioUrl: string | null
  audioPath: string | null
  favorite: boolean
  // A video of this song is downloaded (theme_video.file_path).
  videoSaved: boolean
  mediaId: number
  animeTitle: string
  coverPath: string | null
  status: string | null
  artists: { id: number; name: string }[]
}

// The Songs page's filter. `media` is the SAME MediaListFilter the anime list
// page builds (statuses, tags, ranges, sort, seed…) so both pages narrow the
// library identically — the song-level fields below are layered on top of it.
export interface ThemeSongFilter {
  media: MediaListFilter // mediaType is always 'anime'
  search?: string | null // song title, artist or anime title
  songType?: 'OP' | 'ED' | null // null/omit = both
  favoriteOnly?: boolean | null // hearted songs only
  // Songs with no audio at all can't be queued; the page hides them by default.
  playableOnly?: boolean | null
  // Songs this person performed (the artist page's career chronology).
  artistId?: number | null
  // Songs with a downloaded video. Ignores playableOnly: a saved video is
  // worth listing even when the song has no audio.
  videoSavedOnly?: boolean | null
}

// Unfiltered library totals for the Songs page header ("N of M").
export interface ThemeSongCounts {
  total: number
  playable: number
  favorites: number
  // Downloaded videos whose file is on disk, and their size on disk.
  savedVideos: number
  savedVideoBytes: number
}

// A related title on the detail page: another season, or the manga/novel a title
// was adapted from. `media` is set when the related work is in the library (so
// the card links to it); otherwise only the AniList title/type is known and it's
// shown greyed out as a hint of what to import next.
// The unified /stats activity grid: one bucket per dated log the app keeps,
// plus their day-wise sum. Bounded to the 52 weeks the grid renders.
export type ActivitySourceKey =
  | 'jpReviews'
  | 'enReviews'
  | 'progress'
  | 'music'
  | 'quiz'
  | 'games'

export interface ActivityHeatmap {
  combined: { day: string; count: number }[]
  // `minutes` is present only on sources that record a duration (play
  // sessions, tracks played), so the grid can switch to time spent.
  sources: {
    key: ActivitySourceKey
    label: string
    hasMinutes: boolean
    days: { day: string; count: number; minutes?: number }[]
  }[]
}

// One saved reading/watching position, for Home's "pick up where you left off".
// `position` is a page index for a chapter and whole seconds for a video;
// `dirPath` is what readerPath() reads to choose the image or book reader.
export interface ResumePoint {
  kind: 'chapter' | 'video'
  refId: number // manga_chapter.id or video_file.id
  media: MediaItem
  dirPath: string
  partTitle: string
  position: number
  total: number | null
  updatedAt: string
}

export interface MediaRelation {
  relationType: string // 'PREQUEL' | 'SEQUEL' | 'SIDE_STORY' | 'SOURCE' | …
  media: MediaItem | null // the local item, or null if not imported yet
  title: string // display title (local title if imported, else AniList title)
  mediaType: MediaType | null // the related work's type ('anime' | 'manga' | …)
}

// ---- Japanese: the JLPT ladder (shared/jlptLevels.ts owns the rules) ----

export interface JpJlptLadder {
  levels: import('./jlptLevels').JlptLevelProgress[]
  // The easiest level not yet cleared; null when no course carries a level.
  current: import('./jlptLevels').JlptLevel | null
  // Cards whose next review is at least a week out, across every level.
  passed: number
  cards: number
  // Cards in courses whose label names no JLPT tier — counted so the page can
  // say so rather than quietly leaving them out of every total.
  unlevelled: number
}

// ---- TV episode catalogue (the detail page's Seasons tab) ----

export interface TvEpisode {
  id: number
  season: number
  number: number
  absolute: number | null // 1-based position across the whole show
  title: string | null
  overview: string | null
  airDate: string | null
  runtime: number | null // minutes
  watchedAt: string | null
  // The local file for this episode, matched from video_file by season+number —
  // null when you don't have it. Lets the grid offer Play without a second query.
  fileId: number | null
}

export interface TvSeason {
  season: number
  episodes: TvEpisode[]
  watched: number
  // Episodes whose air_date is in the future — the grid greys them and the
  // "mark season watched" action ignores them.
  unaired: number
}

export interface MediaDetail extends MediaItem {
  // The Art-tab image flagged as this item's full-page backdrop, or null.
  backgroundPath: string | null
  // Genres first, then strongest first, then by name.
  tags: MediaTag[]
  companies: MediaCompanyLink[]
  cast: CastEntry[] // still used for staff (non voice-actor credits)
  characters: MediaCharacterEntry[] // the character-centric cast list
  themes: ThemeSong[] // anime OP/ED songs (empty for other types)
  relations: MediaRelation[] // seasons + manga/novel source (empty for others)
}

// Result of importing an anime's theme songs from AnimeThemes.moe.
export interface ThemeImportSummary {
  mediaId: number
  songs: number
  artists: number
  audioDownloaded: number
}

// ---- wallpapers / fan art ----

// The two Art-tab grids. A page background is NOT a third kind — it is the
// is_background flag on one of these rows (2026-08-17), so the image keeps its
// place in the grid and is not duplicated on disk.
export type ImageKind = 'wallpaper' | 'fanart'

// Entities whose imported image the user can replace by hand (image_override.kind):
// a media cover, a person photo, a character image, a music album cover or
// artist photo.
export type ImageOverrideKind = 'media' | 'person' | 'character' | 'music_album' | 'music_artist'

// manual = a hand-picked image is held against re-imports. providerPath is what
// "Restore imported image" would put back (null = the source had none).
export interface ImageOverrideState {
  manual: boolean
  providerPath: string | null
}

// Identities a title has besides its own (external_source, external_id) —
// media_external_link. Frozen strings: they are stored.
// 'gamebanana' = the GameBanana game a title's mods come from (Mods tab).
export type ExternalLinkSource = 'launchbox' | 'bangumi' | 'wikidata' | 'steam' | 'rawg' | 'fandom' | 'gamebanana'
// xref = an id chain baked into the games catalog; exact = a unique exact
// title + date match; manual = the user's choice, never overwritten.
export type ExternalLinkMethod = 'xref' | 'wikidata' | 'exact' | 'manual'

export interface ExternalLink {
  source: ExternalLinkSource
  externalId: string
  method: ExternalLinkMethod
  linkedAt: string
}

// A wallpaper or fan-art image attached to a media item, or to the Pictures
// gallery's Unsorted bucket (mediaId null). The file lives under pictures.dir
// (virtual "pictures/" prefix) — filePath feeds straight to mediaUrl().
export interface MediaImage {
  id: number
  mediaId: number | null
  mediaTitle: string | null
  mediaType: MediaType | null
  kind: ImageKind
  filePath: string // 'pictures/<title folder>/<wallpapers|fanart>/<file>'
  sourceUrl: string | null // original remote URL (null for picked local files)
  source: string | null // 'wallhaven' | 'tmdb' | 'url' | 'file'
  width: number | null
  height: number | null
  // This image is the media item's full-page detail backdrop (at most one per
  // item) — MediaDetail.backgroundPath is the same file, resolved server-side.
  isBackground: boolean
  isFavorite: boolean
  // A copy of this image sits in the Windows desktop-slideshow folder
  // (slideshow.dir). Membership is a slideshow_item row, not a file scan.
  inSlideshow: boolean
  tagIds: number[]
  createdAt: string
}

// What fills the Windows slideshow folder. 'manual' = per-image toggles;
// 'favorites' and 'album:<id>' keep the folder an exact mirror of that set.
// Stored in the pictures.slideshowSource setting — frozen values.
export type SlideshowSource = 'manual' | 'favorites' | `album:${number}`

export interface SlideshowSyncResult {
  added: number
  removed: number
  // Images whose file was missing or could not be copied.
  failed: number
}

export type PictureOrientation = 'landscape' | 'portrait' | 'square'
export type PictureSort = 'newest' | 'oldest' | 'title' | 'largest'
// Minimum tiers on the shorter side (1080p+, 1440p+, 4K+), so portrait art
// classifies like landscape; 'low' is everything known to be under 1080p.
export type PictureResolution = 'fhd' | 'qhd' | 'uhd' | 'low'

// The Pictures gallery query. Every field narrows; an empty filter is every
// image. albumId switches the order to the album's own.
export interface PictureGalleryFilter {
  mediaType?: MediaType | null
  mediaId?: number | null
  unsorted?: boolean
  kind?: ImageKind | null
  favorites?: boolean
  // An image must carry every listed tag.
  tagIds?: number[]
  orientation?: PictureOrientation | null
  resolution?: PictureResolution | null
  // Words matched against the title, file name, source and tag names; every
  // word must match somewhere.
  search?: string
  inSlideshow?: boolean
  albumId?: number | null
  sort?: PictureSort
}

export interface PictureFileInfo {
  // null when the file is missing (an unmounted drive).
  bytes: number | null
  format: string | null
}

export interface PicturePathsResult {
  added: MediaImage[]
  // Dropped items that were not readable image files.
  skipped: number
}

export interface PictureAlbum {
  id: number
  name: string
  count: number
  // The first image in album order, for the album card.
  coverPath: string | null
  createdAt: string
}

export interface PictureTag {
  id: number
  name: string
  count: number
}

// One result in the wallpaper Browse dialog. thumbUrl is shown in the grid
// (remote, allowed by CSP img-src); fullUrl is what gets downloaded on pick.
// Art-tab Browse sources. Every one is SFW-only by construction (see
// src/main/artSources.ts); the availability rules live in pictures.listSources.
export type WallpaperSource =
  | 'wallhaven'
  | 'tmdb'
  | 'fanarttv'
  | 'anilist'
  | 'danbooru'
  | 'vndb'
  | 'steam'
  | 'steamgriddb'

export interface WallpaperSourceInfo {
  source: WallpaperSource
  label: string
  // Prefilled search text; null = the source is fixed to this title's own id.
  query: string | null
  // Settings key label to add before the source can run; null when ready.
  needsKey: string | null
}

export interface WallpaperSearchResult {
  source: WallpaperSource
  id: string // provider id / tmdb file_path (seeds the saved file's base name)
  thumbUrl: string
  fullUrl: string
  width: number | null
  height: number | null
}

export interface WallpaperSearchPage {
  results: WallpaperSearchResult[]
  page: number
  lastPage: number
  // What the search actually ran, when it differs from the typed text
  // (Danbooru resolves "Steins;Gate" to the tag steins;gate).
  resolved?: string
}

// ---- franchises ----
// The curated franchise data itself ships in the bundle (@shared/franchises);
// the only backend surface is the art cache (src/main/franchiseArt.ts),
// polled with this status while a batch download runs.

export interface FranchiseArtStatus {
  running: boolean
  franchiseId: string | null
  done: number
  total: number
}

// One playable song in the song quiz pool: a theme flattened with the anime it
// belongs to. Only themes with audio (local or remote) are returned.
export interface QuizSong {
  themeId: number
  slug: string | null // "OP1", "ED2"
  type: string | null // "OP" | "ED"
  title: string | null
  audioUrl: string | null
  audioPath: string | null
  mediaId: number
  animeTitle: string
  coverPath: string | null
  status: string | null
  artists: string[] // performer names, shown on the reveal card
  year: number | null // release year (seasonYear || release-date year) — distractor affinity
  genres: string[] // tag names — distractor affinity (shared-genre wrong answers are plausible)
  // A saved copy of the theme's video, shown with the answer. Never streamed.
  videoPath: string | null
}

// Narrows the song quiz pool. Omit a field (or pass null) to leave it unfiltered.
export interface QuizSongFilter {
  songType?: 'OP' | 'ED' | null // null/omit = both OP and ED
  statuses?: string[] | null // null/empty = any anime status
  eras?: string[] | null // era keys from @shared/era; null/empty = any decade
}

// Narrows the library MCQ pools (cast / VA / synopsis). Both knobs are
// optional; null/empty means unfiltered. mediaTypes only bites on the
// synopsis pool today, but every pool accepts it so the UIs can grow alike.
export interface QuizLibFilter {
  statuses?: string[] | null // null/empty = any status ("Watched" vs "All")
  mediaTypes?: string[] | null // null/empty = any media type
  scope?: QuizConsumptionScope // consumed restricts local-page questions to read progress
}

export interface QuizSynopsisFilter extends QuizLibFilter {
  completedStatuses?: string[] | null
  includeSafeUnseen?: boolean // non-completed titles only when no earlier entry is known
  requireCover?: boolean
}

// One cast-quiz seed: a photographed actor paired with one eligible movie/TV
// credit. Movie seeds are top-ten billed; TV seeds are uncapped. validMediaIds
// retains every in-scope screen credit so a real appearance is never a wrong
// option even when that edge is not itself eligible to seed a movie question.
export interface QuizCastItem {
  personId: number
  personName: string
  photoPath: string | null
  mediaId: number
  mediaTitle: string
  mediaType: Extract<MediaType, 'movie' | 'tv'>
  coverPath: string | null
  year: number | null
  genres: string[]
  billingOrder: number | null
  validMediaIds: number[]
}

// One anime character appearance with every Japanese VA credited for it.
// The same character may appear in several titles, but questions always match
// it to a genuinely different character in a different title.
export interface QuizVaItem {
  characterId: number
  characterName: string
  characterImagePath: string | null
  gender: string | null
  mediaId: number
  mediaTitle: string
  year: number | null
  importance: number | null
  // AniList's cast order for this show (main first, then by popularity).
  castRank?: number | null
  personIds: number[]
  personNames: string[]
  // Aligned with personIds.
  personPhotos?: Array<string | null>
}

// One synopsis-quiz seed: any library title with enough description text to
// be recognizable but not trivially short.
export interface QuizSynopsisItem {
  mediaId: number
  mediaType: MediaType
  title: string
  titleOriginal: string | null
  coverPath: string | null
  synopsis: string
  status: string | null
  year: number | null
  genres: string[]
  relationAliases: string[]
  characterNames: string[]
  hasEarlierRelation: boolean
}

// ---- quiz history (finished rounds of any quiz mode) ----
export type QuizKind =
  | 'song'
  | 'songArcade' // song quiz arcade run: lives + speed points (best = most points)
  | 'songReverse' // song quiz reverse: hear clips, pick which belongs to the shown anime
  | 'guessTrackTheme' // progressive intro clips from anime themes (best = points)
  | 'guessTrackMusic' // progressive intro clips from the local music library (best = points)
  | 'character' // legacy character-portrait sessions; new rounds use cast
  | 'cast' // actor photo -> credited movie/TV title
  | 'va' // anime character -> different-title character sharing a Japanese VA
  | 'vaName' // anime character -> their Japanese voice actor, picked from four photos
  | 'synopsis' // description excerpt -> which title
  | 'mangaPanel' // retired 2026-10-14; kept so its past sessions still read
  | 'imageReveal' // progressively reveal a cover/art image (best = points)
  | 'imageRevealTyped' // image reveal answered by typing the title (best = points)
  | 'chronologyPoints' // chronology with partial credit: 100 perfect, 50 one swap (best = points)
  | 'silhouette' // retired 2026-10-14; kept so its past sessions still read
  | 'connections' // shared person/studio between two titles
  | 'chronology' // order four related titles by release date
  | 'higherLower' // endless metric comparison (best = most correct)
  | 'libraryGrid' // 3x3 movie/TV fact intersections (best = points)
  | 'movieChainEasy' // connect movie/TV titles across two credited-person links
  | 'movieChainNormal' // connect movie/TV titles across three credited-person links
  | 'movieChainHard' // connect movie/TV titles across four credited-person links
  | 'libraryle' // identify one movie/TV title through attribute feedback (best = points)
  | 'mysteryCareer' // identify an actor/director from progressively revealed credits (best = points)
  | 'linkWall' // sort sixteen movie/TV titles into four connection groups (best = points)
  | 'songRelay' // couch-party song relay; no solo personal best
  | 'japanese'
  | 'kana'
  | 'kanji'
  | 'conjugation'
  | 'writing'
  | 'jlpt'
  | 'tournament'
  | 'cli'
  | 'programming'
  | 'pitch' // pitch-pattern quiz (Kanjium data)
  | 'pairs' // minimal-pairs listening drill
  | 'components' // build-a-kanji from kradfile components
  | 'grammar' // N5-N1 grammar cloze drill (grammar pack)
  | 'names' // JMnedict name-reading drill
  | 'numbers' // generated numbers & counters typing drill
  | 'dictation' // Tatoeba audio dictation
  | 'listening' // knowledge-matched Tatoeba gist + transcript + shadowing
  | 'shiritori' // word chain vs the dictionary
  | 'englishVocab' // WordNet+frequency MCQ (word/def/synonyms)
  | 'englishSpelling' // typed spelling drill (definition + IPA -> word)
  | 'englishReading' // authored passage comprehension
  | 'englishMechanics' // articles/punctuation/boundaries/confusables/register
  | 'lookalike' // pick the right kanji among visual look-alikes
  | 'transitivity' // transitive/intransitive pair discrimination
  | 'homophone' // same-reading word discrimination
  | 'loanword' // katakana loanword recognition
  | 'keigo' // honorific/humble/polite transform drill
  | 'leech' // leech isolation drill (no SRS writes)
  | 'speak' // pitch production drill (record + contour match)
  | 'regexGolf' // regex golf rounds (puzzles solved / played; per-puzzle bests live in prog_solve)
  | 'englishCloze' // Use of English: open cloze (typed function word)
  | 'englishWordForm' // Use of English: word formation (typed derived form)
  | 'englishTransform' // Use of English: key-word transformations (typed 3-6 words)
  | 'englishPunctuate' // Punctuate-it game (place marks and apostrophes)
  | 'englishSpotError' // Spot-the-error game (click the wrong word)
  | 'englishMatch' // collocation / phrasal-verb match game
  | 'footballChampion' // verified edition champion, era-near distractors
  | 'footballScoreline' // verified complete match -> exact final score
  | 'footballCareerPath' // structured senior career trail -> player
  | 'footballCareerGuess' // typed career path, clubs revealed per wrong guess (best = points)
  | 'footballWordle' // mystery player from attribute feedback, eight guesses (best = points)
  | 'footballLineup' // name a famous match's starting XI (best = points)
  | 'footballTransfer' // transfer fee higher or lower, three lives (best = points)
  | 'footballChronology' // order four verified champion editions
  | 'footballPlayerGrid' // 3x3 verified player intersections (best = points)
  | 'historyChronology' // order five History events by date
  | 'historyQuote' // who said or wrote a quoted passage
  | 'historyDate' // the year a History event began
  | 'historyMapState' // which state held a place in a given year (map borders)
  | 'historyRuler' // who held a state's office in a given year (person offices)
  | 'particles' // sentence-bank particle fill (MC over は/が/を/に/で…)
  | 'scramble' // sentence-bank chunk reordering (graded against the original)
  | 'contextReading' // typed reading of a kanji word inside a bank sentence
  | 'kanaRace' // 60 s arcade: kana → romaji, per keystroke (best = most correct)
  | 'readingRace' // 60 s arcade: kanji word → reading, per keystroke
  | 'conjRace' // 60 s arcade: conjugation sprint, Enter to submit
  | 'jpReading' // graded reading passages N5-N1 (per-passage bests via settings.passageKey)
  | 'jpPhonology' // offline sound-system foundation: morae, timing and spelling contrasts
  | 'jpOutput' // controlled sentence production, role-play and short writing self-checks
  | 'jpImmersion' // four-pass listening sessions over attached local anime/video

export type QuizPlayMode = 'solo' | 'party'
export type QuizConsumptionScope = 'consumed' | 'all'
export type QuizScorePolicy = 'accuracy' | 'points' | 'party' | 'tournament'

export interface QuizAvailabilityRequest {
  statuses?: string[] | null
  scope?: QuizConsumptionScope
}

export interface QuizAvailability {
  song: number
  guessTrack: number
  guessTrackOptions: QuizGuessTrackAvailability
  cast: number
  va: number
  synopsis: number
  imageReveal: number
  connections: number
  chronology: number
  higherLower: number
  higherLowerOptions: QuizHigherLowerAvailability[]
  libraryGrid: number
  movieChain: number
  libraryle: number
  mysteryCareer: number
  linkWall: number
  football: QuizFootballAvailability
  screenGameOptions: QuizScreenGameAvailability[]
  // Set when this is the last cached result and a rebuild is running in the
  // background; the renderer polls until it is gone.
  refreshing?: boolean
}

export interface QuizFootballAvailability {
  champion: number
  scoreline: number
  careerPath: number
  chronology: number
  playerGrid: number
  playerGridPlayers: number
  // Cheap readiness counts; the full pools are built when a round starts.
  wordle: number
  lineup: number
  transfer: number
  datasetRevision: string | null
  // As on QuizAvailability; only set on the quiz.footballAvailability reply.
  refreshing?: boolean
}

export type QuizScreenMediaMode = 'movie' | 'tv' | 'both'
export type QuizMovieChainDifficulty = 'easy' | 'normal' | 'hard'

export interface QuizScreenGameAvailability {
  mediaMode: QuizScreenMediaMode
  libraryGrid: number
  movieChain: Record<QuizMovieChainDifficulty, number>
  libraryle: number
  mysteryCareer: number
  linkWall: number
}

export interface QuizGuessTrackAvailability {
  themes: number
  music: number
}

export type QuizHigherLowerMetric = 'releaseDate' | 'totalUnits' | 'personalScore' | 'communityScore'

export interface QuizHigherLowerAvailability {
  mediaType: MediaType
  releaseDate: number
  totalUnits: number
  personalScore: number
  communityScore: number
}

export type QuizChallengeKind =
  | 'imageReveal'
  | 'connections'
  | 'chronology'
  | 'higherLower'
  | 'libraryGrid'
  | 'movieChain'
  | 'libraryle'
  | 'mysteryCareer'
  | 'linkWall'
  | 'footballChampion'
  | 'footballScoreline'
  | 'footballCareerPath'
  | 'footballChronology'
  | 'footballPlayerGrid'
  | 'footballWordle'
  | 'footballLineup'
  | 'footballTransfer'

export interface QuizChallengeRequest {
  kind: QuizChallengeKind
  seed: number
  scope?: QuizConsumptionScope
  statuses?: string[] | null
  length: number
  options?: {
    imageSource?: 'covers' | 'art'
    imageMediaType?: MediaType | null
    higherLowerMetric?: QuizHigherLowerMetric
    higherLowerMediaType?: MediaType
    higherLowerReferenceId?: number
    higherLowerExcludeIds?: number[]
    higherLowerIndependent?: boolean
    screenMediaMode?: QuizScreenMediaMode
    movieChainDifficulty?: QuizMovieChainDifficulty
    footballCompetitionKeys?: FootballCompetitionKey[]
    // Scoreline: finals, knockouts and international tournaments first ('big'), or any match.
    footballMatchScope?: 'big' | 'any'
  }
}

export interface QuizChallengeChoice {
  key: string
  label: string
  imagePath?: string | null
}

interface QuizChallengeBase {
  id: string
  kind: QuizChallengeKind
  prompt: string
  choices: QuizChallengeChoice[]
  validKeys: string[]
}

export interface QuizImageRevealQuestion extends QuizChallengeBase {
  kind: 'imageReveal'
  imagePath: string
  // The answer's type: typed answers search the library titles of this type.
  mediaType: MediaType
  // Percent focal point the zoomed stages close in on.
  focus: { x: number; y: number }
}

export interface QuizConnectionsQuestion extends QuizChallengeBase {
  kind: 'connections'
  titleA: QuizChallengeChoice
  titleB: QuizChallengeChoice
  reveal: string
}

export interface QuizChronologyQuestion extends QuizChallengeBase {
  kind: 'chronology'
  entries: Array<QuizChallengeChoice & { releaseDate: string }>
  connectionLabel: string
  validKeys: string[] // oldest to newest
}

export interface QuizHigherLowerQuestion extends QuizChallengeBase {
  kind: 'higherLower'
  reference: QuizChallengeChoice
  challenger: QuizChallengeChoice
  metric: QuizHigherLowerMetric
  mediaType: MediaType
  referenceValue: number
  challengerValue: number
}

export type QuizLibraryGridClueKind =
  | 'actor'
  | 'director'
  | 'genre'
  | 'company'
  | 'decade'

export interface QuizScreenTitle {
  key: string
  label: string
  aliases: string[]
  imagePath: string
  releaseYear: number | null
  mediaType: 'movie' | 'tv'
}

export interface QuizLibraryGridClue {
  key: string
  kind: QuizLibraryGridClueKind
  label: string
  // Every title key in the selection that satisfies this fact, so a rejected
  // answer can say which fact it fails.
  matchKeys: string[]
}

export interface QuizLibraryGridCell {
  key: string
  row: number
  column: number
  validKeys: string[]
  revealKey: string
  hintChoices: string[]
}

export interface QuizLibraryGridQuestion extends QuizChallengeBase {
  kind: 'libraryGrid'
  rows: QuizLibraryGridClue[]
  columns: QuizLibraryGridClue[]
  cells: QuizLibraryGridCell[]
  titles: QuizScreenTitle[]
}

export interface QuizMovieChainConnector {
  personId: number
  name: string
  leftRoles: string[]
  rightRoles: string[]
  // A director, or an actor billed in the top ten of both titles. Puzzles and
  // hints use only prominent links; any shared credit is a valid move.
  prominent: boolean
}

export interface QuizMovieChainEdge {
  leftKey: string
  rightKey: string
  connectors: QuizMovieChainConnector[]
}

export interface QuizMovieChainQuestion extends QuizChallengeBase {
  kind: 'movieChain'
  start: QuizScreenTitle
  target: QuizScreenTitle
  titles: QuizScreenTitle[]
  // Prominent links only: they build the route, hints and the summary route.
  edges: QuizMovieChainEdge[]
  // Per title key, every actor/director credit of a person who appears in two
  // or more titles. A move is valid when the two titles share any of them.
  credits: Record<string, QuizMovieChainCredit[]>
  difficulty: QuizMovieChainDifficulty
  optimalDistance: number
  maxMoves: number
}

export interface QuizMovieChainCredit {
  personId: number
  name: string
  roles: string[]
  prominent: boolean
}

export interface QuizIdentityLabel {
  key: string
  label: string
}

export interface QuizLibraryleTitle extends QuizScreenTitle {
  // The 0-100 community score; null when no source rated the title.
  rating?: number | null
  genres: QuizIdentityLabel[]
  companies: QuizIdentityLabel[]
  directors: QuizIdentityLabel[]
  cast: QuizIdentityLabel[]
}

export interface QuizLibraryleQuestion extends QuizChallengeBase {
  kind: 'libraryle'
  targetKey: string
  titles: QuizLibraryleTitle[]
  maxGuesses: number
}

export interface QuizCareerPerson extends QuizIdentityLabel {
  roles: Array<'actor' | 'director'>
  photoPath?: string | null
}

export interface QuizCareerCredit {
  title: QuizScreenTitle
  roles: string[]
}

export interface QuizMysteryCareerQuestion extends QuizChallengeBase {
  kind: 'mysteryCareer'
  targetKey: string
  people: QuizCareerPerson[]
  credits: QuizCareerCredit[]
  maxGuesses: number
}

export type QuizLinkWallFamily =
  | 'actor'
  | 'director'
  | 'company'
  | 'franchise'
  | 'genre'
  | 'decade'

export interface QuizLinkWallGroup {
  key: string
  family: QuizLinkWallFamily
  labels: string[]
  titleKeys: string[]
}

export interface QuizLinkWallQuestion extends QuizChallengeBase {
  kind: 'linkWall'
  titles: QuizScreenTitle[]
  groups: QuizLinkWallGroup[]
  maxMistakes: number
}

export interface QuizFootballChampionQuestion extends QuizChallengeBase {
  kind: 'footballChampion'
  competitionKey: FootballCompetitionKey
  competitionName: string
  seasonId: number
  seasonLabel: string
  datasetRevision: string
}

export interface QuizFootballScorelineQuestion extends QuizChallengeBase {
  kind: 'footballScoreline'
  competitionKey: FootballCompetitionKey
  matchId: number
  homeTeam: string
  awayTeam: string
  homeImagePath?: string | null
  awayImagePath?: string | null
  matchDate: string
  stage: string | null
  reveal: string
  datasetRevision: string
}

export interface QuizFootballCareerSpell {
  team: string
  imagePath?: string | null
  start: string | null
  end: string | null
  loan: boolean
  ellipsisBefore: boolean
}

export interface QuizFootballCareerPathQuestion extends QuizChallengeBase {
  kind: 'footballCareerPath'
  spells: QuizFootballCareerSpell[]
  // Typed answers: the player, and every quiz-pack player the search offers.
  answer: { key: string; label: string }
  players: Array<{ key: string; label: string }>
  datasetRevision: string
}

export interface QuizFootballChronologyQuestion extends QuizChallengeBase {
  kind: 'footballChronology'
  competitionKey: FootballCompetitionKey
  competitionName: string
  entries: Array<QuizChallengeChoice & { seasonId: number; year: number }>
  validKeys: string[]
  datasetRevision: string
}

export type QuizFootballGridClueKind = 'club' | 'nationalTeam' | 'competitionEdition'

export interface QuizFootballGridClue {
  key: string
  kind: QuizFootballGridClueKind
  label: string
}

export interface QuizFootballGridPlayer extends QuizChallengeChoice {
  aliases: string[]
}

export interface QuizFootballGridCell {
  key: string
  row: number
  column: number
  validKeys: string[]
  revealKey: string
  hintChoices: string[]
}

export interface QuizFootballPlayerGridQuestion extends QuizChallengeBase {
  kind: 'footballPlayerGrid'
  rows: QuizFootballGridClue[]
  columns: QuizFootballGridClue[]
  cells: QuizFootballGridCell[]
  players: QuizFootballGridPlayer[]
  datasetRevision: string
}

export interface FootballWordlePlayer {
  key: string
  label: string
  photoPath: string | null
  nationality: string | null
  position: string | null
  clubKey: string | null
  club: string | null
  clubImagePath: string | null
  league: string | null
  birthYear: number | null
  heightCm: number | null
  shirt: number | null
}

export interface QuizFootballWordleQuestion extends QuizChallengeBase {
  kind: 'footballWordle'
  targetKey: string
  players: FootballWordlePlayer[]
  maxGuesses: number
  datasetRevision: string
}

export interface QuizFootballLineupSlot {
  key: string
  name: string
  aliases: string[]
  photoPath: string | null
  shirt: number | null
  position: string | null
  // 0 keeper, 1 defence, 2 holding midfield, 3 midfield, 4 attacking midfield, 5 attack.
  line: number
}

export interface QuizFootballLineupQuestion extends QuizChallengeBase {
  kind: 'footballLineup'
  matchId: number
  competitionName: string
  stage: string | null
  matchDate: string
  homeTeam: string
  awayTeam: string
  homeImagePath: string | null
  awayImagePath: string | null
  scoreLabel: string
  side: 'home' | 'away'
  formation: string | null
  slots: QuizFootballLineupSlot[]
  datasetRevision: string
}

export interface QuizFootballTransferFact {
  key: string
  personName: string
  photoPath: string | null
  fromTeam: string
  toTeam: string
  fromImagePath: string | null
  toImagePath: string | null
  season: string | null
  fee: number
}

export interface QuizFootballTransferQuestion extends QuizChallengeBase {
  kind: 'footballTransfer'
  reference: QuizFootballTransferFact
  challenger: QuizFootballTransferFact
  datasetRevision: string
}

export type QuizChallengeQuestion =
  | QuizImageRevealQuestion
  | QuizConnectionsQuestion
  | QuizChronologyQuestion
  | QuizHigherLowerQuestion
  | QuizLibraryGridQuestion
  | QuizMovieChainQuestion
  | QuizLibraryleQuestion
  | QuizMysteryCareerQuestion
  | QuizLinkWallQuestion
  | QuizFootballChampionQuestion
  | QuizFootballScorelineQuestion
  | QuizFootballCareerPathQuestion
  | QuizFootballWordleQuestion
  | QuizFootballLineupQuestion
  | QuizFootballTransferQuestion
  | QuizFootballChronologyQuestion
  | QuizFootballPlayerGridQuestion

export type QuizPartyParticipants = 2 | 3 | 4 | 'teams'
export interface QuizPartyConfig {
  participants: QuizPartyParticipants
  kind: QuizKind
  scope: QuizConsumptionScope
  seed: number
}
export interface QuizPartyScore {
  label: string
  score: number
}
export interface QuizPartyTurn {
  question: number
  owner: number
  phase: 'owner' | 'steal' | 'reveal' | 'done'
}
export interface QuizPartySteal {
  side: number
  seconds: 5
  attempted: boolean
}
export interface QuizPartyResult {
  kind: QuizKind
  participants: string[]
  scores: QuizPartyScore[]
  winners: string[]
  questionCount: number
  scope: QuizConsumptionScope
  seed: number
}

export interface QuizSessionInput {
  kind: QuizKind
  score: number
  total: number
  bestStreak: number
  settings?: Record<string, unknown> | null // round options snapshot
}

export interface QuizSession {
  id: number
  kind: QuizKind
  score: number
  total: number
  bestStreak: number
  settings: Record<string, unknown> | null
  playedAt: string
}

export interface QuizHistory {
  recent: QuizSession[] // newest first
  best: QuizSession | null // policy-ranked solo best among rounds with total >= 5
  bestStreak: number // max streak across all sessions
  totalSessions: number
}

// ---- tournament mode (world-cup bracket over library entities) ----

export type TournamentFormat = 'knockout' | 'groups'
export interface TournamentGroupStanding {
  contender: number
  played: number
  wins: number
}
export interface TournamentGroupMatch {
  a: number
  b: number
  winner: number | null
}
export interface TournamentGroup {
  id: number
  contenders: number[]
  matches: TournamentGroupMatch[]
  standings: TournamentGroupStanding[]
}
export interface TournamentTiebreak {
  groupId: number
  contenders: number[]
  needed: 1 | 2
  places: Array<1 | 2>
}
export interface TournamentQualifier {
  contender: number
  groupId: number
  place: 1 | 2
}

// Where a tournament's contender pool comes from. The repo resolves each
// variant to a normalized TournamentEntry list; the renderer shuffles and
// caps it, so the repo always returns the whole matching set.
export type TournamentSource =
  | { kind: 'music'; scope: 'all' | 'liked' }
  | { kind: 'music'; scope: 'playlist' | 'artist' | 'album'; id: number }
  | { kind: 'themes'; filter?: QuizSongFilter | null }
  | { kind: 'characters'; mediaId?: number | null; statuses?: string[] | null }
  | { kind: 'media'; mediaType: MediaType; status?: string | null }
  | { kind: 'people'; role?: CreditRole | null } // null/omit = anyone with credits
  | { kind: 'list'; listId: number } // a custom list (any entity kind)

export type TournamentEntryKind = 'music' | 'theme' | 'media' | 'character' | 'person' | 'company'

// One contender, normalized across every source so the bracket UI is
// source-agnostic. Audio fields are null for image-only kinds.
export interface TournamentEntry {
  key: string // unique within a pool: '<entryKind>-<rowId>'
  entryKind: TournamentEntryKind
  name: string
  subtitle: string | null // artist / anime title / native name / release year
  imagePath: string | null // virtual-prefixed path for CoverImage
  audioPath: string | null // local playable path, resolvable via files.resolveUrl
  audioUrl: string | null // remote stream fallback (theme songs)
  // A saved theme video, shown while that side plays. Optional: entries in a
  // tournament saved before it existed have none.
  videoPath?: string | null
}

// HowLongToBeat play-time estimates for a game or VN, stored (all in minutes)
// under metadata.hltb by the HLTB lookup. `name` is the matched HLTB entry's
// title — shown when it differs from ours so a bad match is easy to spot.
export interface HltbTimes {
  id: number
  name: string
  main: number | null
  mainExtra: number | null
  completionist: number | null
  allStyles: number | null
  mainCount?: number
  mainExtraCount?: number
  completionistCount?: number
  allStylesCount?: number
}

// The Playtime tab's launcher panel in one invoke. `supported` is false off
// Windows (linking still works there; launching throws). exe_path deliberately
// rides here instead of MediaItem — the local_dir posture: machine-local state
// stays out of the shared media shape.
export interface GameLaunchOverview {
  supported: boolean
  exePath: string | null
  totalSeconds: number
  sessionCount: number
}

// ---- Emulation (emulation.ts) ----
// Emulators installed on this machine and the game files linked to library
// games. Platform and preset keys are frozen strings from @shared/emulation.

export interface EmulatorInfo {
  id: number
  presetKey: PresetKey
  name: string
  exePath: string
  exeExists: boolean
  corePath: string | null
  // The argument list a launch uses: the user's own when argsCustom, else the preset's.
  args: string[]
  argsCustom: boolean
  // Resolved folders (override, portable marker, then the preset's defaults).
  dataDir: string | null
  dataDirOverride: string | null
  screenshotDir: string | null
  screenshotDirOverride: string | null
  platforms: PlatformKey[]
  defaultFor: PlatformKey[]
  verified: boolean
}

export interface EmulatorUpdate {
  name?: string
  platforms?: PlatformKey[]
  args?: string[] | null // null = back to the preset's list
  corePath?: string | null
  dataDir?: string | null
  screenshotDir?: string | null
}

export interface GameRom {
  id: number
  mediaId: number
  romPath: string
  exists: boolean
  platform: PlatformKey
  // The emulator chosen for this file; null follows the platform default.
  emulatorId: number | null
  // Who will actually run it right now, after the default is applied.
  effectiveEmulatorId: number | null
  effectiveEmulatorName: string | null
  gameCode: string | null
  gameCodeSource: 'file' | 'manual' | null
  preferred: boolean
}

export interface GamePlayOptions {
  supported: boolean
  exePath: string | null
  // When the linked executable is itself a known emulator (linked before
  // game files existed), which one.
  exePreset: PresetKey | null
  roms: GameRom[]
}

export type GameLaunchChoice = { kind: 'native' } | { kind: 'rom'; romId: number }

// Games → Emulators "Find game files" (romScan.ts). Paths stay in main; a row
// is accepted by its id.
export interface RomScanRow {
  id: number
  fileName: string
  folder: string
  platform: PlatformKey
  gameCode: string | null
  candidates: { mediaId: number; title: string }[]
  suggestedMediaId: number | null
  alreadyLinked: boolean
}

export interface RomScanStatus {
  id: string
  state: 'scanning' | 'done' | 'cancelled' | 'error'
  scanned: number
  found: number
  message: string | null
  // The console the scan was limited to (a console page's scan); null for all.
  platform: PlatformKey | null
  results: RomScanRow[]
}

export interface RomScanAcceptResult {
  linked: number
  failed: string[]
}

// ---- GameBanana (gamebanana.ts) ----
// Mods browsed and installed from inside the app. Adult content never reaches
// these shapes: the parsers drop it (gamebananaCore.isSafeRow/isSafeProfile).

export type GbSort = 'downloads' | 'newest' | 'likes'

export interface GbGame {
  id: number
  name: string
  iconUrl: string | null
}

export interface GbModSummary {
  id: number
  name: string
  submitter: string | null
  category: string | null
  version: string | null
  likes: number
  views: number
  dateAdded: number | null // epoch seconds
  dateUpdated: number | null
  obsolete: boolean
  thumbUrl: string | null
  images: string[]
}

export interface GbModPage {
  page: number
  // The game's name as GameBanana gives it, read off the rows.
  gameName: string | null
  mods: GbModSummary[]
  total: number
  complete: boolean
}

export interface GbFile {
  id: number
  name: string
  size: number
  md5: string | null
  avClean: boolean
  description: string | null
  version: string | null
  dateAdded: number | null
  downloads: number
  archived: boolean
}

export interface GbModDetail {
  id: number
  name: string
  gameId: number | null
  submitter: string | null
  category: string | null
  version: string | null
  likes: number
  downloads: number
  dateUpdated: number | null
  dateModified: number | null
  summary: string | null
  body: string[] // plain paragraphs, never markup
  license: string | null
  images: string[]
  files: GbFile[]
  profileUrl: string
}

export interface GbLink {
  gameId: number
  profileUrl: string
}

// Where a game's mods can go: one row per linked game file whose emulator
// NaviHUB knows how to install into (mods.ts).
export interface ModTarget {
  romId: number
  romName: string
  platform: PlatformKey
  gameCode: string | null
  emulatorId: number | null
  emulatorName: string | null
  presetKey: PresetKey | null
  dataDir: string | null
  // Why installing is not possible here, or null when it is.
  blocked: string | null
}

export interface ModInstallInfo {
  id: number
  gbModId: number
  gbFileId: number
  name: string
  version: string | null
  emulatorName: string | null
  kind: 'folder' | 'files'
  // The folder the mod lives in while enabled (or its loose files' folder).
  location: string
  enabled: boolean
  installedAt: string
  fileCount: number
  sourceUpdatedAt: number | null
}

export interface ModJobPlan {
  destination: string
  fileCount: number
  variants: { index: number; label: string }[]
}

export interface ModJobStatus {
  id: string
  state: 'downloading' | 'extracting' | 'awaiting' | 'installing' | 'done' | 'cancelled' | 'error'
  mediaId: number
  modName: string
  fileName: string
  bytes: number
  totalBytes: number
  message: string | null
  plan: ModJobPlan | null
  installId: number | null
}

export interface ModRemoveResult {
  removed: number
  // Files left in place because they changed after install or are not ours.
  kept: string[]
}

// Tracked playtime grouped by console and by emulator preset.
export interface EmulationStats {
  byPlatform: { platform: PlatformKey; seconds: number; sessions: number; games: number }[]
  byEmulator: { presetKey: PresetKey; seconds: number; sessions: number }[]
}

// The tracked-session poll (gameLaunch.ts). Terminal states persist until the
// next launch so the renderer can stop polling and still show the outcome.
// elapsedSec is wall clock computed at poll time. On 'ended': durationSec is
// set, and either discarded (under the minimum — no row written) or
// progressDelta (whole hours/minutes added to media_item.progress).
export interface GameLaunchStatus {
  id: string
  state: 'running' | 'ended' | 'error'
  mediaId: number
  mediaType: string // 'game' | 'visual_novel' — picks the progress unit label
  title: string
  startedAt: string
  elapsedSec: number
  durationSec: number | null
  discarded: boolean
  progressDelta: number | null
  message: string | null
  // Emulated sessions: true while the screenshot folder is being read after
  // exit, then how many screenshots the session produced (0 when none or not
  // an emulator).
  shotsPending: boolean
  screenshotCount: number
}

// ---- Achievements ----
// Tracking is opt-in per title and only offered for games that have (or once
// had) a linked executable. Steam titles are tracked by reading the unlock
// files cracked games' Steam emulators write; retro titles through a
// RetroAchievements account. 'steam' | 'ra' and 'emu' | 'ra' | 'manual' are
// stored in the DB — frozen key strings.

export type AchievementProvider = 'steam' | 'ra'
export type AchievementUnlockSource = 'emu' | 'ra' | 'manual'
export type AchievementRarity = 'common' | 'uncommon' | 'rare' | 'ultra-rare'
// Frozen keys (achievement.name_status). 'manual': swapped by the user, so
// only an exact source (the Steam Web API, RA) renames it again.
export type AchievementNameStatus = 'ok' | 'manual'

export interface AchievementRow {
  id: number
  apiName: string
  name: string
  description: string | null
  hidden: boolean
  iconPath: string | null // media/… relative, unlocked art
  iconGrayPath: string | null // media/… relative, locked art
  points: number | null // RA only — Steam has no score, and none is invented
  globalPct: number | null
  rarity: AchievementRarity | null // derived main-side from globalPct
  unlockedAt: string | null // null = locked
  unlockSource: AchievementUnlockSource | null
  nameStatus: AchievementNameStatus
  // The emulator's counter for a locked achievement ("820 / 2000").
  progress: { current: number; max: number } | null
  // The DLC section (achievement_group) it was put in; null = base game.
  groupId: number | null
}

// Where a tracked set's list last came from (achievement_game.schema_source, a
// frozen stored value): the crack's own steam_settings file, Steam's keyless
// GetGameAchievements, the keyed Web API, the public community page (names
// paired by rank), or RetroAchievements. NULL on sets fetched before it was kept.
export type AchievementSchemaSource = 'local' | 'public-api' | 'webapi' | 'community' | 'ra'

export interface AchievementTracking {
  provider: AchievementProvider
  providerGameId: string // Steam appid, or RA game id
  schemaFetchedAt: string | null
  schemaSource: AchievementSchemaSource | null
}

export interface AchievementSummary {
  unlocked: number
  total: number
  points: number | null // earned RA points; null for Steam sets
}

// The detail tab in one invoke. `eligible` is the exe-linked-now-or-ever rule;
// when it is false the tab explains that instead of offering setup.
export interface AchievementListPayload {
  eligible: boolean
  tracking: AchievementTracking | null
  summary: AchievementSummary
  achievements: AchievementRow[]
  // DLC sections the user named, in display order, with their own counts.
  groups: AchievementGroup[]
  // Likely DLC runs at the end of the provider's list, offered for naming.
  // Empty once the user has grouped anything.
  groupSuggestions: AchievementGroupSuggestion[]
}

// A named DLC section of a set ("Hearts of Stone"). Steam's list has no DLC
// field, so the name is always the user's.
export interface AchievementGroup {
  id: number
  name: string
  total: number
  unlocked: number
}

// A run at the end of the provider's list whose api names share a prefix
// nothing earlier uses (The Witcher 3's EP1_*, then EP2_*).
export interface AchievementGroupSuggestion {
  key: string // the shared prefix, "EP1"
  achievementIds: number[]
  sample: string[] // the first few display names, to recognise the DLC by
}

// A title's Steam appid guess for the setup dialog. `exact` marks the appid
// already stored on a Steam-imported row, which needs no confirmation.
export interface SteamAppCandidate {
  appid: string
  name: string
  coverUrl: string | null
  exact: boolean
}

export interface RaGameCandidate {
  gameId: string
  title: string
  consoleName: string | null
  iconUrl: string | null
}

export interface AchievementSetupResult {
  total: number
  unlocked: number // includes anything a retroactive emulator sweep found
  importedFromFiles: number
  filesFound: number
  // Where the Steam list came from — the crack's own steam_settings file,
  // Steam's keyless list, the Web API (only with a key), or the public
  // community page. Absent for RA.
  schemaSource?: Exclude<AchievementSchemaSource, 'ra'>
  // Community-page achievements that could not be paired with an api name and
  // were dropped (they cannot be tracked without one).
  unmatched?: number
}

// Read straight off an emulator sweep: files read, unlocks added, phantom
// unlocks withdrawn because the files now mark them not earned.
export interface AchievementEmuImport {
  found: number
  imported: number
  removed: number
  emus: string[]
}

// What one-click Goldberg setup sees in a game folder (achievements:goldbergState).
export interface GoldbergState {
  // The folder holding the emulator's DLL: the game's steam_api64.dll /
  // steam_api.dll, or a Goldberg loader beside Valve's (version.dll,
  // steamclient64.dll, ...; emuScan.LOADER_DLLS).
  gameDir: string | null
  dllName: string | null
  // 'goldberg': that DLL is Goldberg/GSE. 'other': some other crack or the
  // real Steam DLL, which must be swapped first. 'none': no DLL was found.
  emulator: 'goldberg' | 'other' | 'none'
  // Where the achievement list lives or will be written.
  settingsDir: string | null
  list: 'missing' | 'incomplete' | 'complete'
  missing: number
  total: number
  // NaviHUB wrote the list here and can put the original back.
  canRestore: boolean
}

// The pre-launch check for a Steam-tracked game run through a Goldberg-family
// emulator. That emulator silently drops any unlock for an achievement missing
// from steam_settings/achievements.json, so a missing or partial list means
// achievements earned this session are lost for good.
export interface AchievementLaunchCheck {
  problem: 'missing' | 'incomplete'
  // Achievements in the tracked set that the game folder's list lacks.
  missing: number
  total: number
  // The steam_settings folder that was found (incomplete) or expected (missing).
  dir: string | null
}

// The tracking check (achievements:health): a read-only look at the game
// folder and every save file the emulator table names, turned into one
// verdict the user can act on. Three honest states for a tracked game:
// 'confirmed' (a save file exists and reads), 'unproven' (everything needed
// is in place but nothing has been saved yet — a session without unlocks is
// normal), 'cannot-record' (something blocks saving). 'untracked' is the
// setup case.
export type AchievementHealthState = 'confirmed' | 'unproven' | 'cannot-record' | 'untracked'
export type AchievementHealthReason =
  | 'saving' // a save file reads
  | 'save-stale' // an old save file, and the folder shows no working emulator
  | 'waiting' // emulator and list in place, no save file yet
  | 'ra' // RetroAchievements, credentials present
  | 'not-tracked'
  | 'no-exe'
  | 'folder-missing' // the linked exe's folder is gone or unreadable
  | 'no-achievements' // tracked, but the set is empty
  | 'no-steam-emulator' // no Steam emulator in the game folder
  | 'unknown-steam-dll' // a steam_api DLL NaviHUB does not recognise
  | 'other-platform' // an Epic / GOG / Ubisoft / EA / GFWL release
  | 'list-missing'
  | 'list-incomplete'
  | 'save-unreadable'
  | 'ra-credentials'
export type AchievementHealthAction =
  | 'setup'
  | 'writeList'
  | 'readSaves'
  | 'changeLink'
  | 'markSeveral'
  | 'openFolder'
  | 'openKeys'
  | 'refetch'
  | 'playtimeTab'
  | 'emulatorReleases'

// A file in the game folder that names the release's crack or platform
// (achievementHealthCore.CRACK_MARKERS).
export interface AchievementCrackHit {
  id: string
  label: string
  platform: 'steam' | 'epic' | 'gog' | 'ubisoft' | 'ea' | 'gfwl' | 'none'
  // NaviHUB reads the achievements this crack saves.
  readable: boolean
  file: string // full path
  note: string
}

export interface AchievementSaveFile {
  emu: string
  path: string
  status: 'missing' | 'unreadable' | 'unparsable' | 'empty' | 'ok'
  error: string | null // the OS error code for 'unreadable'
  sizeBytes: number | null
  modifiedAt: string | null // UTC ISO
  earned: number
}

export interface AchievementHealth {
  state: AchievementHealthState
  reason: AchievementHealthReason
  headline: string
  detail: string
  steps: string[]
  primary: AchievementHealthAction | null
  actions: AchievementHealthAction[]
  provider: AchievementProvider | null
  providerGameId: string | null
  total: number
  earned: number
  exeDir: string | null
  // The folder the emulator DLL sits in, or the exe folder; Open folder opens it.
  gameDir: string | null
  folderFiles: { dir: string; name: string; isDir: boolean; sizeBytes: number | null }[]
  cracks: AchievementCrackHit[]
  emulator: GoldbergState | null
  saveFiles: AchievementSaveFile[]
  lastSession: { startedAt: string; endedAt: string } | null
  lastUnlockAt: string | null
  // An untracked title's likely route, from steam_appid.txt or an emulated launch.
  suggestion: { provider: AchievementProvider; gameId: string | null; why: string } | null
  // Everything above as plain text, for Copy report.
  report: string
}

// One unlock as it happened, for the popup + the global feed.
export interface AchievementUnlockEvent {
  seq: number
  achievementId: number
  mediaId: number
  mediaTitle: string
  // VNs are trackable too, so every link out of a feed row has to resolve the
  // type rather than assume /games.
  mediaType: MediaType
  name: string
  description: string | null
  iconPath: string | null
  rarity: AchievementRarity | null
  globalPct: number | null // share of players with it, when the provider reports one
  points: number | null
  unlockedAt: string
}

// Polled while a game session runs (achievementWatcher.ts). The renderer fires
// its in-app toast off `recent`, deduped by seq, and the in-game overlay window
// (achPopup.ts → #/achpop) polls the same object for its Xbox-style cards.
// `test`/`testId` carry the "Test popup & sound" request from the Achievements
// page: the overlay renders ONE fake card per testId (the main window's toast
// hook deliberately ignores them); main drops the pair after a short TTL.
export interface AchievementWatchStatus {
  running: boolean
  mediaId: number | null
  provider: AchievementProvider | null
  seq: number
  recent: AchievementUnlockEvent[]
  message: string | null
  test?: AchievementUnlockEvent | null
  testId?: number
}

export interface AchievementGameProgress {
  mediaId: number
  title: string
  mediaType: MediaType
  coverPath: string | null
  provider: AchievementProvider
  unlocked: number
  total: number
  lastUnlockedAt: string | null // UTC, newest unlock in the set
}

export interface AchievementsOverview {
  recent: AchievementUnlockEvent[]
  games: AchievementGameProgress[]
  rarest: AchievementUnlockEvent[]
  totals: { unlocked: number; total: number; games: number }
}

// A game playable from the app (Installed page): exe linked right now.
export interface InstalledGame {
  mediaId: number
  title: string
  mediaType: MediaType
  coverPath: string | null
  exePath: string | null
  // The console of its preferred (or only) linked game file; null for PC games.
  platform: PlatformKey | null
  totalSeconds: number
  lastPlayedAt: string | null
  lastSessionSeconds: number | null
  achievements: { unlocked: number; total: number } | null
}

// One row of a voice actor's filmography (powers the VA -> anime page)
export interface PersonCredit {
  creditId: number
  media: MediaItem
  character: Character | null
  role: CreditRole
  language: string | null
  roleNote: string | null
  // The character's place in the title's cast list (AniList orders it by role,
  // then by how many users favourited the character) and that cast's size —
  // together, how prominent the role is. Null when the cast is unordered.
  castPosition: number | null
  castSize: number
}

// Someone who shares acted/voiced titles with a person: the same role and dub
// language on the same title, counted per title.
export interface PersonCostar {
  person: Person
  shared: number
}

// Someone credited on crew for several of one company's works in the library,
// with their roles there, most frequent first.
export interface CompanyCollaborator {
  person: Person
  shared: number
  roles: string[]
}

// One creator in a role-scoped directory (the Mangaka page): their works of
// one media type in the library, a few covers, and how many the user has read.
export type PersonDirectorySort = 'works' | 'read' | 'score' | 'name'

export interface PersonDirectoryQuery {
  role: CreditRole
  mediaType: MediaType
  // Statuses that count a title as read (the type's in-progress and completed
  // names, which the user can rename); progress or a re-read also counts.
  readStatuses: string[]
}

export interface PersonDirectoryWork {
  id: number
  title: string
  coverPath: string | null
  read: boolean
}

export interface PersonDirectoryEntry {
  person: Person
  works: number
  readWorks: number
  // The user's mean score across their scored works; null when none is scored.
  meanScore: number | null
  // Read titles first, then the user's highest scored, at most three.
  covers: PersonDirectoryWork[]
}

// The Studios directory: companies linked to one media type's titles, shown
// through those titles' covers (AniList has no studio logos).
export interface CompanyDirectoryQuery {
  mediaType: MediaType
  // Statuses that count a title as watched, as for PersonDirectoryQuery.
  readStatuses: string[]
}

export interface CompanyDirectoryEntry {
  company: Company
  works: number
  readWorks: number
  meanScore: number | null
  // Watched titles first, then the user's highest scored, at most three.
  covers: PersonDirectoryWork[]
}

// A character's appearance in one work, with everyone who voiced them there
// (a character can have multiple VAs in the same show, e.g. young/adult).
export interface CharacterAppearance {
  media: MediaItem
  voices: { creditId: number; person: Person; language: string | null }[]
}

export type SettingsMap = Record<string, string>

// Settings → Backup & about: the running build and where it keeps things.
export interface AppAbout {
  version: string
  electron: string
  chrome: string
  node: string
  platform: string
  arch: string
  dataFolder: string
  logFolder: string
}

// Settings folder fields: whether a saved path is still a usable folder.
export interface FolderStatus {
  exists: boolean
  isDirectory: boolean
  writable: boolean
}

// Settings → Accounts & keys "Test": one cheap, quota-free request with the
// SAVED key. `message` never contains the key.
export interface KeyTestResult {
  ok: boolean
  message: string
}

export interface SecretStorageState {
  available: boolean
  backend: string
  protection: 'secure' | 'weak' | 'unavailable'
  configured: Record<string, boolean>
  unreadable: string[]
}

// ---- External import (AniList for anime, TMDB for movies) ----
// One result shape covers both sources. For movies, `native` is the original
// title, `format` is e.g. "Movie", and `episodes` is left null.
// `id` is a string for sources with non-numeric ids (Open Library "OL…W").
// The offline games catalog's install state (gamesCatalog.ts).
export interface GamesCatalogStatus {
  installed: boolean
  gameCount: number
  snapshot: string | null // dataset date, e.g. '2026-06-27'
}

export interface ImportSearchResult {
  id: number | string
  title: string
  native: string | null
  year: number | null
  format: string | null
  episodes: number | null
  coverUrl: string | null
}

export interface ImportSummary {
  mediaId: number
  title: string
  studios: number
  cast: number
  staff: number
  created: boolean
}

// One edition of a book as Hardcover lists it (the edition picker), and the
// one the user chose to read (book_edition): its pages become the progress total.
export interface BookEdition {
  id: number
  title: string | null
  format: string | null
  readingFormat: string | null
  pages: number | null
  releaseDate: string | null
  isbn13: string | null
  isbn10: string | null
  audioSeconds: number | null
  publisher: string | null
  language: string | null
  coverUrl: string | null
}

export interface ChosenBookEdition {
  edition: BookEdition
  chosenAt: string
}

// Back-compat aliases (the AniList client predates the generic names).
export type AniListSearchResult = ImportSearchResult
export type AniListImportSummary = ImportSummary

// ---- Bulk import (/bulk) ----
// Sort/filter vocabulary lives in @shared/bulkImport.ts (BULK_SOURCES); these
// are the wire shapes. Preview returns the resolved top-N list; the renderer
// sends back the SELECTION to import, so what you saw is what runs.
export interface BulkListParams {
  source: import('./bulkImport').BulkSourceKey
  sort: string
  count: number
  yearFrom?: number | null
  yearTo?: number | null
  genre?: string | null
  // Anime only: AniList season filter (winter|spring|summer|fall + year).
  season?: string | null
  seasonYear?: number | null
  // AniList only: a format key and country code from @shared/bulkImport.
  format?: string | null
  country?: string | null
  // AniList sort 'list': whose list to read.
  username?: string | null
}

// Preview returns only titles NOT already in the library — the crawl skips
// owned rows without counting them, so a top-100 preview is always 100 new
// titles (or fewer only when the source list itself runs dry).
export interface BulkPreviewItem {
  sourceId: number
  title: string
  year: number | null
  coverUrl: string | null
  // Source-native community score on its own scale (AniList 0-100, VNDB 10-100,
  // TMDB 0-10, catalog Metacritic 0-100 or RAWG 0-5 depending on sort, Hardcover 0-5).
  score: number | null
  // AniList user-list previews only: the entry's own tracking (AniList status
  // enum, 0-10 score, progress), mapped to local statuses by the renderer.
  list?: { status: string; score: number | null; progress: number }
}

// Personal tracking carried by a user-list import, already mapped to this
// app's status names by the renderer (which owns the per-type status lists).
export interface BulkTracking {
  status: string | null
  score: number | null
  progress: number
}

export interface BulkStartPayload {
  source: import('./bulkImport').BulkSourceKey
  items: { sourceId: number; title: string; tracking?: BulkTracking }[]
}

export interface BulkRunStatus {
  id: number
  state: 'idle' | 'running' | 'done' | 'cancelled' | 'error'
  label: string
  done: number
  total: number
  imported: number
  skipped: number
  failed: number
  // Current title while running; the failure/resume hint on 'error'.
  message: string | null
  // Named so the failed titles can be retried as one run.
  failures: { sourceId: number; title: string; error: string }[]
  // Titles this run created that an undo could still remove.
  undoable: number
}

// ---- Library Refresh (selectable-aspect bulk re-import) ----

export interface RefreshPreview {
  total: number // titles the run would touch
  // Rows of the chosen types no importer can serve (legacy IGDB games, catalog
  // games while the catalog is not installed), reported rather than dropped.
  unsupported: number
  // Rough run time from per-source request costs; a guide, not a promise.
  estimateSeconds: number
}

export interface RefreshRunStatus {
  id: number
  state: 'idle' | 'running' | 'done' | 'cancelled' | 'error'
  label: string
  done: number
  total: number
  refreshed: number
  skipped: number
  failed: number
  // Current title while running; the bail-out hint on 'error'.
  message: string | null
  // Named so the failed titles can be retried as one run rather than re-running 400.
  failures: { id: number; title: string; error: string }[]
}

// ---- Games catalog v2: links, upgrade ----
// One catalog work as the renderer sees it (search hits, review candidates,
// the Links panel).
export interface GameWorkSummary {
  workId: number
  title: string
  titleJa: string | null
  year: number | null
  platforms: string[]
  coverUrl: string | null
}

// A library game whose catalog work the upgrade could not decide.
export interface GameUpgradeReview {
  mediaId: number
  title: string
  year: number | null
  candidates: GameWorkSummary[]
}

// The dry run shown before the upgrade writes anything.
export interface GameUpgradePlan {
  snapshot: string | null
  total: number
  // Already tied to a work (catalog row or an earlier link).
  linked: number
  // Will be linked by an id chain or a unique exact title.
  autoLinks: number
  // Needs the user's pick; then the next run includes it.
  review: GameUpgradeReview[]
  unmatched: number
  // Linked games still to enrich in this run (cover, platforms, cast).
  toUpgrade: number
}

export interface GameUpgradeStatus {
  id: number
  state: 'idle' | 'running' | 'done' | 'cancelled' | 'error'
  done: number
  total: number
  upgraded: number
  failed: number
  message: string | null
  failures: { id: number; title: string; error: string }[]
}

// The Links panel on a game's detail page.
export interface GameLinksState {
  catalogInstalled: boolean
  links: ExternalLink[]
  work: GameWorkSummary | null
  // The user said this game has no such entry (manual unlink).
  unlinked: ExternalLinkSource[]
  // The franchise wiki that supplements the cast (wikiCast.ts): its name and
  // the character category it reads, null until a read finds one. Absent when
  // no wiki covers the game or the user turned it off.
  wiki: { label: string; category: string | null } | null
  covers: { url: string; region: string | null; platform: string | null }[]
}

export interface BangumiCandidate {
  id: number
  name: string
  date: string | null
  coverUrl: string | null
}

export interface GameCastResult {
  linked: boolean
  cast: number
  staff: number
  relations: number
}

// ---- Japanese learning ----
// Standalone section: courses → lessons → cards. A lesson is 'grammar'
// (body = explanation text, cards = example sentences), 'vocab' (cards =
// vocabulary entries) or 'kanji' (cards = characters with on/kun readings).
// Cards carry their SRS scheduling state (src/shared/srs.ts); only cards from
// lessons marked learned surface in reviews and quizzes.

export type JpLessonKind = 'grammar' | 'vocab' | 'kanji'

export type SrsGrade = 'again' | 'hard' | 'good' | 'easy'

export type SrsStatus = 'new' | 'learning' | 'review'

export interface JpCourse {
  id: number
  title: string
  description: string | null
  level: string | null // display label, e.g. "N5", "N4–N3"
  difficulty: number | null // recommended study-order step (1 = start here)
  sortOrder: number
  // Frozen key of the built-in pack this course came from; null when user-made.
  seedKey: string | null
  createdAt: string
  updatedAt: string
}

export interface JpCourseSummary extends JpCourse {
  lessonCount: number
  learnedLessonCount: number
  cardCount: number
}

export interface JpLesson {
  id: number
  courseId: number
  kind: JpLessonKind
  title: string
  body: string | null
  sortOrder: number
  learned: boolean
  learnedAt: string | null
  // The frozen built-in key (`n5.07`), or null for the user's own lessons.
  // The lesson page's "Practice this" links read it (@shared/japanese/lessonPractice.ts).
  seedKey: string | null
}

// The fast lane (@shared/japanese/fastLane.ts): how many new cards a
// japanese:markCardKnown / markLessonKnown call took out of the new pile.
export interface JpMarkKnownResult {
  marked: number
}

export interface JpLessonSummary extends JpLesson {
  cardCount: number
}

export interface JpCourseDetail extends JpCourse {
  lessons: JpLessonSummary[]
}

export interface JpCard {
  id: number
  lessonId: number
  sortOrder: number
  front: string // vocab: term (kanji/kana) · grammar: JP sentence · kanji: character
  reading: string | null // kana reading of `front` (kanji: primary reading)
  back: string // vocab: meaning · grammar: translation · kanji: meaning
  pos: string | null // part of speech (vocab only)
  notes: string | null
  exampleJp: string | null // kanji cards use example_* for an example word
  exampleReading: string | null
  exampleEn: string | null
  onyomi: string | null // kanji cards: on'yomi, comma-separated
  kunyomi: string | null // kanji cards: kun'yomi, comma-separated
  sourceMediaId: number | null // mined cards: the manga/VN/anime it came from
  audioPath: string | null // sentence audio clipped from a video ("jpaudio/mining/…")
  imagePath: string | null // the frame it was mined on ("media/mining/…")
  // Resolved from source_media_id at read time (LEFT JOIN; null if the media
  // item was deleted). Read-only — never part of JpCardInput.
  sourceTitle: string | null
  sourceMediaType: MediaType | null
  sourceCoverPath: string | null
  // SRS state (read-only outside submitReview)
  status: SrsStatus
  learningStep: number
  dueAt: string | null
  intervalDays: number
  ease: number // legacy SM-2 value; FSRS schedules from stability/difficulty
  reps: number
  lapses: number
  lastReviewedAt: string | null
  // FSRS memory state (src/shared/srs.ts); null until the first answer
  stability: number | null
  difficulty: number | null
}

export interface JpLessonDetail extends JpLesson {
  courseTitle: string
  cards: JpCard[]
}

export interface JpCourseInput {
  title: string
  description?: string | null
  level?: string | null
  difficulty?: number | null
}

export interface JpCardInput {
  front: string
  reading?: string | null
  back: string
  pos?: string | null
  notes?: string | null
  exampleJp?: string | null
  exampleReading?: string | null
  exampleEn?: string | null
  onyomi?: string | null
  kunyomi?: string | null
  sourceMediaId?: number | null
  audioPath?: string | null
  imagePath?: string | null
}

export interface JpLessonInput {
  courseId: number
  kind: JpLessonKind // required on create; immutable afterwards
  title: string
  body?: string | null
  cards?: JpCardInput[] // inserted with the lesson in one transaction
}

// A review session's queue: cards already in rotation that are due, plus up to
// `newLimit` not-yet-introduced cards (both from learned lessons only).
// A queued card plus its lesson's kind/title — the typed-review mode derives a
// grammar cloze target from the lesson title (@shared/cloze).
export interface JpReviewCard extends JpCard {
  lessonKind: JpLessonKind
  lessonTitle: string
  // Which schedule this review answers (@shared/japanese/reviewDirections).
  // For an extra direction the SRS fields are that direction's, not the card's.
  direction: JpReviewDirection
}

export interface JpReviewQueue {
  due: JpReviewCard[]
  fresh: JpReviewCard[]
}

// A card that keeps lapsing (jp_card.lapses >= LEECH_LAPSES). Read-time only —
// no leech table exists.
export interface JpLeech {
  id: number
  front: string
  reading: string | null
  back: string
  lapses: number
  agains: number // Again grades since the last reset (learning-step misses)
  difficulty: number | null // FSRS difficulty, 1-10
  status: SrsStatus
  intervalDays: number
  lessonId: number
  lessonTitle: string
  courseId: number
  courseTitle: string
}

// ---- Roadmap ----
// The study path: seeded courses in difficulty (step) order, everything else
// (mined inbox, prep decks, core decks, user courses) unscheduled.

export interface JpRoadmapCourse extends JpCourseSummary {
  seenCardCount: number // cards past 'new'
  dueCardCount: number // same due definition as stats()
}

// Built-in course rows the content sync leaves alone (japaneseSeedSync.ts).
export interface JpBuiltInStatus {
  // Edited by the user, or seeded from an older text before the sync existed.
  edited: number
  // Lessons/cards missing when keys were first assigned (deleted, or added to
  // the course after this library seeded it). The user's later deletions are
  // not counted: those stay deleted.
  missing: number
}

// What the one-time key backfill held back, by plain counts (no hashing), for
// the Today banner: a deliberate later edit never shows up here.
export interface JpBuiltInHeldBack {
  // Backfill tombstones: built-in lessons/cards missing when keys were assigned.
  missing: number
  // Built-in rows the backfill could not trust (older text, or a pre-key edit).
  older: number
}

// A deck track beside the course path (@shared/japanese/pathTracks.ts):
// cards built so far against the target the cleared courses set.
export interface JpPathTrack {
  built: number // cards in the track's decks
  target: number
  decks: number
  // First unlearned lesson in the track's decks, oldest deck first.
  nextLesson: { id: number; title: string; courseId: number; courseTitle: string } | null
}

export interface JpRoadmap {
  steps: JpRoadmapCourse[]
  unscheduled: JpRoadmapCourse[]
  tracks: { words: JpPathTrack; kanji: JpPathTrack }
  frontierCourseId: number | null // first step course with lessons left
  nextLesson: {
    id: number
    title: string
    kind: JpLessonKind
    courseId: number
    courseTitle: string
  } | null
}

// What submitReview reports back — enough for the UI to show the outcome.
export interface JpReviewOutcome {
  cardId: number
  status: SrsStatus
  intervalDays: number
  dueAt: string
  // The scheduler state main persisted, so a requeued learning step continues
  // from exactly what was written rather than a renderer-side recomputation.
  state: SrsState
}

// Narrows the multiple-choice quiz pool. Omit/null = unfiltered.
export interface JpQuizScope {
  courseId?: number | null
  kind?: JpLessonKind | null
}

// One quizzable item: a card flattened with its lesson context.
export interface JpQuizItem extends JpCard {
  lessonKind: JpLessonKind
  lessonTitle: string
}

// Pool for the end-of-lesson self-check quiz: the lesson's own cards plus
// distractor cards drawn from the SAME course's other lessons (any learned
// state — the check runs BEFORE the lesson is marked learned).
export interface JpLessonQuizPool {
  items: JpQuizItem[]
  distractors: JpQuizItem[]
}

export interface JpStats {
  dueCount: number // recognition and enabled extra directions
  newAvailableCount: number // new WORDS only — what holds the next lesson
  newDirectionCount: number // unlocked review directions not yet started
  learnedLessons: number
  totalLessons: number
  totalCards: number
  reviewsToday: number
  // Cards whose FIRST jp_review_log row is today (localtime) — the honest
  // "new cards introduced today" count. Ghost answers write no log rows, so
  // they can't inflate it.
  introducedToday: number
}

export type JpTutorSkill =
  | 'recall'
  | 'sound'
  | 'listening'
  | 'reading'
  | 'output'
  | 'curriculum'
  | 'kana'
  | 'lesson'

export interface JpTutorTaskRecord {
  key: string
  skill: JpTutorSkill
  title: string
  plannedMinutes: number
  complete: boolean
  evidence: string
  score: number | null
}

export interface JpTutorErrorInput {
  day: string
  skill: JpTutorSkill
  label: string
  detail: string
  sourceKind?: QuizKind | 'manual' | null
  sourceSessionId?: number | null
  score?: number | null
  threshold?: number | null
}

export interface JpTutorDebriefInput {
  day: string
  phaseId: string
  startedAt: string
  endedAt: string
  plannedMinutes: number
  completedMinutes: number
  completedBlocks: number
  totalBlocks: number
  strongest: string | null
  tomorrowFocus: string
  tasks: JpTutorTaskRecord[]
  errors: JpTutorErrorInput[]
}

export interface JpTutorDay extends Omit<JpTutorDebriefInput, 'errors'> {
  id: number
  createdAt: string
  updatedAt: string
}

export interface JpTutorError {
  id: number
  day: string
  skill: JpTutorSkill
  label: string
  detail: string
  sourceKind: QuizKind | 'manual' | null
  sourceSessionId: number | null
  score: number | null
  threshold: number | null
  createdAt: string
  resolvedAt: string | null
}

// Everything the Japanese stats page needs in one invoke: review history off
// jp_review_log (heatmap, streaks, grade breakdown) + the due forecast off
// jp_card.due_at. Days are local-calendar 'YYYY-MM-DD' strings.
export interface JpStatsDetail {
  reviewsPerDay: { day: string; count: number }[] // last 365 days, sparse
  streak: { current: number; longest: number }
  gradeCounts: Record<SrsGrade, number>
  totalReviews: number
  firstReviewAt: string | null // UTC timestamp of the earliest log row
  dueForecast: { day: string; due: number }[] // next 30 days; overdue folds into today
  // True retention: Anki's default counts Hard as a pass (lenient); the strict
  // number is Good/Easy only. null until any reviews exist in the window.
  // Mature-only retention is NOT computable honestly — the log doesn't record
  // the card's pre-review status (upgrade path: a flagged column, not taken).
  retention: {
    strict: number | null
    lenient: number | null
    strict30: number | null
    lenient30: number | null
  }
  // The "N hours of Japanese" retrospective, derived passively — never a
  // manually-logged number (the AJATT lesson).
  journey: {
    distinctCardsReviewed: number
    wordsMined: number
    lessonsLearned: number
    chaptersRead: number
    quizRounds: number
  }
  // Mined cards grouped by the title they were captured from, biggest first.
  // title falls back to 'Unknown' for a source that has since been deleted.
  miningSources: { mediaId: number; title: string; mediaType: MediaType | null; count: number }[]
}

// Ghost reviews: a lapsed review-state card echoes into future sessions until
// answered correctly GHOST_STEPS times (independent of its real SM-2 state).
export interface JpGhostCard extends JpReviewCard {
  ghostRemaining: number
}
export interface JpGhostOutcome {
  remaining: number
  dissolved: boolean
}

// "You may be confusing X with Y": static overlap analysis over lapsing cards
// (same reading / shared kanji / similar components).
export interface JpConfusableCardRef {
  id: number
  front: string
  reading: string | null
  back: string
  lapses: number
}
export interface JpConfusablePair {
  a: JpConfusableCardRef
  b: JpConfusableCardRef
  reasons: ('reading' | 'kanji' | 'components')[]
}

// ---- i+1 sentence feed ----
export interface JpFeedRequest {
  includeLearning: boolean // count learning-tier cards as known
  unknowns: 0 | 1 // 0 = pure reading flood, 1 = exactly one new word
  limit?: number
}
export interface JpFeedItem {
  sentenceId: number
  jp: string
  en: string
  audioPath: string | null
  attribution: string | null
  unknownWord: string | null // base form; null in flood mode
  unknownSurface: string | null // as it appears in jp — the highlight target
  unknownTier: 'unknown' | 'unstarted' | 'learning' | null
  unknownRank: number | null // corpus frequency rank when available
}
export interface JpFeed {
  items: JpFeedItem[]
  scanned: number // sentences considered in the coarse pass
  eligible: number // sentences surviving the exact pass
  builtAt: string
  fromCache: boolean
}

// The auto-created capture target for mined words (course "Mining inbox" →
// vocab lesson "Mined words", created learned so cards enter SRS immediately).
export interface JpMiningInbox {
  courseId: number
  lessonId: number
}

// ---- Offline Japanese dictionaries (Yomitan format) ----
// Imported Yomitan dictionary zips (JMdict, KANJIDIC, pitch accent, DOJG, …)
// live in a separate userData/dictionaries.db. Every lookup stays offline, and
// the three surfaces (dictionary page, mining autofill, manga-reader panel)
// consume the same DictEntry shape.

// A Yomitan structured-content node tree: a plain string, an array of nodes, or
// an HTML-ish element object. Kept loose because dictionaries nest arbitrarily.
export type StructuredNode =
  | string
  | StructuredNode[]
  | {
      tag: string
      content?: StructuredNode
      style?: Record<string, unknown>
      href?: string
      lang?: string
      // Other Yomitan attributes (data, colSpan, …) are ignored by our renderer.
      [k: string]: unknown
    }

// One glossary item as stored in a term bank: a bare string, a structured tree,
// a tagged text node, or an image (images are not rendered).
export type GlossaryItem =
  | string
  | { type: 'structured-content'; content: StructuredNode }
  | { type: 'text'; text: string }
  | { type: 'image'; [k: string]: unknown }

// A single dictionary's definition of one term.
export interface DictDef {
  dictId: number
  dictTitle: string
  tags: string[] // resolved definition tags (e.g. "noun", "usually kana")
  glossary: GlossaryItem[]
}

// Pitch-accent info for a reading (downstep position; 0 = heiban/no drop).
export interface PitchInfo {
  reading: string
  position: number
  devoice?: number[]
  nasal?: number[]
}

// One merged dictionary entry: a headword + reading with every dictionary's
// definitions grouped under it, plus pitch and common/JLPT tags.
export interface DictEntry {
  expression: string
  reading: string // '' when identical to the expression
  defs: DictDef[]
  pitches: PitchInfo[]
  tags: string[] // term-level tags (common markers, JLPT, …)
  isCommon: boolean
  matchedForm: string // the candidate that actually hit (deinflection transparency)
  source: 'offline'
  // True when every def comes from a names dictionary (JMnedict) — the
  // renderer groups these under a collapsed Names section.
  isName?: boolean
  // Corpus frequency rank when a frequency dictionary is installed (lower =
  // more common).
  frequency: DictFrequency | null
}

// One tag description from an installed dictionary's tag bank.
export interface DictTagInfo {
  name: string
  category: string | null // e.g. 'partOfSpeech', 'frequent'
  notes: string | null // e.g. 'Ichidan verb'
}

// One grammar lesson in the learner's courses, for the grammar library's
// "Course lessons" view (searchable offline, nothing to download).
export interface JpGrammarIndexEntry {
  lessonId: number
  title: string
  level: string | null // the course's level label, e.g. "N3"
  courseTitle: string
  step: number | null // the course's path step
  learned: boolean
  cardCount: number
  body: string // the explanation, for search and the summary line
}

// A word as it already exists in the learner's decks (dictionary "In your decks").
export interface JpFrontStatus {
  front: string
  status: string // jp_card.status
  lessonId: number
  lessonTitle: string
  courseTitle: string
  learned: boolean // the lesson is marked learned, so the card is in review
}

// A word's rank in one installed frequency dictionary.
export interface DictFrequency {
  rank: number
  display: string | null // bank-supplied display form, e.g. "12345㋕"
  dictTitle: string
}

// A kanji's readings and meanings from a KANJIDIC-style dictionary.
export interface KanjiInfo {
  character: string
  onyomi: string[]
  kunyomi: string[]
  meanings: string[]
  stats: Record<string, string> // grade, strokes, jlpt, freq, …
  dictTitle: string
  components: string[] // kradfile decomposition; [] when the pack is absent
}

// A row in the installed-dictionaries registry (Settings list).
export interface DictInfo {
  id: number
  title: string
  revision: string | null
  format: number | null
  priority: number
  termCount: number
  kanjiCount: number
  freqCount: number // frequency dictionaries have no terms of their own
  pitchCount: number // pitch-accent dictionaries (Kanjium) have only these
  importedAt: string
}

// Live status of a dictionary download/import, polled by the renderer while an
// import runs (module-level state in the importer, like the music scan). The
// sentence bank and stroke set share this status and its one-at-a-time gate.
// The one-click install of the core Japanese packs (dict:installStarter).
export type StarterPackKey = 'jmdict' | 'freq' | 'kanjidic' | 'krad' | 'grammar' | 'sentences' | 'voice'

// The offline Japanese voice (Open JTalk, src/main/tts/).
export interface JpVoiceInfo {
  installed: boolean
}

export interface StarterInstallStatus {
  running: boolean
  current: StarterPackKey | null
  done: StarterPackKey[]
  remaining: StarterPackKey[]
  error: string | null
}

export interface DictImportStatus {
  running: boolean
  phase:
    | 'idle'
    | 'downloading'
    | 'reading'
    | 'terms'
    | 'kanji'
    | 'pitch'
    | 'frequency'
    | 'tags'
    | 'sentences'
    | 'strokes'
    | 'english' // WordNet lemmas/synsets
    | 'pronunciations' // CMUdict
    | 'components' // kradfile kanji decompositions
    | 'grammar' // N5-N1 grammar points
    | 'audio' // Tatoeba per-sentence clips (done/total = files)
    | 'pairs' // minimal-pairs clips
    | 'finalizing'
  done: number // downloading: bytes; other phases: rows written in the phase
  total: number // downloading: content-length (0 if unknown); else rows in phase
  dictTitle: string | null // known once index.json is read
  error: string | null
}

// Outcome of a completed import.
export interface DictImportSummary {
  title: string
  termCount: number
  kanjiCount: number
  pitchCount: number
  freqCount: number
}

// ---- Example sentences (Tatoeba pairs, imported by dict/sentences.ts) ----

export interface SentenceExample {
  jp: string
  en: string
  attribution: string | null // kept verbatim to honour the CC-BY licence
  // navimg-relative clip path when the sentence-audio pack has a recording of
  // this exact sentence (joined on jp text), else null.
  audioPath: string | null
}

// ---- Sentence games (/japanese/sentences) ----
// Pools are generated in main from the installed sentence bank + kuromoji;
// nothing is authored. Plain awaits at Start (never cached).
export interface SentenceGamePoolRequest {
  limit: number
  maxChars?: number // default 30
}
export interface ParticleQuizItem {
  jp: string
  en: string
  blanked: string // jp with the particle replaced by the cloze BLANK
  answer: string
  options: string[] // 4, shuffled, never a conflict partner of the answer
  audioPath: string | null
}
export interface ScrambleQuizItem {
  jp: string
  en: string
  chunks: string[] // in the ORIGINAL order (the renderer shuffles for the tray)
  punct: string // sentence-final punctuation, re-appended on reveal
  audioPath: string | null
}
export interface ContextReadingItem {
  jp: string
  en: string
  target: { surface: string; start: number; end: number }
  readings: string[] // [0] = kuromoji's, all confirmed against JMdict for this expression
  gloss: string | null
  audioPath: string | null
}

// Arcade reading race: a kanji-bearing word with every reading that counts.
export interface ReadingRaceRequest {
  source: 'cards' | 'frequency' | 'both'
  limit: number
}
export interface ReadingRaceWord {
  term: string
  readings: string[]
  gloss: string | null
  fromCards: boolean
}

// ---- JLPT checkpoint (/japanese/test) ----
// Built from the offline packs. `source: 'packs'` distinguishes it from the
// legacy seeded-course sampler the page falls back to.
export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
export type JlptSectionKey = 'grammar' | 'vocab' | 'kanji' | 'reading'
export interface JlptQuestion {
  section: JlptSectionKey
  heading: string
  prompt: string
  promptHint: string | null // reading / English gloss shown under the prompt
  options: string[]
  correct: number
  reveal: { front: string; reading: string | null; back: string }
}
export interface JlptSection {
  key: JlptSectionKey
  label: string
  wanted: number
  questions: JlptQuestion[]
  note: string | null // honesty note ("level approximated by word frequency")
}
export interface JlptTest {
  level: JlptLevel
  source: 'packs'
  sections: JlptSection[]
}

export interface SentenceBankInfo {
  sentenceCount: number
  importedAt: string
}

export interface SentenceImportSummary {
  sentenceCount: number
}

// ---- KanjiVG stroke order ----
// Paths are SVG `d` attributes in KanjiVG's 109x109 coordinate space; the
// viewBox constant is shared by the diagram renderer and the writing drill's
// stroke matcher so both normalize into the same space.
export const KANJIVG_VIEWBOX = '0 0 109 109'
export const KANJIVG_SIZE = 109

export interface KanjiStrokes {
  character: string
  strokes: string[] // ordered SVG path `d` strings
}

export interface StrokeSetInfo {
  revision: string | null
  charCount: number
  importedAt: string
}

export interface StrokeImportSummary {
  charCount: number
  revision: string | null
}

// ---- Kanjium pitch accents (imported into the pitch table) ----

export interface KanjiumImportSummary {
  pitchCount: number
}

// One word's attested pitch positions, for the pitch-pattern quiz pool.
export interface PitchWordEntry {
  expression: string
  reading: string // '' when identical to the expression
  positions: number[] // every attested downstep position, primary first
}

// A pitch-quiz question candidate assembled in main (jp_card × pitch, topped
// up from frequency rows).
export interface PitchPoolItem {
  term: string
  reading: string
  positions: number[]
  fromCards: boolean // came from the user's learned cards vs the freq top-up
}

// ---- KRADFILE kanji components ----

export interface KradSetInfo {
  revision: string | null
  kanjiCount: number
  componentCount: number
  importedAt: string
}

export interface KradImportSummary {
  kanjiCount: number
  componentCount: number
}

export interface KradComponent {
  component: string
  strokes: number | null
  kanjiCount: number // how many kanji contain it (drives the picker grid)
}

export interface KanjiComponents {
  kanji: string
  components: { char: string; strokes: number | null }[]
}

// One build-a-kanji question assembled in main: real components + decoys.
export interface ComponentQuizItem {
  kanji: string
  meaning: string | null
  reading: string | null
  components: { char: string; strokes: number | null }[]
  decoys: { char: string; strokes: number | null }[]
}

// ---- Grammar library (hanabira N5-N1 points) ----

export interface GrammarBankInfo {
  pointCount: number
  importedAt: string
}

export interface GrammarImportSummary {
  pointCount: number
}

export interface GrammarExample {
  jp: string
  romaji: string | null
  en: string
  // Pre-computed at import via @shared/cloze: the sentence with the grammar
  // point blanked, and the blanked string. null = not clozeable (reference
  // display only, never enters the drill).
  clozeJp: string | null
  clozeAnswer: string | null
}

export interface GrammarPointSummary {
  id: number
  level: string // 'N5'..'N1'
  title: string
  meaning: string // short explanation
}

export interface GrammarPoint extends GrammarPointSummary {
  explanation: string | null // long explanation
  formation: string | null
  examples: GrammarExample[]
}

// Result of staging grammar points as lessons. `skipped` counts points whose
// cards were already there, so staging is safe to re-run.
export interface GrammarDeckResult {
  lessonId: number
  added: number
  skipped: number
}

// ---- JMnedict name sampling (names drill) ----

export type NameKind = 'surname' | 'given' | 'both'

export interface NameQuizItem {
  expression: string
  kind: 'surname' | 'given'
  readings: string[] // every attested reading, most common first
}

// ---- Tatoeba sentence audio ----

export interface SentenceAudioBankInfo {
  clipCount: number
  importedAt: string
}

export interface SentenceAudioImportSummary {
  clipCount: number
  skippedUnlicensed: number
  skippedUnmatched: number
  failed: number
}

// One playable sentence for the dictation drill.
export interface AudioSentence {
  jp: string
  en: string
  audioPath: string // navimg-relative (jpaudio/tatoeba/…)
  attribution: string | null // per-clip contributor credit (license requires it)
}

export interface JpListeningRequest {
  mode: 'known' | 'one'
  includeLearning: boolean
  limit: number
  maxChars?: number
}

// A playable sentence matched against the learner's current known-word set.
// `unknown*` is populated only in one-new-word mode.
export interface JpListeningItem extends AudioSentence {
  unknownWord: string | null
  unknownSurface: string | null
}

// ---- Minimal pairs (kotu.io backup pack) ----

export interface PairSetInfo {
  revision: string | null
  pairCount: number
  importedAt: string
}

export interface PairImportSummary {
  pairCount: number
  clipCount: number
}

// One recorded variant of a pair word.
export interface MinimalPairItem {
  pron: string // kana pronunciation as recorded
  position: number // downstep position of this recording
  moraCount: number
  audioPath: string // navimg-relative (jpaudio/pairs/…)
}

export interface MinimalPair {
  pairId: string
  buckets: string[] // pattern buckets ('pitch0'…'pitch4', 'devoiced')
  kana: string // the shared segmental string
  items: MinimalPairItem[]
}

// One conversion candidate for the on-screen keyboard's IME bar: pick it to
// commit `text`. 'exact' = reading matches the buffer, 'prediction' = the
// buffer is a prefix of the reading.
export interface ImeCandidate {
  text: string
  reading: string
  gloss: string | null
  kind: 'exact' | 'prediction'
}

// ---- Confusables wave (similar kanji, look-alike/homophone/transitivity/loanword drills) ----

// One visually-similar candidate for a kanji (kradfile × KANJIDIC scoring).
export interface SimilarKanji {
  character: string
  score: number
  sharedComponents: string[]
  strokes: number | null
}

// Look-alike drill question: pick the RIGHT kanji among visual neighbors.
export interface LookalikeQuizItem {
  kanji: string
  meaning: string | null
  reading: string | null
  decoys: string[] // 3 look-alike characters
}

// Transitivity drill question; the renderer joins pairKey back to
// @shared/transitivity for options and the reveal.
export interface TransitivityQuestion {
  pairKey: string
  side: 'trans' | 'intrans' // which member the sentence uses
  jp: string
  surface: string // the conjugated form blanked out of jp
  en: string
  source: 'tatoeba' | 'authored'
}

export interface HomophoneGroupMember {
  expression: string
  gloss: string
  rank: number | null
}

// Homophone drill question: same reading, pick the right spelling.
export interface HomophoneQuizItem {
  reading: string
  target: string // the correct expression
  options: HomophoneGroupMember[] // 2-4, includes the target
  group: HomophoneGroupMember[] // the FULL group, for the reveal
  jp: string | null // sentence with the target rendered as kana (sentence mode)
  en: string | null
  mode: 'sentence' | 'gloss'
}

// Katakana loanword drill item.
export interface LoanwordQuizItem {
  word: string
  gloss: string
  rank: number | null
}

// ---- Series prep decks ----
// Builds a "words you'll meet in this series" vocab course by tokenizing a
// series' mokuro OCR / EPUB text, frequency-ranking it, dropping words already
// in jp_card, and glossing the rest from the offline dictionaries.

export interface PrepDeckStatus {
  running: boolean
  phase: 'idle' | 'reading' | 'glossing' | 'writing'
  done: number // reading: chapters processed; glossing: words glossed
  total: number
  error: string | null
}

export interface PrepDeckSummary {
  courseId: number
  courseTitle: string
  words: number
  chaptersScanned: number
  uniqueWordsSeen: number
}

// ---- Series comprehension + text analysis ----
// How much of a series (or a pasted text) the user can already read. Tiers are
// derived from jp_card at read time, never stored — see repos/coverageRepo.ts.

// 'unstarted' = a card exists but its lesson isn't learned yet (prep decks
// create hundreds of these); it counts toward neither known nor unknown.
export type JpWordTier = 'known' | 'learning' | 'unstarted' | 'unknown'

export interface JpTierCounts {
  uniqueCount: number
  tokenCount: number
}

// One cumulative step of the jpdb-style projection: "learn the top
// `learnWords` not-yet-known words of this series → running-text coverage
// becomes `share`". Same denominator as the tiers (tested invariant).
export interface JpCoverageStep {
  learnWords: number
  share: number
}

export interface JpCoverageDetail {
  mediaId: number
  scannedAt: string
  chaptersScanned: number
  tokenCount: number
  uniqueWords: number
  tiers: Record<JpWordTier, JpTierCounts>
  topUnknown: { word: string; count: number }[]
  projection: JpCoverageStep[]
}

export interface JpCoverageListRow {
  mediaId: number
  title: string // '(deleted)' when the media item is gone
  coverPath: string | null
  mediaType: MediaType | null
  scannedAt: string
  tokenCount: number
  uniqueWords: number
  tiers: Record<JpWordTier, JpTierCounts>
}

export interface JpCoverageScanStatus {
  running: boolean
  mediaId: number | null
  done: number // chapters processed
  total: number
  error: string | null
}

export interface JpAnalyzedToken {
  surface: string
  base: string
  tier: JpWordTier | 'nonword' // particles, punctuation and Latin runs
}

export interface JpTextAnalysis {
  paragraphs: JpAnalyzedToken[][]
  stats: {
    tokenCount: number
    uniqueWords: number
    tiers: Record<JpWordTier, JpTierCounts>
  }
  unknown: { word: string; count: number; reading: string | null; gloss: string | null }[]
}

// ---- Core frequency deck ----

export interface CoreDeckStatus {
  running: boolean
  phase: 'idle' | 'selecting' | 'glossing' | 'writing'
  done: number
  total: number
  error: string | null
}

export interface CoreDeckSummary {
  courseId: number
  courseTitle: string
  words: number
  ranksScanned: number
  skippedKnown: number
}

// The kanji deck shares the core deck's status shape.
export interface KanjiDeckSummary {
  courseId: number
  courseTitle: string
  kanji: number
}

// ---- Local manga reader ----
// Chapters are folders of page images under the manga library root (settings
// key manga.dir), attached to a manga media_item and scanned into manga_chapter
// rows. Pages are listed from disk at read-time.

export interface MangaChapter {
  id: number
  mediaId: number
  dirPath: string // relative to the manga root, e.g. "Berserk/Ch 001"
  title: string
  number: number | null
  pageCount: number
  // First page, as a navimg-able virtual path — the Volumes grid thumbnail.
  // null for EPUBs and for series not rescanned since covers were added.
  coverPath: string | null
  sortOrder: number
  lastReadPage: number | null // 0-based; null = never opened
  readAt: string | null // non-null = completed
}

export interface MangaLibrary {
  localDir: string | null // attached series folder (relative to root); null = not attached
  chapters: MangaChapter[]
}

export interface MangaPage {
  relPath: string // "manga/<dirPath>/<file>"
  url: string // navimg:// URL, usable directly as <img src>
}

// One table-of-contents entry of an EPUB book: a human chapter title mapped
// onto the spine document ("page") it starts at.
export interface EpubTocEntry {
  label: string
  page: number
}

export interface MangaPages {
  chapterId: number
  mediaId: number
  title: string
  number: number | null
  pages: MangaPage[]
  // EPUB chapters only: pages are the book's spine documents (XHTML served
  // via navimg://), and toc maps chapter titles onto page indices.
  isBook?: boolean
  toc?: EpubTocEntry[]
}

export interface MangaAttachResult {
  ok: boolean
  error?: string
  chapterCount?: number
}

// Scanner output for one discovered chapter (dirPath relative to the SERIES
// folder, '' = the series folder itself holds the pages).
export interface ScannedChapter {
  dirPath: string
  title: string
  number: number | null
  pageCount: number
  // File name of the first page, for the Volumes grid thumbnail. null for
  // EPUBs, whose "pages" are XHTML spine documents rather than images.
  coverPage: string | null
}

// ---- "Open with NaviHUB" ----
// A file handed to the app by the OS (startup argv, a second-instance launch,
// macOS open-file). It is ad-hoc: read through a session token, never scanned,
// never attached to a media item, nothing persisted.

export type OpenKind = 'book' | 'manga' | 'audio'

export interface OpenTarget {
  kind: OpenKind
  token: string // the "open/<token>" segment; carries the original extension
  relPath: string // "open/<token>" — feed to mediaUrl()
  title: string // the file's base name, for its reader/player display label
  route: string // where the renderer should go; '' for audio (no page)
}

// ---- Linked local videos ----
// A row in one of the two tracked video libraries. Playback itself belongs to
// the operating system's default video application; NaviHUB keeps discovery
// metadata and the user's manual watched marks.
export type VideoFileRef =
  | { kind: 'file'; fileId: number }
  | { kind: 'wrestling'; fileId: number }

// Anything the in-app player can open. The four `kind` strings are frozen:
// they ride the /watch/:kind/:id route. Clips and Football media have no
// watched state or resume position, so watched/progress calls take the
// narrower VideoFileRef.
export type VideoSourceRef =
  | VideoFileRef
  | { kind: 'clip'; clipId: number }
  | { kind: 'football'; mediaId: number }

export type VideoSourceKind = VideoSourceRef['kind']

// Whether Chromium can decode the file. 'unsupported' never mounts a <video>;
// 'uncertain' mounts it and lets the renderer's watchdog decide.
export interface VideoDecode {
  verdict: 'ok' | 'uncertain' | 'unsupported'
  reason: string | null
}

export interface VideoAudioTrack {
  index: number // absolute ffprobe stream index
  label: string
  lang: string | null
  codec: string
  channels: number | null
  // The track the decode gate judged (Japanese first, then the file's default);
  // the player selects it when the user has no saved choice for the show.
  isDefault: boolean
  // False when the player can never decode this codec here (DTS, or AC3 on
  // Linux): the audio menu greys it out and points at the system player.
  playable: boolean
}

export interface VideoSource {
  ref: VideoSourceRef
  title: string
  seriesTitle: string | null
  // A library episode links back to its title; other kinds carry backPath.
  mediaId: number | null
  mediaType: MediaType | null
  backPath: string | null
  url: string // navimg:// URL for <video src>
  decode: VideoDecode
  hasAudio: boolean
  durationSeconds: number | null
  resumeSeconds: number | null
  watchedAt: string | null
  // The subtitle-offset scope: `media:<id>` for a library title's episodes,
  // `event:<id>` / `wfile:<id>` for wrestling files, `clip:<id>`, `football:<id>`.
  offsetKey: string
  audioTracks: VideoAudioTrack[]
  subtitles: VideoSubtitleTrack[] // embedded tracks arrive with url null
  prev: { fileId: number; title: string } | null
  next: { fileId: number; title: string } | null
}

// Legacy scanner values retained on existing rows. External players do their
// own compatibility handling; new scans need not calculate this field.
export type VideoPlanAction = 'direct' | 'remux' | 'transcode' | 'unsupported'

export interface VideoFile {
  id: number
  mediaId: number
  filePath: string // relative to the video root, e.g. "Frieren/S01E03.mkv"
  title: string
  number: number | null
  season: number | null
  sortOrder: number
  duration: number | null // seconds; null until ffprobe has seen it
  width: number | null
  height: number | null
  videoCodec: string | null
  audioCodec: string | null
  container: string | null
  playability: VideoPlanAction | null
  resumeSeconds: number | null
  watchedAt: string | null // non-null = watched
}

export interface VideoLibrary {
  localDir: string | null // attached folder or file (relative to root); null = not attached
  // 'file' when the title is linked to one video file (a movie, an OVA)
  // rather than a folder; null when nothing is attached.
  linkKind: 'folder' | 'file' | null
  files: VideoFile[]
}

// One title with linked local video (the Linked page): what is linked and how
// far through it the user is. Read from the database only, so a title on an
// unplugged drive still lists; the player reports a missing file.
export interface LinkedVideoTitle {
  mediaId: number
  title: string
  mediaType: MediaType
  coverPath: string | null
  status: string | null
  localDir: string
  linkKind: 'folder' | 'file'
  fileCount: number
  watchedCount: number
  // The first unwatched file in episode order, or the first file once every
  // one is watched; null for a linked folder with no files.
  nextFile: { id: number; title: string; resumeSeconds: number | null } | null
  // Latest watched mark or saved position, whichever is newer (UTC, SQLite text).
  lastActivityAt: string | null
  linkedAt: string | null
}

export interface VideoAttachResult {
  ok: boolean
  error?: string
  fileCount?: number
}

export interface VideoScanStatus {
  running: boolean
  phase: 'idle' | 'walking' | 'probing' | 'writing'
  done: number
  total: number
  error: string | null
}

// One selectable subtitle track. Sidecar files and tracks extracted out of a
// container are delivered identically — as a navimg:// URL the renderer fetches
// and parses with @shared/subtitles. A native <track> is deliberately never
// used: it renders text the renderer can't reach, which defeats word mining.
export interface VideoSubtitleTrack {
  id: string // 'sidecar:<hash>' | 'embedded:<streamIndex>'
  label: string
  lang: 'ja' | 'en' | 'other'
  // 'pgs' = Blu-ray image subtitles, drawn as pictures (never clickable).
  format: 'srt' | 'vtt' | 'ass' | 'pgs'
  url: string | null // null = not yet extracted from the container (needs ffmpeg)
  signs: boolean
  forced: boolean
  textual: boolean // false = a bitmap track (PGS/VobSub) that can never be text
}

export interface VideoToolsResult {
  ffmpeg: boolean
  ffprobe: boolean
  ffmpegVersion: string | null
}

// Scanner output for one discovered video (filePath relative to the ATTACHED
// folder). The probe half is filled in separately and stays null without
// ffprobe — external playback remains available without these fields.
export interface ScannedVideo {
  filePath: string
  title: string
  number: number | null
  season: number | null
  mtimeMs: number
  size: number
}

// ---- Mokuro OCR sidecars ----
// The user runs mokuro (github.com/kha-white/mokuro) on raw manga; the reader
// picks up its output and overlays tappable text boxes on the page.

export interface MokuroBlock {
  box: [number, number, number, number] // xmin, ymin, xmax, ymax in source-image px
  vertical: boolean
  fontSize: number | null
  lines: string[]
}

export interface MokuroPageOcr {
  imgWidth: number
  imgHeight: number
  blocks: MokuroBlock[]
}

export interface ChapterOcrStatus {
  hasOcr: boolean
  matchedPages: number
  totalPages: number
}

// Sidecar presence per chapter, for the Chapters tab ("which volumes are
// minable" chips + the Run OCR button's missing count). ocrEligible is false
// for EPUB chapters — they are text already, mokuro never applies.
export interface ChapterOcrOverview {
  chapterId: number
  hasSidecar: boolean
  ocrEligible: boolean
}

// One in-app mokuro run over every eligible-but-missing volume of a series
// (mokuroRun.ts). Polled via manga:ocrRunStatus; terminal states persist until
// the next run so the renderer can stop polling and still show the outcome.
export interface MangaOcrRunStatus {
  id: string
  state: 'starting' | 'running' | 'done' | 'error' | 'cancelled'
  volumeIndex: number | null // "volume 2 of 5" (1-based)
  volumeCount: number | null
  volumeTitle: string | null
  percent: number | null // within the current volume, from mokuro's page bar
  okCount: number | null // volumes processed successfully (final summary)
  message: string | null
}

export interface MokuroDetectResult {
  ok: boolean
  version: string | null
  error: string | null
}

// One token from morphological analysis (kuromoji) of an OCR'd text block.
export interface JpToken {
  surface: string
  base: string // dictionary form (食べた → 食べる); falls back to surface
  reading: string | null // hiragana
  pos: string // top-level POS: 名詞 / 動詞 / 助詞 / …
  posDetail: string | null // kuromoji pos_detail_1 (係助詞 / 格助詞 / 接尾 / 非自立 / 代名詞 / 数 …), null when '*'
  wordLike: boolean // false for particles, aux verbs, punctuation
}

// ---- Music library ----
// Standalone local-music section: <music root>/<Artist>/<Album>/<tracks> on
// disk, scanned into music_* tables. Completely separate from media_item /
// person (anime OP/EDs stay in theme_song).

export interface MusicArtist {
  id: number
  name: string
  coverPath: string | null
  albumCount: number
  trackCount: number
}

export interface MusicAlbumSummary {
  id: number
  artistId: number
  artistName: string
  title: string
  year: number | null
  coverPath: string | null
  trackCount: number
}

export interface MusicTrack {
  id: number
  albumId: number
  albumTitle: string
  artistId: number
  artistName: string
  // Raw artist tag when it differs from the folder artist (feat./compilations);
  // display-only, the folder artist stays authoritative.
  tagArtist: string | null
  filePath: string // relative to the music root ("Artist/Album/01 Song.mp3")
  title: string
  trackNo: number | null
  discNo: number | null
  duration: number | null // seconds
  likedAt: string | null
  playCount: number
  lastPlayedAt: string | null
  coverPath: string | null // the album's cover
}

// ---- music links (a local album/track linked to a title or a wrestler) ----

// Exactly one of the two owners. Wrestlers link entrance themes.
export type MusicLinkOwner = { mediaId: number } | { wrestlerId: number }

export type MusicLinkKind = 'album' | 'track'

export interface MusicLink {
  id: number
  mediaId: number | null
  wrestlerId: number | null
  kind: MusicLinkKind
  label: string
  sortOrder: number
  // The linked album or track no longer exists (moved or deleted) and no
  // rescan has found a unique match yet; `snapshot` names what it was.
  missing: boolean
  snapshot: { artist: string; album: string; title: string | null }
  album: MusicAlbumSummary | null
  // Album link: the album's tracks in disc/track order. Track link: the one
  // track. Missing link: empty.
  tracks: MusicTrack[]
  // Anime only: the theme_song this track is the full version of, resolved
  // through the theme's external id so it survives a theme refresh.
  themeSongId: number | null
}

export interface MusicLinkCreate {
  owner: MusicLinkOwner
  kind: MusicLinkKind
  albumId?: number | null
  trackId?: number | null
  label: string
  themeSongId?: number | null
}

// What a song or an album is linked to, seen from the music side.
export type MusicLinkTarget = { trackId: number } | { albumId: number }

export interface MusicLinkUsage {
  linkId: number
  kind: MusicLinkKind
  // A track's whole album is linked, not the track on its own.
  viaAlbum: boolean
  label: string
  mediaId: number | null
  wrestlerId: number | null
  mediaType: MediaType | null
  ownerTitle: string
  coverPath: string | null
}

// A title or a wrestler that music can be linked to, from a library search.
export interface MusicLinkOwnerCandidate {
  mediaId: number | null
  wrestlerId: number | null
  mediaType: MediaType | null
  title: string
  year: number | null
  coverPath: string | null
}

export interface MusicLinkTracksInput {
  owner: MusicLinkOwner
  trackIds: number[]
  label: string
  // Only with exactly one track and an anime owner.
  themeSongId?: number | null
}

// Tracks already linked to the owner under the same label are skipped.
export interface MusicLinkTracksResult {
  added: number
  skipped: number
}

export interface MusicLinkUpdate {
  label?: string
  themeSongId?: number | null
}

export interface MusicLinkCandidates {
  albums: MusicAlbumSummary[]
  tracks: MusicTrack[]
}

// One row of the Music section's Soundtracks tab: a title or a wrestler with links.
export interface SoundtrackOwner {
  mediaId: number | null
  wrestlerId: number | null
  mediaType: MediaType | null
  title: string
  coverPath: string | null
  linkCount: number
  trackCount: number
  missingCount: number
  labels: string[]
}

export type MusicTrackBrowseSort = 'catalog' | 'recent' | 'most' | 'least' | 'title'
export type MusicTrackBrowseFilter = 'all' | 'unplayed' | 'missingArt'

// A decade start year (1990 = 1990–1999), or albums with no usable year.
export type MusicDecadeFilter = number | 'unknown'

// The Albums/Tracks narrowing that Play and Shuffle also follow.
export interface MusicBrowseScope {
  genre?: string | null
  decade?: MusicDecadeFilter | null
}

export interface MusicTrackPageRequest extends MusicBrowseScope {
  sort: MusicTrackBrowseSort
  filter: MusicTrackBrowseFilter
  offset: number
  limit: number
}

export interface MusicGenre {
  name: string
  trackCount: number
  albumCount: number
}

// Lyrics for one library track. `synced` is LRC text, `plain` unsynced text.
// 'unchecked' means no local file lyrics and nothing looked up yet.
export interface MusicLyrics {
  trackId: number
  state: 'found' | 'instrumental' | 'missing' | 'unchecked'
  synced: string | null
  plain: string | null
  source: 'file' | 'embedded' | 'lrclib' | null
}

// Bulk lyrics lookup for tracks with nothing stored (manual, and after every download run).
export interface MusicLyricsStatus {
  running: boolean
  cancelled: boolean
  done: number
  total: number
  found: number
  missing: number
  failed: number
  error: string | null
}

export interface MusicDecade {
  decade: number | null // null = no usable year
  albumCount: number
  trackCount: number
}

export interface MusicTrackPage {
  items: MusicTrack[]
  total: number
  offset: number
  hasMore: boolean
}

export interface MusicPlaybackQueue {
  items: MusicTrack[]
  total: number
  truncated: boolean
}

export interface MusicArtistDetail {
  id: number
  name: string
  coverPath: string | null
  spotifyId: string | null
  spotifyUrl: string | null
  trackCount: number
  albums: MusicAlbumSummary[]
  topTracks: MusicTrack[] // by play count; empty until something is played
}

export interface MusicAlbumDetail {
  id: number
  artistId: number
  artistName: string
  title: string
  year: number | null
  coverPath: string | null
  spotifyId: string | null
  spotifyUrl: string | null
  tracks: MusicTrack[]
}

export interface MusicPlaylistSummary {
  id: number
  title: string
  description: string | null
  trackCount: number
  previewCovers: (string | null)[] // first 4 album covers, playlist order
  updatedAt: string
  source: 'local' | 'spotify'
  playableCount: number
  missingCount: number
}

// One row of the Add-to-playlist picker: how many of the songs being added
// the playlist already holds.
export interface MusicPlaylistMembership {
  id: number
  title: string
  contains: number
}

// Songs already in the playlist are skipped, never added twice.
export interface MusicPlaylistAddResult {
  added: number
  skipped: number
}

export interface MusicPlaylistEntry {
  kind: 'local'
  itemId: number
  position: number
  track: MusicTrack
}

export interface MusicSpotifyPlaylistEntry {
  downloadSkipped?: boolean
  matchConfirmed?: boolean
  kind: 'spotify'
  itemId: number
  position: number
  spotifyTrackId: string
  title: string
  artists: string[]
  primaryArtist: string
  albumArtist: string | null
  albumTitle: string
  duration: number | null
  coverPath: string | null
  spotifyUrl: string
  trackNo: number | null
  discNo: number | null
  year: number | null
  audioSourceUrl: string | null
  allowUnverified: boolean
  downloadError: string | null
  downloadCandidate: MusicSpotifyDownloadCandidate | null
  matchedTrack: MusicTrack | null
  localAlternatives: MusicTrack[]
}

export interface MusicSpotifyDownloadCandidate {
  localTrack: MusicTrack
  provider: 'youtube-music' | 'youtube' | 'piped' | 'bandcamp' | 'soundcloud' | 'manual'
  sourceUrl: string | null
}

export type MusicPlaylistItem = MusicPlaylistEntry | MusicSpotifyPlaylistEntry

export interface MusicSpotifySource {
  spotifyId: string
  sourceUrl: string
  importedAt: string
}

export interface MusicPlaylistDetail {
  id: number
  title: string
  description: string | null
  createdAt: string
  updatedAt: string
  items: MusicPlaylistItem[]
  source: MusicSpotifySource | null
  playableCount: number
  missingCount: number
  verificationCount: number
}

export interface SpotifyImportResult {
  playlistId: number
  existing: boolean
  title: string
  imported: number
  matched: number
  missing: number
  duplicates: number
  skipped: number
}

export interface SpotifyDownloadInput {
  playlistId: number
  itemIds?: number[]
}

export interface SpotifyPlaylistLocalMatchInput {
  sourceKind?: 'playlistItem' | 'entityTrack'
  confirm?: boolean
  itemId: number
  trackId: number
}

export type SpotifyEntityKind = 'artist' | 'album'

export interface SpotifyEntityInspectInput {
  kind: SpotifyEntityKind
  entityId: number
  url?: string
  candidateKey?: string
  refresh?: boolean
}

export interface SpotifyEntityCandidate {
  candidateKey: string
  name: string
  secondary: string | null
  year: number | null
  exact: boolean
}

export interface SpotifyReleasePreview {
  tracksLoaded?: boolean
  releaseId: number
  spotifyAlbumId: string | null
  spotifyUrl: string | null
  title: string
  albumArtist: string
  year: number | null
  albumType: 'album' | 'single' | 'compilation' | null
  trackCount: number
  localCount: number
  missingCount: number
  duration: number
  estimatedBytes: number
  missingDuration: number
  missingEstimatedBytes: number
  preselected: boolean
  metadataState: 'indexed' | 'resolved' | 'error'
  resolutionError: string | null
}

export interface SpotifyEntityInspection {
  catalogueCountry?: string
  snapshotId: number
  kind: SpotifyEntityKind
  entityId: number
  sourceId: string | null
  sourceUrl: string | null
  sourceName: string
  provider: 'itunes' | 'spotdl'
  refreshedAt: string
  catalogueState: 'complete' | 'partial'
  matchesCurrentEntity: boolean
  mismatchMessage: string | null
  duplicateCount: number
  skippedCount: number
  releases: SpotifyReleasePreview[]
}

export type SpotifyEntityState =
  | { state: 'empty'; inspection: null; jobId: null; error: null }
  | { state: 'building'; inspection: null; jobId: string; error: null }
  | { state: 'ready'; inspection: SpotifyEntityInspection; jobId: null; error: null }
  | { state: 'error'; inspection: null; jobId: null; error: string }

export interface SpotifyEntityInspectionStatus {
  running: boolean
  jobId: string | null
  kind: SpotifyEntityKind | null
  entityId: number | null
  phase: 'idle' | 'candidateSearch' | 'catalogue' | 'spotifyFallback' | 'matching' | 'cancelling' | 'done' | 'error'
  message: string | null
  foundCount: number | null
  cancelled: boolean
  startedAt: number | null
  elapsedMs: number
  provider: 'itunes' | 'spotdl' | null
}

export interface SpotifyEntityDownloadInput {
  snapshotId: number
  releaseIds: number[]
  allowMismatch?: boolean
}

export type SpotifyDownloadQueueCardState =
  | 'queued'
  | 'running'
  | 'paused'
  | 'failed'
  | 'completed'

export interface SpotifyDownloadQueueSelection {
  id: number
  kind: 'release' | 'playlistItem'
  sourceId: number
  title: string
  subtitle: string | null
  trackCount: number
  missingCount: number
  duration: number
  missingEstimatedBytes: number
  metadataState: 'indexed' | 'resolved' | 'error' | null
  error: string | null
  tracks: SpotifyDownloadQueueTrack[]
}

export interface SpotifyDownloadQueueTrack {
  sourceApproved?: boolean
  phase?: string

  duration?: number | null
  id: number
  sourceKind: 'entityTrack' | 'playlistItem'
  title: string
  artist: string
  spotifyUrl: string | null
  missing: boolean
  audioSourceUrl: string | null
  allowUnverified: boolean
  error: string | null
  candidate: MusicSpotifyDownloadCandidate | null
}

export interface SpotifyTrackDownloadOptionsInput {
  sourceKind: 'entityTrack' | 'playlistItem'
  trackId: number
  audioSourceUrl?: string | null
  allowUnverified?: boolean
  approveSource?: boolean
  startNow?: boolean
}

export interface SpotifyDownloadQueueCard {
  id: number
  sourceKind: 'entity' | 'playlist' | 'url'
  urlItems?: MusicUrlQueueItem[]
  enumerationComplete?: boolean
  entityKind: SpotifyEntityKind | null
  entityId: number | null
  playlistId: number | null
  title: string
  subtitle: string | null
  route: string
  sourceUrl: string | null
  state: SpotifyDownloadQueueCardState
  allowMismatch: boolean
  continueAfter: boolean
  error: string | null
  createdAt: string
  updatedAt: string
  completedAt: string | null
  trackCount: number
  missingCount: number
  missingEstimatedBytes: number
  selections: SpotifyDownloadQueueSelection[]
}

export interface SpotifyDownloadQueueSnapshot {
  pending: SpotifyDownloadQueueCard[]
  completed: SpotifyDownloadQueueCard[]
  pendingSources: number
  pendingTracks: number
  pendingEstimatedBytes: number
  activeCardId: number | null
}

export interface SpotifyDownloadQueueAddResult {
  jobId: number | null
  addedSelections: number
  missingCount: number
  /** Releases whose track list could not be read; the rest were still added. */
  unreadable?: string[]
}

export interface SpotifyDownloadQueueStartInput {
  jobId?: number
  /** Limits this run's pass over `jobId` to these playlist items; other selections stay queued. */
  itemIds?: number[]
  prioritize?: boolean
  resume?: boolean
}

export interface SpotifyEntityRef {
  kind: SpotifyEntityKind
  entityId: number
}

/** Readiness of the local tools that download music audio (Spotify metadata needs none). */
export interface MusicToolsCheck {
  ok: boolean
  ytdlpVersion: string | null
  ffmpeg: boolean
  /** JavaScript runtime yt-dlp uses for current YouTube extraction ('Deno' or 'Node.js'). */
  jsRuntime: string | null
  /** yt-dlp can embed cover art into Opus files (its optional mutagen library). */
  coverArt: boolean
  cookieConfigured: boolean
  cookieValid: boolean
  error: string | null
  youtubeAccess?: SpotifyYouTubeAccess
}

export type SpotifyYouTubeAccessState =
  | 'untested'
  | 'testing'
  | 'ready'
  | 'anonymous'
  | 'invalidCookies'
  | 'botCheck'
  | 'poToken'
  | 'unavailable'
  | 'error'

export interface SpotifyYouTubeAccess {
  state: SpotifyYouTubeAccessState
  authenticated: boolean
  message: string
  testedAt: number | null
  codec: string | null
  bitrate: number | null
}

export interface SpotifyYouTubeAccessTestResult extends SpotifyYouTubeAccess {
  ok: boolean
}

export interface SpotifyDownloadCandidateInput {
  sourceKind: 'playlistItem' | 'entityTrack'
  trackId: number
}

export interface MusicSearchResults {
  artists: MusicArtist[]
  albums: MusicAlbumSummary[]
  tracks: MusicTrack[]
}

/** A library track whose stored lyrics contain the searched phrase. */
export interface MusicLyricMatch {
  track: MusicTrack
  line: string // matched line(s) as written, joined with " / " when the phrase crosses lines
  time: number | null // seconds; synced lyrics only
  count: number // occurrences in the song
}

export interface MusicLibraryStats {
  artists: number
  albums: number
  tracks: number
  totalDuration: number // seconds
}

// Scanner progress, polled by the renderer while a scan runs.
export interface MusicScanStatus {
  running: boolean
  phase: 'idle' | 'walking' | 'tags' | 'writing'
  done: number // files tag-parsed so far
  total: number // files needing tag parsing (mtime-unchanged ones are skipped)
  error: string | null
}

export interface MusicScanSummary {
  artists: number
  albums: number
  tracks: number
  added: number
  removed: number
  skippedRootFiles: number // audio directly in the root (not Artist/Album) is ignored
  durationMs: number
}

// Result of a destructive delete (track/album/artist) that removed files from
// disk. `tracks` = number of track rows (and their files) removed.
export interface MusicDeleteResult {
  tracks: number
  // Albums and artists the delete left empty and removed, so a page showing one can leave.
  albumIds: number[]
  artistIds: number[]
}

// ---- Music downloads (yt-dlp) ----

export interface MusicDownloadInput {
  url: string
  artist: string
  album: string
  format: 'opus' | 'm4a' | 'mp3' | 'source'
}

// Live status of the (single) active or last-finished download; polled.
export interface MusicDownloadEvent {
  id: string
  taskId?: string | null
  status: 'starting' | 'resolving' | 'downloading' | 'processing' | 'pausing' | 'paused' | 'cancelling' | 'done' | 'error' | 'cancelled'
  percent: number | null
  itemIndex: number | null // "item 3 of 12" for playlist/album URLs
  itemCount: number | null
  title: string | null // current file being downloaded
  message: string | null // error text / phase note
  source?: 'url' | 'spotify' | 'spotifyEntity' | 'spotifyQueue'
  playlistId?: number | null
  entityKind?: SpotifyEntityKind
  entityId?: number | null
  route?: string | null
  resolvedCount?: number
  failedCount?: number
  phase?: string | null
  releaseIndex?: number | null
  releaseCount?: number | null
  releaseTitle?: string | null
  startedAt?: number | null
  queueCardId?: number | null
  /** The only playlist items the active card's pass covers; null when it covers the whole card. */
  queueItemIds?: number[] | null
}

export interface YtDlpDetectResult {
  ok: boolean
  version: string | null
  versionOld: boolean // yt-dlp releases are dates; >~90 days = extractor rot risk
  ffmpeg: boolean
  error: string | null
}

// ---- Music online art fallback ----

export interface MusicArtResult {
  updated: boolean
  path: string | null
  sourceUrl: string | null
  reason: 'ok' | 'not_found' | 'low_confidence' | 'download_failed' | null
}

export interface MusicArtStatus {
  running: boolean
  cancelled: boolean
  done: number
  total: number
  updated: number
  missing: number
  failed: number
}

// ---- Global activity (import progress) ----
// One slot for the current long-running main-process task (imports, theme
// fetches). Polled by the renderer (Topbar pill + ImportDialog bar).
export interface ActivityStatus {
  active: boolean
  taskId: string | null
  label: string // e.g. "Importing from AniList"
  detail: string | null // optional provider-specific stage; null uses the generic phase label
  phase: 'fetching' | 'images' | 'audio' | 'writing'
  done: number // progress within the phase (images/audio only)
  total: number
}

// ---- Task registry ----
// One normalized row per long-running main-process job (src/main/tasks.ts).
// Every subsystem keeps its OWN rich *Status channel — this is a read-side
// projection over them plus the pause/cancel controls, so the Tasks page can
// show everything at once without any per-feature panel changing.
// Guarded by tests/taskKindSync.test.ts.
export type TaskKind =
  | 'import' // any withActivity import (AniList, TMDB, VNDB, Steam, themes, …)
  | 'bulkImport'
  | 'libraryRefresh'
  | 'gamesUpgrade'
  | 'romScan'
  | 'modInstall'
  | 'kindleScan'
  | 'kindleSend'
  | 'wrestlingImport'
  | 'footballSync'
  | 'musicDownload'
  | 'musicMetadata'
  | 'mangaOcr'
  | 'appUpdate'
  | 'musicScan'
  | 'mangaRescan'
  | 'videoScan'
  | 'musicArt'
  | 'musicLyrics'
  | 'dictImport'
  | 'prepDeck'
  | 'coreDeck'
  | 'kanjiDeck'
  | 'coverageScan'
  | 'torrentSearch'
  | 'franchiseArt'
  | 'historyImages'
  | 'historyAttach'
  | 'historyDownload'
  | 'themeVideo'
  | 'libraryExport'
  | 'libraryBackup'
  | 'libraryRestore'
  | 'storageMove'
  | 'pictureSlideshow'
// Achievement fetches deliberately have NO kind of their own: they run through
// withActivity in ipc.ts, so they are 'import' rows with a clear label
// ("Fetching achievements"). Adding a kind nothing creates would be a lie the
// guard test catches.

// 'pausing' and 'cancelling' are not decoration: a loop job only checks its
// gate between items, so a pause requested mid-title can take as long as one
// fetchWithRetry timeout to bite. Showing 'paused' immediately would be a lie.
// A SIGSTOPped child process goes straight to 'paused'.
export type TaskState =
  | 'running'
  | 'pausing'
  | 'paused'
  | 'cancelling'
  | 'done'
  | 'cancelled'
  | 'error'

export interface TaskSnapshot {
  id: string // `${kind}-${n}`, never reused within a process
  kind: TaskKind
  label: string // "Importing from AniList"
  detail: string | null // current title / phase / file
  state: TaskState
  percent: number | null // 0..100; null = indeterminate
  done: number
  total: number
  startedAt: number // epoch ms
  endedAt: number | null
  // Computed in main and PAUSE-AWARE (time spent paused is excluded), so the
  // renderer never runs a clock of its own.
  elapsedSec: number
  error: string | null
  canCancel: boolean
  // False omits the control; the full Tasks page renders pauseNote as readable
  // copy so unsupported pause is not communicated only through a tooltip.
  canPause: boolean
  pauseNote: string | null
  route: string | null // renderer hash route to the owning surface
}

export type LibraryExportSection = MediaType | 'wrestling'
export type LibraryExportFormat = 'folder' | 'zip'

export interface LibraryExportOptions {
  sections: LibraryExportSection[]
  includeAssets: boolean
  includeThemeAudio: boolean
  includeSpotifyPlaylists: boolean
  includeProgress: boolean
  includeRatings: boolean
  includeLists: boolean
  format: LibraryExportFormat
}

export interface LibraryExportPreview {
  sectionCounts: Record<LibraryExportSection, number>
  selectedCount: number
  spotifyPlaylistCount: number
  assetFileCount: number
  estimatedBytes: number
  missingAssetCount: number
}

export type LibraryExportPhase =
  | 'idle'
  | 'choosing'
  | 'snapshotting'
  | 'sanitizing'
  | 'copying'
  | 'packing'
  | 'finalizing'
  | 'done'
  | 'cancelled'
  | 'error'

// Settings → Folders: relocating the app's own image roots (storageMove.ts).
export type StorageRootKey = 'pictures' | 'media' | 'history'

export interface StoragePaths {
  pictures: string
  media: string
  history: string
  // slideshow.dir is unset, so the Slideshow folder lives inside (and moves
  // with) the pictures folder.
  slideshowInsidePictures: boolean
}

export type StorageMovePhase = 'idle' | 'copying' | 'cleaning' | 'done' | 'cancelled' | 'error'

// Settings → Folders & storage: what NaviHUB keeps on disk, measured on
// request (a walk over Media or Pictures can take seconds).
export type StorageUsageKey =
  | 'database'
  | 'dictionaries'
  | 'catalogs'
  | 'media'
  | 'pictures'
  | 'history'
  | 'thumbnails'
  | 'subtitles'
  | 'logs'
  | 'backups'

export interface StorageUsageEntry {
  key: StorageUsageKey
  label: string
  path: string
  bytes: number
  files: number
  // Whether the "Clear" action applies (regenerated caches only).
  clearable: boolean
}

export interface StorageUsage {
  dataFolder: string
  entries: StorageUsageEntry[]
  measuredAt: number
}

// Result of a maintenance action, shown on the Maintenance card.
export interface MaintenanceResult {
  ok: boolean
  message: string
}

export interface StorageMoveStatus {
  running: boolean
  root: StorageRootKey | null
  from: string | null
  to: string | null
  phase: StorageMovePhase
  done: number
  total: number
  // Old files that could not be removed after their copy (in use, or failed
  // verification) — the new folder is complete either way.
  leftovers: number
  error: string | null
}

// Settings → Backup & about: full, restorable backups (unlike exports, which
// are sanitized and one-way).
export type LibraryBackupPhase =
  | 'idle'
  | 'choosing'
  | 'measuring'
  | 'snapshotting'
  | 'packing'
  | 'copying'
  | 'merging'
  | 'restarting'
  | 'done'
  | 'cancelled'
  | 'error'

export interface LibraryBackupStatus {
  id: string | null
  kind: 'backup' | 'restore' | null
  running: boolean
  phase: LibraryBackupPhase
  message: string | null
  done: number
  total: number
  percent: number | null
  outputPath: string | null
  error: string | null
}

export interface LibraryBackupOptions {
  includePictures: boolean
}

// Sizes shown before a backup starts, so the Pictures choice is informed.
export interface LibraryBackupEstimate {
  database: number
  media: number
  history: number
  pictures: number
  // Japanese mining/learning audio, always included.
  jpaudio: number
  // The separate theme-song folder; 0 when theme songs live under Media.
  audio: number
}

// What a chosen backup contains, shown for confirmation before restoring.
export interface RestorePreview {
  createdAt: string
  appVersion: string
  machine: string
  sameMachine: boolean
  titles: number
  files: number
  bytes: number
  includes: { media: boolean; history: boolean; pictures: boolean; jpaudio: boolean; audio: boolean }
}

// A library a restore replaced, kept so the restore can be undone.
export interface SafetyCopy {
  id: string
  createdAt: string
  replacedBy: string
  bytes: number
}

export interface LibraryExportStatus {
  id: string | null
  running: boolean
  phase: LibraryExportPhase
  message: string | null
  done: number
  total: number
  percent: number | null
  outputPath: string | null
  error: string | null
  missingAssetCount: number
}

export interface LibraryExportStartResult {
  started: boolean
  id: string | null
}

// ---- Structured logs ----
// The app writes no console output by design (tests/noConsole.test.ts locks
// that). Everything worth reading goes through src/main/logBus.ts into a
// bounded in-memory ring AND a rolling file under userData/logs/, and the
// renderer reads it with a cursor — there is no push channel.
export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

// Closed union, guarded by tests/logSourceSync.test.ts. Per-task filtering is
// by taskId, NOT by adding a source per subsystem — that's what keeps this
// list short enough to render as filter chips.
//   app   startup, quit, unhandled rejections
//   db    migrations that genuinely ALTERed something
//   http  fetch retries, rate-limit waits, final failures
//   task  task registry lifecycle (started / finished / cancelled / failed)
//   proc  child-process output (yt-dlp, ffmpeg, mokuro)
//   ipc   an IPC handler threw
export type LogSource = 'app' | 'db' | 'http' | 'task' | 'proc' | 'ipc' | 'football'

export interface LogEntry {
  // Strictly increasing, never reused — the renderer holds it as a cursor, so
  // an index-based id would rewind every time the ring wrapped.
  seq: number
  ts: number // epoch ms
  level: LogLevel
  source: LogSource
  taskId: string | null
  message: string // already redacted at ingest
}

// Cursor read, generalising the offset paging jackett.searchStatus already
// uses. Omit afterSeq to SEED: main answers with the newest `limit` entries
// rather than the oldest, so a freshly-opened viewer is instantly current.
export interface LogTailRequest {
  afterSeq?: number
  taskId?: string
  minLevel?: LogLevel
  limit?: number // default 500, clamped to 2000
}

export interface LogPage {
  entries: LogEntry[] // oldest-first; the renderer reverses for display
  nextSeq: number // pass back as afterSeq
  oldestSeq: number
  // Entries evicted from the ring before this cursor could read them, so a gap
  // in the viewer is never silent.
  dropped: number
}

// ---- In-app updates ----
// Why a build can't self-update. Kept as one value (not scattered ifs) so the
// decision is pure and testable; 'ok' means updating is available here.
//   dev      — not packaged; electron-updater has no app-update.yml to read
//   portable — the Windows portable .exe target is unsupported by design
export type UpdateEnvironment = 'ok' | 'dev' | 'portable'

// electron-updater is EventEmitter-based, but this app has no push channel, so
// src/main/updater.ts collapses its events into this ONE object that the
// renderer polls via `update:status`. Terminal states (upToDate/ready/error)
// persist until the next check, which is what lets the renderer stop polling
// and still render the outcome. `environment` is orthogonal to `state`: a dev
// build is 'idle' + 'dev', never a special state.
export interface UpdateStatus {
  id: string
  state: 'idle' | 'checking' | 'available' | 'downloading' | 'ready' | 'upToDate' | 'error'
  currentVersion: string
  environment: UpdateEnvironment
  percent: number | null
  version: string | null // the release being offered / downloaded
  message: string | null // error text, or why this build can't update
}

// ---- Music stats page ----
// One aggregated payload for /music/stats. Period stats (days != null) come
// from music_play_log (recording starts when the log ships); all-time falls
// back to the play_count counters so the page works before the log has data.

export interface MusicStatsTopTrack {
  track: MusicTrack
  plays: number // period: log count; all-time: play_count
}

export interface MusicStatsTopArtist {
  id: number
  name: string
  coverPath: string | null
  plays: number
  seconds: number // approximate listening time
}

export interface MusicStatsTopAlbum {
  id: number
  artistId: number
  artistName: string
  title: string
  year: number | null
  coverPath: string | null
  plays: number
}

export interface MusicStatsDetail {
  days: number | null // echo of the request; null = all time
  logStartedAt: string | null // MIN(music_play_log.played_at) UTC; null = log empty
  tiles: {
    plays: number
    seconds: number // approximate listening time (duration snapshots)
    distinctTracks: number
    distinctArtists: number
  }
  streak: { current: number; longest: number } // whole-log, period-independent
  playsPerDay: { day: string; plays: number; seconds: number }[] // local YYYY-MM-DD, asc, sparse
  playsByHour: { hour: number; plays: number }[] // 0-23 local, sparse
  playsByWeekday: { weekday: number; plays: number }[] // 0=Sun … 6=Sat, sparse
  topTracks: MusicStatsTopTrack[]
  topArtists: MusicStatsTopArtist[]
  topAlbums: MusicStatsTopAlbum[]
  // artists whose first-ever logged play falls inside the window ([] all-time)
  newArtists: { id: number; name: string; coverPath: string | null; firstPlayedAt: string }[]
  library: {
    artists: number
    albums: number
    tracks: number
    totalSeconds: number
    avgTrackSeconds: number | null
    likedTracks: number
    likedSeconds: number
    decades: { decade: number; albums: number; tracks: number }[]
    deepestArtists: { id: number; name: string; coverPath: string | null; tracks: number }[]
  }
}

// ---- Library time stats (the /stats page) ----
// All time values are MINUTES, normalized across types (see mediaRepo.timeStats).

export interface TimeStatsItem {
  id: number
  mediaType: MediaType
  title: string
  coverPath: string | null
  minutes: number
  // Leans on a per-unit assumption or a length fallback (shown with a leading ≈).
  estimated: boolean
  // Raw tracking fields so the renderer can format a per-type detail line
  // ("24 ep × 2 watches", "180 ch", "132 h played") with mediaConfig knowledge.
  progress: number
  totalUnits: number | null
  rewatchCount: number
}

export interface TimeStatsByType {
  mediaType: MediaType
  minutes: number
  estimated: boolean // anime/tv/manga (and completed-but-unlogged game/vn fallbacks)
  itemCount: number
  topItems: TimeStatsItem[] // top 5 by minutes desc
}

export interface LibraryTimeStats {
  totalMinutes: number
  consumedCount: number // items that actually contributed (progress/rewatch/completed)
  libraryCount: number // all media_item rows across the stat types (@shared/timeStats)
  byType: TimeStatsByType[] // every stat type, zeros included; renderer filters
  longest: TimeStatsItem | null // single biggest time sink overall
  mostRevisited: (TimeStatsItem & { times: number }) | null // max rewatch_count, null if < 2
}

// Score and release-decade breakdowns for /stats (media_item only, no estimates).
export interface LibraryInsights {
  // Raw score values per type, as stored; the renderer buckets them against score.max.
  scores: { mediaType: MediaType; score: number; count: number }[]
  // Finished titles (completed status or a logged pass) by release decade.
  decades: { decade: number; mediaType: MediaType; count: number }[]
  unknownYear: number // finished titles with no usable release year
}

// "Who you kept coming back to": people and studios ranked by how many
// consumed titles they are credited on. Computed in the quiz-pool process.
export type CreditTimeGroupKey = 'voice' | 'actor' | 'director' | 'writer' | 'studio'

export interface CreditTimeEntry {
  id: number // person.id, or company.id for the studio group
  name: string
  imagePath: string | null
  titleCount: number
  coverPaths: string[] // studios: up to 3 covers of their titles; empty for people
}

export interface CreditTimeGroup {
  key: CreditTimeGroupKey
  label: string
  entries: CreditTimeEntry[] // top 10 by title count
}

// Japanese-roadmap immersion milestones, counted from the real library.
// "Completed" resolves positionally from the user's status settings (index 1),
// so renamed statuses keep working. Novels = manga-type items backed by an
// EPUB chapter (light novels read in the book reader); everything else
// manga-type counts as manga.
export interface JpMilestones {
  animeCompleted: number
  mangaCompleted: number
  novelsCompleted: number
}

// ---- Torrents (Jackett search + qBittorrent hand-off) ----

export interface TorrentSearchResult {
  id: string // Guid ?? Link ?? Title — stable row key for React + pending map
  title: string
  tracker: string // Jackett indexer display name
  category: string | null // CategoryDesc, e.g. "TV/Anime"
  sizeBytes: number | null
  seeders: number | null
  peers: number | null
  grabs: number | null
  publishDate: string | null // ISO string as Jackett sends it
  magnetUri: string | null
  link: string | null // Jackett-proxied .torrent download URL
  detailsUrl: string | null // tracker page — opened via app.openExternal
}

export interface TorrentSearchResponse {
  results: TorrentSearchResult[]
  indexerErrors: string[] // "IndexerName: message" — partial failures, non-fatal
}

export interface TorrentAddInput {
  magnetUri: string | null
  link: string | null
}

export interface TorrentServiceTestResult {
  ok: boolean
  message: string // "qBittorrent v5.0.2" / "Invalid API key" / "Can't reach …"
}

// "Start Jackett" button: was it already up, did we have to start it, and how
// did that go. `running` is the only thing the UI gates on.
export interface JackettEnsureResult {
  running: boolean
  started: boolean // true when this call ran the start command
  message: string
}

// Progressive search: one job fans out across every configured indexer and the
// renderer polls this while `running`. `results` holds ONLY the rows after the
// offset the poller asked for — a full library search returns >1000 rows and
// re-sending them every 400ms would be wasteful.
export interface TorrentSearchStatus {
  id: string
  query: string
  running: boolean
  indexerTotal: number
  indexerDone: number
  totalResults: number
  results: TorrentSearchResult[]
  errors: string[]
}

// Client-side narrowing of accumulated results. null/empty = unconstrained,
// matching the MediaListFilter convention.
export interface TorrentFilter {
  text: string // all whitespace-separated words must appear in the title
  exclude: string // any of these words disqualifies a row
  minSeeders: number | null
  minBytes: number | null
  maxBytes: number | null
  trackers: string[] // [] = every tracker
}

// ---- Daily / weekly checklist ----
// Built-in items are code (src/shared/checklist.ts); custom items are rows in
// checklist_custom. These types describe one hydrated board. Every date here is
// a LOCAL 'YYYY-MM-DD' string computed in the main process: the renderer only
// formats them and sends one back as the day to view or edit, which main
// validates. It never derives "today" itself.

export type ChecklistCadence = 'daily' | 'weekly'

// mediaLog: the checklist performs the tracking action (log an episode/film).
// mediaSession: pick what you read today; lifts planned to in-progress and
//   never counts a unit or finishes the title (books, visual novels).
// detected: completion is read from existing activity tables (SRS, quizzes…),
//   and can also be credited by hand when the activity happened outside the app.
// manual: a plain tick (target 1) or a counter; every custom item is manual.
export type ChecklistKind = 'mediaLog' | 'mediaSession' | 'detected' | 'manual'

// What one period of one item (or one whole day) came to.
// done: hit the target. missed: due, over, not hit. skipped: the user skipped
// it (or the day). off: not scheduled, or the item was not on the board then.
// pending: the current period, due, not hit yet. future: after today.
export type ChecklistPeriodState = 'done' | 'missed' | 'skipped' | 'off' | 'pending' | 'future'

// What one progress log did, so the caller can say "rewatch #3 started" instead
// of silently resetting a finished title's progress to 1.
export interface MediaProgressLogged {
  logId: number | null // null when no checklist item covers this media type
  title: string
  startedRewatch: boolean
  rewatchCount: number
  progress: number
  status: string | null
}

// One logged event in the viewed period. `title` falls back to the snapshot
// cached in the log payload when the media row has since been deleted.
export interface ChecklistLogEntry {
  id: number
  mediaId: number | null
  title: string | null
  amount: number
  createdAt: string
}

// A one-click log target for a media item: what was logged last, then what is
// in progress.
export interface ChecklistSuggestion {
  mediaId: number
  title: string
  coverPath: string | null
}

export interface ChecklistStreak {
  current: number
  longest: number
}

// One enabled board row, fully hydrated for the viewed period: def facts are
// re-sent so the page can render straight from this payload.
export interface ChecklistTaskStatus {
  id: number // checklist_task.id: the remove/skip/schedule target
  key: string
  cadence: ChecklistCadence
  label: string
  hint: string
  note: string | null // custom items only
  unit: string | null // 'min', 'sets'… shown after the target
  kind: ChecklistKind
  customId: number | null // checklist_custom.id for a custom item
  route: string | null // detected: where clicking the row goes
  mediaType: MediaType | null // mediaLog / mediaSession: which picker to open
  target: number // the board's override, or the def's default
  defaultTarget: number // what "reset" goes back to
  days: number | null // daily weekday mask (bit = getUTCDay()); null = every day
  due: boolean // scheduled in the viewed period (weeklies always are)
  skipped: boolean // the item (or the whole day) is skipped in the viewed period
  detected: number // the auto-counted part of `progress` (0 for other kinds)
  credited: number // the logged/ticked/hand-credited part of `progress`
  progress: number // detected + credited, within the viewed period
  done: boolean
  state: ChecklistPeriodState
  entries: ChecklistLogEntry[] // logged episodes / ticks / hand-added credits
  streak: ChecklistStreak // in days for a daily item, in weeks for a weekly one
  rate: { done: number; due: number } // last 30 days / 13 weeks, skipped excluded
  strip: { period: string; state: ChecklistPeriodState }[] // viewed week's days, or the last 7 weeks
  suggestions: ChecklistSuggestion[] // media kinds only
}

export interface ChecklistDayCell {
  day: string
  state: ChecklistPeriodState
  done: number
  due: number
}

export interface ChecklistStatus {
  today: string
  day: string // the viewed day (today unless the user stepped back)
  week: { start: string; end: string } // the viewed day's week, Saturday..Friday
  restDay: boolean // the viewed day is skipped as a whole
  summary: { done: number; due: number } // the viewed day's due dailies
  daily: ChecklistTaskStatus[]
  weekly: ChecklistTaskStatus[]
  streak: ChecklistStreak // fully-complete days; skipped and off days bridge
  weekDays: ChecklistDayCell[] // the viewed week, Saturday..Friday
  history: { day: string; count: number; skipped: boolean }[] // dailies done per day
}

// A user-defined item. target 1 renders as a checkbox, anything higher as a
// counter in `unit`.
export interface ChecklistCustomInput {
  label: string
  unit: string | null
  target: number
  note: string | null
}

// ---- English dictionary (/english: dictionaryapi.dev lookup + saved words) ----

export interface EnDictDef {
  definition: string
  example: string | null
  synonyms: string[]
}

export interface EnDictMeaning {
  partOfSpeech: string
  definitions: EnDictDef[]
  synonyms: string[] // meaning-level synonyms (beyond the per-definition ones)
}

export interface EnDictEntry {
  word: string
  phonetic: string | null // IPA, e.g. /ˈsʌn.sɛt/
  meanings: EnDictMeaning[]
  source: 'offline' | 'online' // offline = installed WordNet, online = dictionaryapi.dev
}

// The installed offline English dictionary (WordNet + CMUdict), or null when
// lookups still go online. Mirrors SentenceBankInfo.
export interface EnglishDictInfo {
  source: string // 'wordnet'
  version: string | null
  lemmaCount: number
  synsetCount: number
  pronCount: number
  importedAt: string
}

export interface EnWordInput {
  word: string
  phonetic?: string | null
  pos?: string | null
  meaning: string
  example?: string | null
}

export interface EnWord {
  id: number
  word: string
  phonetic: string | null
  pos: string | null
  meaning: string
  example: string | null
  createdAt: string
  // SRS state — every saved word is a card in the /english/review deck.
  status: SrsStatus
  learningStep: number
  dueAt: string | null
  intervalDays: number
  ease: number // legacy SM-2 value; FSRS schedules from stability/difficulty
  reps: number
  lapses: number
  lastReviewedAt: string | null
  // FSRS memory state (src/shared/srs.ts); null until the first answer
  stability: number | null
  difficulty: number | null
}

// Deck page row: the saved word plus its frequency rank (null without the
// frequency pack, or for phrases/proper nouns the pack does not list).
export interface EnDeckWord extends EnWord {
  rank: number | null
}

export interface EnReviewQueue {
  due: EnWord[]
  fresh: EnWord[] // 'new' cards, oldest saves first
}

export interface EnReviewOutcome {
  wordId: number
  status: SrsStatus
  intervalDays: number
  dueAt: string
  state: SrsState // see JpReviewOutcome
}

export interface EnSrsStats {
  dueCount: number
  newCount: number
  totalCount: number
  reviewedToday: number // distinct words reviewed today (local)
}

// ---- English tests (/english/vocab, /english/spelling) ----
// Pools built in main (src/main/englishDrills.ts) from the WordNet +
// frequency packs in dictionaries.db, or from the user's saved words.

export type EnBand = 'upper' | 'advanced' | 'rare'
export type EnVocabMode = 'word2def' | 'def2word' | 'synonyms'
export type EnPoolSource = { kind: 'band'; band: EnBand } | { kind: 'myWords' }

export interface EnVocabPoolRequest {
  mode: EnVocabMode
  source: EnPoolSource
  limit: number
}

// One ready question; the renderer shuffles answer + distractors into options.
export interface EnVocabQuestion {
  word: string
  pos: string | null
  def: string
  ipa: string | null
  rank: number | null // frequency rank (null for myWords)
  prompt: string
  answer: string
  distractors: string[] // exactly 3
}

export interface EnSpellingPoolRequest {
  source: EnPoolSource
  limit: number
}

export interface EnSpellingItem {
  word: string
  def: string
  ipa: string | null
  pos: string | null
  rank: number | null
}

// The installed English frequency pack (OpenSubtitles ranks), or null.
export interface EnFreqInfo {
  source: string // 'opensubtitles'
  revision: string | null
  wordCount: number
  importedAt: string
}

// ---- English writing practice (/english/writing) ----

export interface EnWritingCorrection {
  before: string
  after: string
  why: string
  // Constrained to the six EnMechanicsCategory keys so the error log is a
  // tally over a controlled vocabulary rather than a keyword-match guess.
  // null when the model returned something outside the set.
  category: string | null
}

// Tally of graded writing corrections by mechanics category — "your last 20
// submissions: 14 comma splices, 9 article slips".
export interface EnErrorTally {
  submissions: number
  corrections: number
  byCategory: { category: string; count: number }[]
}

export interface EnWritingFeedback {
  // null = the model returned nothing usable for that dimension. Reported as
  // "—" rather than 0, and excluded from the row's mean: a missing score is
  // not a bad score, and it must not cost the learner their graded essay.
  scores: {
    grammar: number | null // 0-10
    vocabulary: number | null
    coherence: number | null
    register: number | null
  }
  corrections: EnWritingCorrection[]
  modelRewrite: string
  overall: string
}

export interface EnWritingEntry {
  id: number
  promptKey: string
  promptTitle: string
  submission: string
  feedback: EnWritingFeedback
  score: number | null // mean of the four rubric scores
  createdAt: string
}

// ---- Programming learn section (/programming) ----
// Content lives in src/shared/programming/; the DB only stores completion.

export interface ProgLessonProgress {
  lessonKey: string // FROZEN '<courseKey>/<lessonKey>'
  completedAt: string
}

// One finished lesson self-check (every question answered). Append-only.
export interface ProgAttempt {
  lessonKey: string
  score: number
  total: number
  at: string
}

// The CLI drill's weak-command memory, keyed by cheatsheet entry.
export interface ProgCliMiss {
  cmdKey: string // FROZEN '<sheetKey>/<answers[0]>'
  misses: number
  lastAt: string
}
export interface ProgCliRoundInput {
  missed: string[] // cmd keys missed at least once this round
  correct: string[] // cmd keys answered right first try
}

// Solved sandbox exercises / golf puzzles. `kind` values are FROZEN.
export type ProgSolveKind = 'sql' | 'regex'
export interface ProgSolve {
  kind: ProgSolveKind
  key: string
  best: number | null // regex: shortest pattern length; sql: null
  answer: string | null // the winning pattern / the accepted SQL
  solvedAt: string
}
export interface ProgSolveInput {
  kind: ProgSolveKind
  key: string
  best?: number | null
  answer?: string | null
}

// The SQL sandbox: one query against the seeded in-memory dataset.
export interface SqlRunInput {
  exerciseKey: string
  sql: string
}
export type SqlCell = string | number | null
export interface SqlTable {
  columns: string[]
  rows: SqlCell[][]
  truncated: boolean
}
export type SqlMismatch = 'columns' | 'rowCount' | 'rows' | 'order' | null
export interface SqlRunResult extends SqlTable {
  ms: number
  correct: boolean
  mismatch: SqlMismatch
  expectedColumns: string[]
  error: string | null // validation / SQL error / timeout — rows empty when set
}

// ---- Wrestling section (/wrestling) ----
// A Wikipedia-sourced wiki (events / matches / wrestlers / stables) plus a
// local collection of video files attached per event. Promotion vocabulary is
// code — src/shared/wrestling.ts; the tables are promotion-agnostic.

export type WrestlingPromotionId = 'wwe' | 'wcw' | 'ecw' | 'tna' | 'roh' | 'njpw' | 'aew'

// How a match ended. 'decision' covers every match with a winning side (pin,
// submission, DQ, countout, rumble); the distinction the wiki actually needs is
// "is there a winner", and the prose in `resultText` keeps the detail.
export type WrestlingOutcome = 'decision' | 'draw' | 'nocontest' | 'unknown'

// Where a match sat on the card. null = main card; the values mirror the
// results template's noteN= markers.
export type WrestlingCardSlot = 'pre' | 'dark' | null

export interface WrestlingEvent {
  id: number
  promotion: WrestlingPromotionId
  name: string
  wikiTitle: string | null // canonical article title — the dedup key
  series: string | null
  eventDate: string | null // ISO yyyy-mm-dd
  venue: string | null
  city: string | null
  attendance: number | null
  buyrate: string | null
  tagline: string | null
  posterPath: string | null
  // Cleaned lead prose as MARKDOWN, with wikilinks normalized to
  // [label](wiki:Target_Title) at import. That form already parses with the
  // existing shared/markdown.ts alternation, so only the renderer's link
  // resolver is new. Targets MUST be underscored — parseInline's href class is
  // [^)\s]+, so a space silently degrades the link to plain text.
  lead: string | null
  localDir: string | null // attached folder, relative to the wrestling root
  favorite: boolean
  matchCount: number
  videoCount: number
}

export interface WrestlingParticipant {
  wrestlerId: number
  name: string
  side: number // 0 = winning side when the match had one
  won: boolean
  isChampion: boolean // the (c) marker
  teamName: string | null
  sortOrder: number
}

export interface WrestlingMatch {
  id: number
  // null = a LOOSE match: a standalone rip with no PPV behind it, which names
  // its own show and date instead.
  eventId: number | null
  showLabel: string | null
  matchDate: string | null
  sortOrder: number
  title: string // denormalized "X vs. Y" — lists, search, and list_item display
  resultText: string | null // original results cell, markup stripped
  stipulation: string | null
  championship: string | null
  durationSeconds: number | null
  outcome: WrestlingOutcome
  method: string | null // "pinfall", "submission", … null when the cell didn't say
  cardSlot: WrestlingCardSlot
  cardLabel: string | null // the results table's |caption ("Night 1")
  rating: number | null // personal 0-5 stars; null = unrated
  favorite: boolean
  videoId: number | null
  participants: WrestlingParticipant[]
}

export interface WrestlingWrestler {
  id: number
  name: string
  wikiTitle: string | null
  realName: string | null
  birthDate: string | null
  debutYear: number | null
  billedFrom: string | null
  height: string | null
  photoPath: string | null
  bio: string | null
  detailFetchedAt: string | null // null = stub created from a link, never fetched
  favorite: boolean
  matchCount: number
}

// One organisation's worth of honours, as the article groups them.
export interface WrestlingHonourGroup {
  org: string
  items: string[]
}

// A wrestler's win/loss record over the matches we hold. Draws and no-contests
// count in neither column, which is why they are reported separately.
export interface WrestlingRecord {
  wins: number
  losses: number
  draws: number
  total: number
}

export interface WrestlingWrestlerDetail extends WrestlingWrestler {
  honours: WrestlingHonourGroup[]
  record: WrestlingRecord
  championships: string[] // distinct titles held in matches they won
}

export interface WrestlingStable {
  id: number
  name: string
  wikiTitle: string | null
  promotion: WrestlingPromotionId | null
  lead: string | null
  imagePath: string | null
  favorite: boolean
  members: { wrestlerId: number; name: string; sortOrder: number }[]
}

// A local video attached to an event. Mirrors VideoFile's shape minus the
// media/season fields; playback goes through the shared video pipeline.
export interface WrestlingVideo {
  id: number
  eventId: number | null
  filePath: string // relative to the wrestling root
  title: string
  number: number | null
  sortOrder: number
  duration: number | null
  width: number | null
  height: number | null
  videoCodec: string | null
  audioCodec: string | null
  container: string | null
  playability: VideoPlanAction | null
  resumeSeconds: number | null
  // Set automatically when a file plays to the end. Deliberately has NO toggle
  // in the UI (the user asked for no watched-marks) — it exists to drive the
  // event page's "continue where you left off" row.
  watchedAt: string | null
}

export interface WrestlingEventDetail extends WrestlingEvent {
  matches: WrestlingMatch[]
  videos: WrestlingVideo[]
}

// A match carrying its event's identity — the cross-event browse rows
// (a wrestler's career, the top-rated list).
export interface WrestlingMatchWithEvent extends WrestlingMatch {
  eventName: string
  eventDate: string | null
}

export type WrestlingMatchLocation =
  | { kind: 'event'; eventId: number }
  | { kind: 'loose' }

export type WrestlingFavoriteKind = 'event' | 'match' | 'wrestler' | 'stable'

// Wikipedia's two chronologies, derived from the library rather than from the
// article's own lastevent/nextevent links so a neighbour is never a dead link
// to an event that was never imported.
export interface WrestlingNeighbour {
  id: number
  name: string
  eventDate: string | null
}

export interface WrestlingChronology {
  prev: WrestlingNeighbour | null // previous show this promotion ran
  next: WrestlingNeighbour | null
  seriesName: string | null // "WrestleMania", "Starrcade"
  seriesPrev: WrestlingNeighbour | null // the same show, a year earlier
  seriesNext: WrestlingNeighbour | null
}

// One resolved wiki link. Lead prose carries [label](wiki:Target_Title); this
// says whether that target is something we actually hold, so the renderer can
// link it or grey it out (the RelatedSection resolved-vs-greyed precedent).
// Shaped as the generic form an app-wide wiki would reuse unchanged.
export interface WrestlingLinkTarget {
  title: string // the wiki: target, underscored, exactly as it appeared
  kind: 'event' | 'wrestler' | null // null = we don't have it
  id: number | null
}

export interface WrestlingOverview {
  promotions: {
    promotion: WrestlingPromotionId
    eventCount: number
    firstYear: number | null
    lastYear: number | null
    ownedCount: number // events with at least one attached local file
  }[]
  totals: { events: number; matches: number; wrestlers: number; rated: number }
}

export interface WrestlingFavorites {
  matches: WrestlingMatchWithEvent[]
  wrestlers: WrestlingWrestler[]
}

// Creating/editing a loose match: the file is picked in main, the rest is
// what the user types.
export interface WrestlingLooseMatchInput {
  title: string
  showLabel?: string | null
  matchDate?: string | null
  stipulation?: string | null
  wrestlerIds?: number[] // side 0 first; winner is whoever `winnerIds` names
  winnerIds?: number[]
}

// ---- Wrestling clip shelf ----
// Frozen keys (stored in wrestling_clip.kind).
export type WrestlingClipKind = 'highlight' | 'promo' | 'interview' | 'documentary'
export type WrestlingClipEntityKind = 'wrestler' | 'event' | 'match' | 'promotion'

// A link names a wrestler/event/match by numeric id or a promotion by its frozen
// id. `label` is null when the target has since vanished from the wiki.
export type WrestlingClipLinkRef =
  | { entityKind: 'wrestler' | 'event' | 'match'; entityId: number }
  | { entityKind: 'promotion'; promotionId: WrestlingPromotionId }

export type WrestlingClipLink = WrestlingClipLinkRef & {
  label: string | null
  imagePath: string | null // wrestler photo / event poster, for the card fallback
}

export interface WrestlingClip {
  id: number
  title: string
  kind: WrestlingClipKind
  localPath: string // wrestling/… relative path
  available: boolean // the file is still on disk
  note: string
  framePath: string | null
  favorite: boolean
  tags: string[]
  links: WrestlingClipLink[]
  // Set by forEntity when the clip reaches the page through a linked match
  // rather than a direct link ("via <match title>").
  via: string | null
  createdAt: string
  updatedAt: string
}

export interface WrestlingClipInput {
  id?: number
  title: string
  kind: WrestlingClipKind
  localPath: string
  note?: string
  tags?: string[]
  links: WrestlingClipLinkRef[]
}

export interface WrestlingClipFilter {
  kind?: WrestlingClipKind | null
  tag?: string | null
  favorite?: boolean
  search?: string
  limit?: number
  offset?: number
}

export type WrestlingClipTarget = WrestlingClipLinkRef & { label: string; sub: string | null }

export interface WrestlingEventFilter {
  promotion?: WrestlingPromotionId | null
  search?: string | null
  yearFrom?: number | null
  yearTo?: number | null
  favoriteOnly?: boolean
  ownedOnly?: boolean // has at least one attached video
  sort?: 'date' | 'dateAsc' | 'name' | 'rating'
  limit?: number
  offset?: number
}

// Import runner status — the musicDownload/bulkImport singleton shape, polled
// via wrestling:importStatus (there is no push channel).
export interface WrestlingImportStatus {
  id: number
  state: 'idle' | 'running' | 'done' | 'error' | 'cancelled'
  phase: 'enumerating' | 'fetching' | 'writing' | 'wrestlers'
  promotion: WrestlingPromotionId | null
  done: number
  total: number
  events: number
  matches: number
  wrestlers: number
  failed: number
  message: string | null
}

// ---- Football Archive (/football) ----
// Frozen competition keys are stored in source refs, saved filters and quiz
// settings. Football is a standalone history graph, not a MediaType.
export type FootballCompetitionKey =
  | 'premier-league'
  | 'la-liga'
  | 'serie-a'
  | 'bundesliga'
  | 'fa-cup'
  | 'league-cup'
  | 'champions-league'
  | 'europa-league'
  | 'conference-league'
  | 'world-cup'
  | 'euros'

export type FootballEntityKind = 'competition' | 'team' | 'person' | 'match'
export type FootballPersonRole = 'player' | 'manager' | 'both'
export type FootballCoverageState = 'complete' | 'partial' | 'conflicted' | 'not_supplied'
export type FootballMediaKind =
  | 'clip'
  | 'highlight'
  | 'fullMatch'
  | 'interview'
  | 'documentary'
export type FootballSource =
  | 'engsoccerdata'
  | 'openfootball'
  | 'international_results'
  | 'wikimedia'
  | 'wikidata'
  | 'api-football'
  | 'statsbomb'
  | 'wyscout'
  | 'transfermarkt'
  | 'schochastics'
export type FootballExternalProvider = 'fotmob' | 'website'

export interface FootballCompetition {
  id: number
  key: FootballCompetitionKey
  name: string
  shortName: string | null
  country: string | null
  scope: 'domestic' | 'continental' | 'international'
  format: 'league' | 'cup'
  startYear: number | null
  lineageNote: string | null
  summary: string | null
  currentSeasonId: number | null
  seasonCount: number
  matchCount: number
  favorite: boolean
  latestSeason: string | null
  goalCount: number
  imagePath: string | null
  /** Winner of the most recent season with a verified champion. */
  holder: FootballTeamSummary | null
  /** Every club tied on the most verified titles. */
  titleLeaders: { teams: FootballTeamSummary[]; titles: number } | null
}

export interface FootballEra {
  id: number
  competitionId: number
  name: string
  startSeason: string | null
  endSeason: string | null
  pointsWin: number | null
  pointsDraw: number | null
  rankRules: string | null
  narrative: string | null
  sortOrder: number
}

export type FootballSeasonStatus = 'upcoming' | 'current' | 'complete' | 'void'

export interface FootballSeason {
  id: number
  competitionId: number
  competitionKey: FootballCompetitionKey
  competitionName: string
  key: string
  label: string
  startDate: string | null
  endDate: string | null
  status: FootballSeasonStatus
  editionNumber: number | null
  teamCount: number | null
  championVerified: boolean
  champion: FootballTeamSummary | null
  runnerUp: FootballTeamSummary | null
  narrative: string | null
  dataRevision: string | null
  matchCount: number
}

export interface FootballTeamSummary {
  id: number
  name: string
  shortName: string | null
  country: string | null
  isNational: boolean
  imagePath: string | null
  /** Official colours from reference data; the renderer falls back to its curated map. */
  colors: { primary: string; secondary: string | null } | null
  favorite: boolean
}

export interface FootballPersonSummary {
  id: number
  name: string
  role: FootballPersonRole
  nationality: string | null
  imagePath: string | null
  favorite: boolean
  enrichmentState: 'not_requested' | 'queued' | 'ready' | 'error'
  quizPack: boolean
}

export interface FootballTenure {
  id: number
  personId: number
  person: FootballPersonSummary | null
  team: FootballTeamSummary
  role: 'player' | 'manager'
  startDate: string | null
  endDate: string | null
  loan: boolean
  appearances: number | null
  goals: number | null
  verified: boolean
  complete: boolean
  sortOrder: number
}

export type FootballMatchStatus =
  | 'scheduled'
  | 'live'
  | 'finished'
  | 'postponed'
  | 'cancelled'
  | 'abandoned'
  | 'awarded'

export interface FootballMatchSummary {
  id: number
  seasonId: number
  competitionId: number
  competitionKey: FootballCompetitionKey
  competitionName: string
  seasonLabel: string
  /** The season's frozen key ("2003/04"); every competition of one season shares it. */
  seasonKey: string
  stageId: number | null
  stageName: string | null
  home: FootballTeamSummary
  away: FootballTeamSummary
  kickoffAt: string | null
  matchDate: string
  round: string | null
  status: FootballMatchStatus
  homeScore: number | null
  awayScore: number | null
  homeExtraTime: number | null
  awayExtraTime: number | null
  homePenalties: number | null
  awayPenalties: number | null
  favorite: boolean
  watchedAt: string | null
  rating: number | null
  eventCoverage: FootballCoverageState
  conflicted: boolean
}

export interface FootballLineupEntry {
  id: number
  teamId: number
  person: FootballPersonSummary
  role: 'player' | 'manager'
  starter: boolean
  shirt: number | null
  position: string | null
  captain: boolean
  sortOrder: number
}

export interface FootballMatchEvent {
  id: number
  teamId: number | null
  person: FootballPersonSummary | null
  relatedPerson: FootballPersonSummary | null
  type: string
  detail: string | null
  minute: number | null
  extraMinute: number | null
  ownGoal: boolean
  penalty: boolean
  scoreHome: number | null
  scoreAway: number | null
  sortOrder: number
  /** The overlay that wrote the row ('schochastics'); null for every other writer. */
  source: string | null
  /** Shown when `person` is null: a short name the source could not match ("Neville G."). */
  personName: string | null
  relatedPersonName: string | null
}

export interface FootballStanding {
  team: FootballTeamSummary
  seasonId?: number
  seasonLabel?: string
  seasonKey?: string
  competitionKey?: FootballCompetitionKey
  competitionName?: string
  rank: number | null
  rankOfficial: boolean
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalDifference: number
  points: number
  deduction: number
  note: string | null
  /** Order in the stored table: official rank when supplied, otherwise points, goal difference, goals. */
  position?: number
  teamCount?: number
  /** Derived from the archive: what the team played the following season. */
  fate?: FootballSeasonFate | null
}

export type FootballSeasonFate =
  | 'champions-league'
  | 'europa-league'
  | 'conference-league'
  | 'relegated'

export interface FootballTransfer {
  id: number
  date: string | null
  season: string | null
  from: FootballTeamSummary | null
  to: FootballTeamSummary | null
  fromName: string
  toName: string
  /** Euros; null for free, loan or undisclosed moves. */
  fee: number | null
  marketValue: number | null
}

export interface FootballHeadToHead {
  opponent: FootballTeamSummary
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
}

export interface FootballSeasonGoals {
  seasonId: number
  seasonLabel: string
  competitionKey: FootballCompetitionKey
  goals: number
}

export interface FootballOnThisDay {
  match: FootballMatchSummary
  events: FootballMatchEvent[]
}

export interface FootballJournalStats {
  logged: number
  thisYear: number
  averageRating: number | null
  mostWatched: FootballTeamSummary | null
}

export interface FootballHonour {
  id: number
  competitionId: number
  competitionKey: FootballCompetitionKey
  competitionName: string
  seasonId: number | null
  seasonLabel: string | null
  team: FootballTeamSummary | null
  person: FootballPersonSummary | null
  title: string
  placement: 'winner' | 'runner-up' | 'individual'
  verified: boolean
  shared: boolean
}

export interface FootballCoverage {
  id: number
  competitionId: number | null
  competitionKey: FootballCompetitionKey | null
  competitionName: string | null
  seasonId: number | null
  source: FootballSource
  facet: string
  state: FootballCoverageState
  itemCount: number | null
  expectedCount: number | null
  note: string | null
  revision: string | null
  checkedAt: string
}

export interface FootballSourceRef {
  id: number
  source: FootballSource
  externalId: string
  sourceUrl: string | null
  revision: string | null
  checksum: string | null
  fetchedAt: string | null
}

export interface FootballArticle {
  id: number
  title: string
  body: string | null
  sourceUrl: string
  revision: string | null
  license: string | null
  attribution: string | null
  state: 'not_requested' | 'queued' | 'ready' | 'error'
  fetchedAt: string | null
}

export interface FootballMediaLink {
  entityKind: FootballEntityKind
  entityId: number
  label: string | null
}

export interface FootballMedia {
  id: number
  title: string
  kind: FootballMediaKind
  localPath: string | null
  url: string | null
  note: string | null
  links: FootballMediaLink[]
  createdAt: string
  updatedAt: string
}

export interface FootballMediaInput {
  id?: number
  title: string
  kind: FootballMediaKind
  localPath?: string | null
  url?: string | null
  note?: string | null
  links: Array<{ entityKind: FootballEntityKind; entityId: number }>
}

export interface FootballExternalLink {
  id: number
  entityKind: FootballEntityKind
  entityId: number
  provider: FootballExternalProvider
  label: string | null
  url: string
}

export interface FootballJournalInput {
  watchedAt?: string | null
  rating?: number | null
  note?: string | null
}

export interface FootballMatchDetail extends FootballMatchSummary {
  homeHalftime: number | null
  awayHalftime: number | null
  aggregateHome: number | null
  aggregateAway: number | null
  awarded: boolean
  venue: string | null
  city: string | null
  attendance: number | null
  referee: string | null
  homeFormation: string | null
  awayFormation: string | null
  homeManager: string | null
  awayManager: string | null
  lineupCoverage: FootballCoverageState
  lineups: FootballLineupEntry[]
  events: FootballMatchEvent[]
  note: string | null
  media: FootballMedia[]
  externalLinks: FootballExternalLink[]
  sources: FootballSourceRef[]
  /** League table from results dated before this match; null outside league competitions. */
  tableBefore: FootballTableBefore | null
}

export interface FootballTableBeforeRow {
  team: FootballTeamSummary
  position: number
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalDifference: number
  points: number
  /** Last five results before this match, oldest first. */
  form: Array<'W' | 'D' | 'L'>
}

export interface FootballTableBefore {
  rows: FootballTableBeforeRow[]
  /** Finished, scored matches dated before this one that the table counts. */
  matchesCounted: number
  pointsForWin: number
}

/** One club's matches in one season, across every competition, oldest first. */
export interface FootballClubSeason {
  team: FootballTeamSummary
  seasonKey: string
  matches: FootballMatchSummary[]
  /** Finished or awarded matches: the ones that count toward watch progress. */
  playedCount: number
  watchedCount: number
  /** The first played match not yet watched; fixtures and cancelled games are skipped. */
  nextUnwatchedId: number | null
  /** Matches with full-match footage attached. */
  fullMatchIds: number[]
  /** Every season key the club has matches in, oldest first. */
  seasons: string[]
  /** Competitions with matches this season. */
  competitionKeys: FootballCompetitionKey[]
}

/** Where a followed club's season watch-through stands. */
export interface FootballContinueWatching {
  team: FootballTeamSummary
  seasonKey: string
  watched: number
  /** Played matches of the season. */
  total: number
  next: FootballMatchSummary
}

export interface FootballTopScorer {
  rank: number
  person: FootballPersonSummary
  team: FootballTeamSummary | null
  goals: number
  tied: boolean
}

export interface FootballSeasonDetail extends FootballSeason {
  eras: FootballEra[]
  stages: Array<{ id: number; name: string; kind: string; sortOrder: number }>
  standings: FootballStanding[]
  matches: FootballMatchSummary[]
  topScorers: FootballTopScorer[]
  honours: FootballHonour[]
  coverage: FootballCoverage[]
  article: FootballArticle | null
}

export interface FootballCompetitionDetail extends FootballCompetition {
  eras: FootballEra[]
  seasons: FootballSeason[]
  honours: FootballHonour[]
  media: FootballMedia[]
  externalLinks: FootballExternalLink[]
  coverage: FootballCoverage[]
  article: FootballArticle | null
}

export interface FootballTeamDetail extends FootballTeamSummary {
  foundedYear: number | null
  venue: string | null
  venueCapacity: number | null
  bio: string | null
  enrichmentState: 'not_requested' | 'queued' | 'ready' | 'error'
  tenures: FootballTenure[]
  honours: FootballHonour[]
  matches: FootballMatchSummary[]
  seasonRecords: FootballStanding[]
  scorers: FootballTopScorer[]
  rivals: FootballHeadToHead[]
  media: FootballMedia[]
  externalLinks: FootballExternalLink[]
  article: FootballArticle | null
}

export interface FootballPersonDetail extends FootballPersonSummary {
  birthDate: string | null
  position: string | null
  heightCm: number | null
  birthPlace: string | null
  foot: string | null
  transfers: FootballTransfer[]
  deathDate: string | null
  bio: string | null
  tenures: FootballTenure[]
  honours: FootballHonour[]
  appearances: FootballMatchSummary[]
  goalsBySeason: FootballSeasonGoals[]
  goalTotal: number
  matchTotal: number
  scoredIn: Array<{ match: FootballMatchSummary; goals: number }>
  media: FootballMedia[]
  externalLinks: FootballExternalLink[]
  article: FootballArticle | null
}

/** When each setup step last finished (ISO), or null when it never has. */
export type FootballSetupState = Record<FootballSetupStep, string | null>

/** Freshness of the keyless current-season fixtures and results. */
export interface FootballFixturesState {
  updatedAt: string | null
  latestResult: string | null
}

export interface FootballOverview {
  installed: boolean
  setup: FootballSetupState
  fixtures: FootballFixturesState
  competitions: FootballCompetition[]
  currentMatches: FootballMatchSummary[]
  recentJournal: FootballMatchSummary[]
  continueWatching: FootballContinueWatching[]
  recentMedia: FootballMedia[]
  onThisDay: FootballOnThisDay | null
  journal: FootballJournalStats
  totals: { seasons: number; matches: number; teams: number; people: number }
  coverage: FootballCoverage[]
  lastSyncAt: string | null
}

export interface FootballCurrentSnapshot {
  matches: FootballMatchSummary[]
  standings: FootballStanding[]
  topScorers: FootballTopScorer[]
  coverage: FootballCoverage[]
  entitlement: FootballEntitlement | null
  lastRefreshAt: string | null
  quota: FootballQuota
}

export interface FootballEntityFilter {
  search?: string | null
  competitionKey?: FootballCompetitionKey | null
  seasonId?: number | null
  country?: string | null
  role?: FootballPersonRole | null
  favoriteOnly?: boolean
  limit?: number
  offset?: number
}

export interface FootballMatchFilter extends FootballEntityFilter {
  dateFrom?: string | null
  dateTo?: string | null
  teamId?: number | null
  status?: FootballMatchStatus | null
  watchedOnly?: boolean
  /** Earliest match first instead of the newest. */
  oldestFirst?: boolean
}

export interface FootballSearchResults {
  competitions: FootballCompetition[]
  seasons: FootballSeason[]
  teams: FootballTeamSummary[]
  people: FootballPersonSummary[]
  matches: FootballMatchSummary[]
}

export interface FootballEntitlement {
  competitionKey: FootballCompetitionKey
  season: string
  entitled: boolean
  fixtures: boolean
  standings: boolean
  events: boolean
  lineups: boolean
  topScorers: boolean
  message: string | null
  checkedAt: string
}

export interface FootballQuota {
  date: string
  limit: number
  used: number
  remaining: number
  backlog: number
}

/** The three steps of Football setup, in the order they run. */
export type FootballSetupStep = 'history' | 'detail' | 'events' | 'pictures'

export type FootballSyncKind =
  | 'setup'
  | 'fixtures'
  | 'history'
  | 'current'
  | 'deepPack'
  | 'playerQuizPack'
  | 'enrich'
  | 'artwork'
  | 'transfermarkt'

export interface FootballSyncRequest {
  kind: FootballSyncKind
  competitionKeys?: FootballCompetitionKey[]
  deepSource?: 'statsbomb' | 'wyscout'
  seasonKey?: string
  entityKind?: 'team' | 'person'
  entityId?: number
  /** For `setup`: the steps to run; omitted means every step not yet completed. */
  setupSteps?: FootballSetupStep[]
}

export interface FootballSyncStatus {
  id: number
  state: 'idle' | 'running' | 'pausing' | 'paused' | 'done' | 'error' | 'cancelled'
  kind: FootballSyncKind | null
  phase: 'preparing' | 'downloading' | 'validating' | 'writing' | 'quota' | null
  source: FootballSource | null
  competitionKey: FootballCompetitionKey | null
  done: number
  total: number
  requests: number
  imported: number
  conflicts: number
  message: string | null
  /** Set while a `setup` run is going: which of its steps is running. */
  setupStep: { step: FootballSetupStep; index: number; count: number } | null
}

export interface FootballConflict {
  id: number
  entityKind: string
  entityId: number | null
  entityLabel: string | null
  facet: string
  sourceA: FootballSource
  valueA: string | null
  sourceB: FootballSource
  valueB: string | null
  status: 'open' | 'resolved' | 'ignored'
  resolution: string | null
  createdAt: string
  /** For an open person identity conflict: the quarantined person and everyone sharing a name. */
  subject: FootballConflictCandidate | null
  candidates: FootballConflictCandidate[]
}

export interface FootballConflictCandidate {
  id: number
  name: string
  teams: string[]
  firstYear: number | null
  lastYear: number | null
}

export interface FootballIdentityRepair {
  merged: number
  removed: number
  resolved: number
}

export type FootballConflictResolution =
  | { action: 'acceptSourceA' }
  | { action: 'acceptSourceB' }
  | { action: 'keepSeparate' }
  | { action: 'mergeEntity'; targetEntityId: number }
  | { action: 'ignore' }

export interface FootballSyncOverview {
  installed: boolean
  status: FootballSyncStatus
  quota: FootballQuota
  entitlements: FootballEntitlement[]
  coverage: FootballCoverage[]
  conflicts: FootballConflict[]
  playerQuizEligible: number
  playerQuizTarget: number
  setup: FootballSetupState
  artwork: {
    competitionsWithLogo: number
    teams: number
    teamsWithCrest: number
    teamsWithColors: number
    peopleWithPortrait: number
  }
  lastRuns: Array<{
    id: number
    kind: FootballSyncKind
    source: FootballSource
    state: string
    startedAt: string
    finishedAt: string | null
    itemCount: number
    message: string | null
  }>
}

// ---- player bridge (OS media controls + pop-out widget) ----

// What a remote surface (widget pill, Windows thumbbar) may ask the main
// window's player to do. Tagged rather than a bare string union so the one
// verb that carries a value can't be sent without it. Seek stays in-app.
export type PlayerCommand =
  | { kind: 'toggle' }
  | { kind: 'next' }
  | { kind: 'previous' }
  | { kind: 'volume'; value: number } // 0..1

// Compact now-playing state the main window publishes for remote surfaces.
// Deliberately position-free: the pill has no scrubber, so track changes are
// the only IPC traffic. Metadata here is ALREADY display-masked (quiz- tracks
// arrive as "Song Quiz" with no artist/cover — see lib/playerMeta.ts).
export interface PlayerSnapshot {
  trackId: string
  title: string
  artist: string
  coverPath: string | null // navimg-relative; null when masked or coverless
  isPlaying: boolean
  hasNext: boolean
  hasPrev: boolean
  volume: number // 0..1, mirrors the in-app slider
}

export interface SpotifyAudioCandidate {
  url: string
  title: string
  channel: string
  duration: number | null
  /** Credited artists of an official YouTube Music audio track; null for ordinary videos. */
  artist?: string | null
  album?: string | null
}

export interface MusicSourceEvidence {
  albumTitle?: string | null
  url: string
  title: string
  artist: string | null
  channel: string
  duration: number | null
  format: 'opus' | 'm4a' | 'mp3'
  observedAt: number
  accessKey?: string
}

export interface MusicUrlQueueItem {
  id: number
  url: string
  title: string
  phase: 'queued' | 'extraction' | 'transfer' | 'processing' | 'indexing' | 'ready' | 'failed'
  outputPath: string | null
  localTrackId: number | null
  error: string | null
}

/** All entry points enqueue durable work; legacy Spotify methods remain adapters. */
export type MusicQueueInput =
  | { kind: 'entity'; input: SpotifyEntityDownloadInput }
  | { kind: 'playlist'; input: SpotifyDownloadInput }
  | { kind: 'url'; input: MusicDownloadInput }
export type MusicSourceReference = { sourceKind: 'playlistItem' | 'entityTrack'; trackId: number }

// Personal reading progress never substitutes for a VN's tracked minutes.
export interface VnReadingNodeInput {
  parentId: number | null
  kind: 'route' | 'chapter' | 'ending'
  title: string
  status: 'planned' | 'reading' | 'completed' | 'skipped'
  rating: number | null
  notes: string
  completedOn: string | null
}
export interface VnReadingNode extends VnReadingNodeInput { id: number; sortOrder: number }
export interface VnReadingResume { nodeId: number | null; saveSlot: string; recap: string }
export interface VnNoteInput {
  nodeId: number | null
  entryDate: string
  category: 'reaction' | 'theory' | 'question' | 'quote' | 'recap'
  body: string
  imageData: string | null
}
export interface VnNote extends VnNoteInput { id: number }
export interface VnReadingOverview {
  title: string
  generalNotes: string | null
  nodes: VnReadingNode[]
  resume: VnReadingResume
}
export interface VnNotePage { notes: VnNote[]; total: number }

export interface WrestlingJourneyInput { title: string; description: string }
export interface WrestlingJourneySummary extends WrestlingJourneyInput { id: number; steps: number; watched: number }
export interface WrestlingJourneyStepInput {
  kind: 'event' | 'match' | 'segment'
  linkedId: number | null
  title: string
  stepDate: string | null
  notes: string
  sourceUrl: string
}
export interface WrestlingJourneyViewing { id: number; watchedOn: string; notes: string }
export interface WrestlingJourneyStep extends WrestlingJourneyStepInput {
  id: number
  hasLocalFile: boolean
  filePath: string | null
  videos: { id: number; title: string }[]
  viewings: WrestlingJourneyViewing[]
}
export interface WrestlingJourneyDetail extends WrestlingJourneySummary { entries: WrestlingJourneyStep[] }
export interface WrestlingJourneyTemplate { key: string; title: string; description: string; entries: WrestlingJourneyStepInput[] }
export interface WrestlingJourneyTarget { id: number; title: string; date: string | null }

export interface VnCaptureInput { title: string; body: string; nodeId: number | null; capturedOn: string }
export interface VnCaptureSummary { id: number; title: string; nodeId: number | null; capturedOn: string; characters: number }
export interface VnCapture extends VnCaptureInput { id: number }

export interface VnDiscoverFilter { query: string; language: string; platform: string; length: number | null; minRating: number | null; tags: string[]; page: number }
export interface VnDiscoverResult { id: number; title: string; released: string | null; rating: number | null; minutes: number | null; coverUrl: string | null; mediaId: number | null }
export interface VnDiscoverPage { results: VnDiscoverResult[]; more: boolean }
export interface VnTagResult { id: string; name: string }
export interface VnRelease { id: string; title: string; released: string | null; languages: { lang: string; mtl: boolean }[]; platforms: string[]; publishers: string[]; official: boolean; patch: boolean; completeness: string | null }
export interface VnEditionDetail { title: string; sourceId: number | null; languages: string[]; platforms: string[]; fetchedAt: string | null; releases: VnRelease[]; selected: VnRelease | null; notes: string }


// ---- Personal game runs and listening collections ----
export type GameRunKind = 'first' | 'replay' | 'newGamePlus'
export type GameRunState = 'active' | 'paused' | 'completed'
export interface GameRunInput {
  title: string
  kind: GameRunKind
  state: GameRunState
  difficulty: string
  build: string
  objective: string
  stoppedAt: string
  notes: string
}
export interface GameRun extends GameRunInput {
  id: number
  mediaId: number
  createdAt: string
  updatedAt: string
  sessionCount: number
  totalSeconds: number
}
export interface GameRunNoteInput { entryDate: string; body: string }
export interface GameRunNote extends GameRunNoteInput { id: number; runId: number }
export interface GameRunSession {
  id: number
  startedAt: string
  endedAt: string
  duration: number
  runId: number | null
  runTitle: string | null
}
export interface GameRunHistory {
  sessions: GameRunSession[]
  notes: GameRunNote[]
  sessionTotal: number
  noteTotal: number
}
export interface MusicTrackPersonal { trackId: number; standout: boolean; tags: string[] }
export interface MusicSmartRules {
  liked: 'any' | 'liked' | 'unliked'
  playState: 'any' | 'unplayed' | 'played'
  minPlays: number | null
  maxPlays: number | null
  notPlayedDays: number | null
  tags: string[]
  tagMode: 'all' | 'any'
  artist: string
  order: 'title' | 'leastPlayed' | 'recent' | 'oldestPlayed'
  maxTracks: number
}
export interface MusicSmartInput { title: string; description: string; rules: MusicSmartRules }
export interface MusicSmartPlaylist extends MusicSmartInput { id: number }
export interface MusicSmartPreview { items: MusicTrack[]; total: number; matching: number }

// ---- History ----
// Curated content is src/shared/history (schema.ts); these are the main
// process's resolved views of it plus this machine's personal layer.

/** A curated image: the remote URL until the art cache holds a copy. */
export interface HistoryImage {
  url: string
  /** `media/` path once cached. */
  cached: string | null
  credit: string | null
  license: string | null
  page: string | null
  title: string | null
}

/** Everything a card or link needs to show another entity. */
export interface HistoryRefInfo {
  ref: string
  kind: EntityKind
  title: string
  native: { text: string; lang: string } | null
  /** Display years, e.g. "1978 to 1979" or "1902 to 1989". */
  years: string | null
  /** Type label, e.g. "Revolution", "Cleric". */
  sub: string | null
  image: HistoryImage | null
  /** Lane region of events and periods. */
  region: RegionKey | null
  personal: boolean
  /** The ref did not resolve (removed or never existed). */
  missing: boolean
}

/** One page in the Browse index (`/history/browse`). */
export interface HistoryBrowseRow {
  info: HistoryRefInfo
  /** Decimal start year (birth for people), for the era filter and sorting. */
  s: number | null
  regions: RegionKey[]
  /** Label-table key of the page's type (event type, polity type, role, topic…). */
  types: string[]
  /** Events, periods and states only. */
  prominence: 1 | 2 | 3 | null
  read: boolean
  favorite: boolean
  /** Interpretations: the pages they are about; the first is where they show. */
  about: HistoryRefInfo[]
}

export interface HistoryTimelineItem {
  ref: string
  kind: 'event' | 'period' | 'polity'
  title: string
  native: string | null
  typeLabel: string
  /** Decimal years. */
  s: number
  e: number | null
  lane: RegionKey
  regions: RegionKey[]
  prominence: 1 | 2 | 3
  read: boolean
  personal: boolean
  /** Hero or portrait, for the timeline's medallions and hover card. */
  image: HistoryImage | null
}

export interface HistoryDecadeSummary {
  /** A front page: a decade from 1700, a century or half-millennium before (shared/history/buckets.ts). */
  start: number
  span: number
  label: string
  events: number
  read: number
}

/** One historical border version (CShapes); its outline is `shapes[shape]`. */
export interface HistoryMapUnit {
  set: 'world' | 'europe' | 'early'
  name: string
  code: number
  /** Decimal years, end exclusive. */
  from: number
  to: number
  status?: string
  shape: number
  /** [lon, lat] of the label point. */
  label: [number, number]
  capital: string | null
  capitalAt: [number, number] | null
}

export interface HistoryBorders {
  attribution: string
  url: string
  /** Degrees per encoded unit. */
  quantum: number
  /** First year the world set covers; earlier years draw the early layer and Europe. */
  worldFrom: number
  /** Where the 1700-1885 world layer (Cliopatria) comes from, when present. */
  earlyUrl?: string
  /**
   * The first year of the separate pre-1700 file (history:bordersAncient), so the
   * slider can reach back before that file is loaded.
   */
  ancientFrom?: number
  /** Each shape: rings of delta-encoded [x, y, dx, dy, ...] integers. */
  shapes: number[][][]
  units: HistoryMapUnit[]
}

/** An event placed on the map at its first located place. */
export interface HistoryMapPin {
  ref: string
  title: string
  native: string | null
  typeLabel: string
  s: number
  e: number | null
  lane: RegionKey
  prominence: 1 | 2 | 3
  lat: number
  lon: number
  place: string
  image: HistoryImage | null
  read: boolean
}

export interface HistoryOverview {
  items: HistoryTimelineItem[]
  periods: HistoryTimelineItem[]
  decades: HistoryDecadeSummary[]
  counts: {
    events: number
    people: number
    periods: number
    sources: number
    quotes: number
    read: number
    personal: number
  }
  /** Decimal-year extent of the content, null while there is none. */
  range: { min: number; max: number } | null
}

export interface HistoryPortrayalView {
  person: HistoryRefInfo
  characterName: string | null
  /** Library people credited for this character in the linked title. */
  actors: Array<{ personId: number; name: string; characterId: number | null; photo: string | null }>
}

export interface HistoryMediaCard {
  /** Curated media file id, or `mine-<link id>`. */
  key: string
  origin: 'curated' | 'personal'
  personalLinkId: number | null
  mediaType: MediaType
  source: string | null
  externalId: string | null
  title: string
  year: number | null
  /** Remote poster for titles not in the library. */
  poster: string | null
  posterCached: string | null
  library: { id: number; cover: string | null; status: string | null } | null
  kind: MediaLinkKind
  target: HistoryRefInfo
  accuracy: Quote[]
  portrayals: HistoryPortrayalView[]
}

export interface HistoryDecade {
  /** First year of the front page: a decade from 1700, a century or half-millennium before. */
  start: number
  span: number
  /** "1720s", "16th century", "1000–501 BCE". */
  label: string
  lead: HistoryRefInfo[]
  byRegion: Array<{ region: RegionKey; items: HistoryRefInfo[] }>
  /** Events that began in an earlier decade and run into this one. */
  continuing: HistoryRefInfo[]
  born: HistoryRefInfo[]
  died: HistoryRefInfo[]
  media: HistoryMediaCard[]
  read: number
  total: number
}

/** /history/year/:year — the world in one year, from the dates the pages already hold. */
export interface HistoryYear {
  /** Astronomical year: 0 is 1 BCE. */
  year: number
  /** "1514", "480 BCE". */
  label: string
  /** The calendar the year's stored dates are counted in: Julian before the 1582 reform. */
  calendar: 'julian' | 'reform' | 'gregorian'
  /** Lunar Hijri years the year overlaps, from 622. */
  lunarHijri: [number, number] | null
  /** Solar Hijri years the year overlaps; computed back before the 1925 adoption. */
  solarHijri: { from: number; to: number; proleptic: boolean } | null
  /** Events under way during the year, by region. */
  events: Array<{ region: RegionKey; items: HistoryRefInfo[] }>
  /** Periods under way. */
  periods: HistoryRefInfo[]
  /** States in existence, each with the office holders in post that year. */
  states: Array<{ state: HistoryRefInfo; holders: Array<{ person: HistoryRefInfo; title: string }> }>
  born: HistoryRefInfo[]
  died: HistoryRefInfo[]
}

export type HistoryQuizKind = 'historyChronology' | 'historyQuote' | 'historyDate' | 'historyMapState' | 'historyRuler'

/** Read pages only (the default), or every page. */
export type HistoryQuizScope = 'read' | 'all'

export interface HistoryQuizRequest {
  kind: HistoryQuizKind
  seed: number
  length: number
  scope: HistoryQuizScope
}

export interface HistoryQuizChoice {
  key: string
  label: string
  /** `media/` path of a cached picture, when the choice is a page that has one. */
  image: string | null
}

interface HistoryQuizBase {
  key: string
  choices: HistoryQuizChoice[]
  /** The right answer; for a chronology, every key in order. */
  validKeys: string[]
}

export type HistoryQuizQuestion =
  | (HistoryQuizBase & {
      kind: 'historyChronology'
      /** Display year of each choice, shown after the board is locked. */
      years: Record<string, string>
    })
  | (HistoryQuizBase & {
      kind: 'historyQuote'
      /** The page the quote was cut from. */
      ref: string
      text: string
      lang: string
      translation: { text: string; lang: string } | null
      /** Source of the quote, shown once answered. */
      source: string
    })
  | (HistoryQuizBase & { kind: 'historyDate'; ref: string; title: string; image: string | null })
  | (HistoryQuizBase & {
      kind: 'historyMapState'
      ref: string
      event: string
      place: string
      year: number
      /** Borders before 1886 are an approximate reconstruction. */
      approximate: boolean
    })
  | (HistoryQuizBase & {
      kind: 'historyRuler'
      /** The state page. */
      ref: string
      state: string
      /** The office as its holders' pages title it. */
      office: string
      year: number
    })

/** Questions each kind can deal from, for the quiz room. */
export type HistoryQuizCounts = Record<HistoryQuizKind, number>

export interface HistoryArchiveItem {
  /** `<ref>#<suggestion id>` for research items, `file-<row id>` for attachments. */
  key: string
  kind: ArchiveKind
  title: string
  /** Display text (`April 1906`), formatted in main. */
  date: string | null
  credit: string | null
  license: string | null
  page: string | null
  origin: 'research' | 'user'
  state: 'suggested' | 'local' | 'missing'
  rowId: number | null
  /** `history/` path of the local copy. */
  relPath: string | null
  /** Source URL of a suggestion. */
  url: string | null
  bytes: number | null
  durationSec: number | null
}

export interface HistoryMark {
  read: string | null
  favorite: boolean
}

export type HistoryNoteKind = 'note' | 'correction'

export interface HistoryNote {
  ref: string
  body: string
  kind: HistoryNoteKind
  updatedAt: string
}

export interface HistoryNoteRow extends HistoryNote {
  target: HistoryRefInfo
}

/** A page the user looked up and did not find, kept for the next research session. */
export interface HistoryRequestRecord {
  id: number
  /** The name as the user typed it. */
  query: string
  /** Optional note: where they heard it, what they want to know. */
  body: string
  createdAt: string
  doneAt: string | null
}

export interface HistoryRequest extends HistoryRequestRecord {
  /** The catalog page whose name now matches the request, once one exists. */
  resolved: HistoryRefInfo | null
}

export interface HistoryParticipation {
  ref: string
  role: string
  side: string | null
}

export interface HistoryArticleView {
  ref: string
  /** The year to open the map at when the event has a located place, else null. */
  mapYear: number | null
  entity: HistoryArticle
  personal: boolean
  /** Every entity the article mentions, resolved. */
  refs: Record<string, HistoryRefInfo>
  /** Every cited source, by id. */
  sources: Record<string, HistorySource>
  /** Footnote numbering: source ids in order of first citation. */
  sourceOrder: string[]
  hero: HistoryImage | null
  interpretations: HistoryInterpretation[]
  /** Events and periods that are part of this one. */
  children: HistoryRefInfo[]
  /** Relations other entities point at this one. */
  inbound: Array<{ ref: string; rel: string }>
  /** Person pages: the events they took part in. */
  appearsIn: HistoryParticipation[]
  meanwhile: HistoryRefInfo[]
  contemporaries: HistoryRefInfo[]
  media: HistoryMediaCard[]
  archive: HistoryArchiveItem[]
  mark: HistoryMark
  note: HistoryNote | null
  /** Iran-related entities show Solar Hijri dates. */
  solarHijri: boolean
  /** Iran and Middle East entities show lunar Hijri dates between the Hijra and 1925. */
  lunarHijri: boolean
  /** How much of the narrative rests on scholarship from before 1950 (shared/history/sourceAge.ts). */
  datedNarration: { share: number; oldest: number } | null
  /** State pages: holders of the state's offices, in office order. */
  rulers: HistoryRuler[]
  /** State pages: the states that succeeded this one. */
  successors: string[]
  /** State pages: colonies, protectorates and other dependencies. */
  dependencies: string[]
  /** State pages: events the state took part in, in time order. */
  events: string[]
  /** Themes whose thread includes this entity. */
  themes: string[]
  /** Person pages: family ties in both directions, cited (@shared/history/family). */
  family: Array<{ person: string; rel: KinRelation; cites: Cite[] }>
  /** State pages: the rulers joined by parent-child ties; empty unless two ties connect. */
  rulingFamily: HistoryFamilyNode[]
  /** Further reading: works from other traditions (in `sources`, never footnoted). */
  furtherReading: FurtherReading[]
  /** State pages: the state's outline in each border version on the map. */
  territory: HistoryTerritory[]
}

export interface HistoryFamilyNode {
  person: string
  ruler: boolean
  children: HistoryFamilyNode[]
}

export interface HistoryRuler {
  person: string
  title: string
  start: Claim<HistDate> | null
  end: Claim<HistDate> | null
}

export interface HistoryTerritory {
  /** Decimal years, end exclusive. */
  from: number
  to: number
  /** Projected outline (Equal Earth, scale 100) and its bounding box [x, y, w, h]. */
  path: string
  box: [number, number, number, number]
}

/** An event dated to today's month and day, for Home's "On this day". */
export interface HistoryOnThisDay {
  info: HistoryRefInfo
  year: number
  /** Which of the event's dates falls on the day. */
  what: 'began' | 'ended' | 'stage'
}

/** One row of the History themes index. */
export interface HistoryThemeRow {
  info: HistoryRefInfo
  entries: number
  from: number | null
  to: number | null
}

/** A map border unit that has a state page. */
export interface HistoryMapPolity {
  set: 'world' | 'europe' | 'early'
  code: number
  from: number | null
  to: number | null
  ref: string
  title: string
}

export interface HistorySourceRow {
  id: string
  title: string
  type: string
  date: string
  contributors: string
  cited: number
  personal: boolean
}

export interface HistorySourceView {
  source: HistorySource
  personal: boolean
  translationOf: HistorySource | null
  translations: HistorySource[]
  citedBy: Array<HistoryRefInfo & { quotes: number }>
}

export interface HistorySearchHit {
  ref: string
  kind: EntityKind
  title: string
  subtitle: string | null
  image: HistoryImage | null
}

export interface HistoryMediaBacklink {
  target: HistoryRefInfo
  kind: MediaLinkKind
  origin: 'curated' | 'personal'
}

export interface HistoryArchiveJob {
  id: string
  kind: 'attach' | 'download'
  ref: string
  /** Suggestion key for downloads. */
  key: string | null
  title: string
  state: 'running' | 'done' | 'error' | 'cancelled'
  done: number
  total: number
  error: string | null
}

export interface HistoryImageStatus {
  running: boolean
  done: number
  total: number
}

export interface HistorySaveResult {
  ok: boolean
  id: string | null
  issues: Array<{ severity: 'error' | 'warning'; code: string; message: string }>
}

export type HistoryUserEntity = Exclude<HistoryEntity, { kind: 'media' }>

// ---- quotes (/quotes) ----
// Lines the user saved. Rows from the quote table are editable; a VN notebook
// entry filed under 'quote' surfaces here read-only (origin 'vnNotebook', id
// null) and is edited from its VN's reading page.
export type QuoteOrigin = 'manual' | 'book' | 'video'
export type QuoteSpeakerKind = 'character' | 'person' | 'wrestler'

export interface SavedQuote {
  key: string // 'q-<id>' or 'vn-<notebook id>' — unique across both origins
  id: number | null
  origin: QuoteOrigin | 'vnNotebook'
  text: string
  furigana: string | null
  translation: string | null
  locator: string | null
  note: string | null
  favorite: boolean
  themes: string[]
  // The live title when the link still resolves, otherwise the snapshot.
  mediaId: number | null
  mediaType: MediaType | null
  sourceTitle: string | null
  coverPath: string | null
  backgroundPath: string | null
  speakerKind: QuoteSpeakerKind | null
  speakerId: number | null
  speakerName: string | null
  speakerImagePath: string | null
  createdAt: string
}

export interface QuoteFilter {
  mediaId?: number
  characterId?: number
  personId?: number
  wrestlerId?: number
}

export interface QuoteInput {
  text: string
  furigana?: string | null
  translation?: string | null
  mediaId?: number | null
  speakerKind?: QuoteSpeakerKind | null
  speakerId?: number | null
  // Free text when nothing in the library fits; ignored when the matching id
  // resolves, whose current name becomes the snapshot.
  speakerName?: string | null
  sourceTitle?: string | null
  locator?: string | null
  note?: string | null
  favorite?: boolean
  origin?: QuoteOrigin
  themes?: string[]
}

// ---- Kindle (KOReader) — /books/kindle ----

// How NaviHUB reached the device: a mounted folder (Linux gvfs MTP mount, a
// mass-storage Kindle, or a folder the user copied by hand) or the Windows
// shell bridge.
export type KindleTransport = 'filesystem' | 'windows'
export type KoReaderStatus = 'reading' | 'complete' | 'abandoned'
// How a device book is tied to a library book: copied by Send to Kindle, or
// linked by hand. Frozen: stored in kindle_book.origin.
export type KindleBookOrigin = 'sent' | 'linked'

export interface KindleDeviceInfo {
  label: string
  transport: KindleTransport
  // The storage root as this machine sees it, for display only.
  location: string
  hasKoReader: boolean
  freeBytes: number | null
  totalBytes: number | null
}

export interface KindleLinkSuggestion {
  mediaId: number
  title: string
  score: number // 0-1, title similarity
}

export interface KindleDeviceBook {
  key: string // unique per check: the checksum, or 'path:<device path>'
  // Path on the device relative to its storage root ("documents/NaviHUB/x.epub").
  devicePath: string | null
  title: string
  authors: string | null
  partialMd5: string | null
  percent: number | null // 0-1, KOReader's percent_finished
  status: KoReaderStatus | null
  highlights: number
  readSeconds: number
  mediaId: number | null
  mediaTitle: string | null
  mediaCover: string | null // the linked library item's cover_path
  link: KindleBookOrigin | null
  // Library books whose title resembles this one; only for unlinked books.
  suggestions: KindleLinkSuggestion[]
}

// A manga series on the Kindle: the comic files in one folder under
// documents/, linked as a whole to a library manga (kindle_series).
export interface KindleDeviceSeries {
  key: string // the folder under documents/ (frozen: stored in kindle_series)
  name: string
  files: number
  // The highest chapter whose every file is read; null when none is.
  lastChapter: number | null
  chaptersRead: number
  // 'per-volume': chapter numbers restart in each volume; lastChapter is the
  // position counted in volume and chapter order. 'unclear': they restart
  // and some volumes are whole-volume files, so no chapter is offered.
  numbering: 'series' | 'per-volume' | 'unclear'
  volumesRead: number[]
  readSeconds: number
  mediaId: number | null
  mediaTitle: string | null
  mediaCover: string | null // the linked library manga's cover_path
  suggestions: KindleLinkSuggestion[]
}

export interface KindleStatus {
  // null until Check device has run this session, or when nothing was found.
  device: KindleDeviceInfo | null
  checkedAt: string | null
  // Books, and comic files that are not in a series folder; manga chapters
  // are listed under series instead.
  books: KindleDeviceBook[]
  series: KindleDeviceSeries[]
  lastImportAt: string | null
  canUndoImport: boolean
  error: string | null
}

export interface KindlePreviewQuote {
  key: string // '<mediaId>:<fingerprint>'
  kind: 'new' | 'update'
  text: string
  note: string | null
  locator: string | null
}

export interface KindlePreviewBook {
  mediaId: number
  title: string
  // 'manga': progress is chapters (from the series' file names), not pages.
  kind: 'book' | 'manga'
  // Manga only: the total is null when the library does not know it.
  progress: { from: number; to: number; total: number | null } | null
  // Unticked when the chapter is a counted position (per-volume numbering).
  progressDefaultOn: boolean
  // Manga with progress: 'per-volume' when chapter numbers restart in each
  // volume, so the chapter was counted in volume and chapter order.
  chapterNumbering: 'series' | 'per-volume' | null
  // 'abandoned' is KOReader's stored value for its "On hold" status.
  status: { from: string | null; to: string; reason: 'started' | 'finished' | 'abandoned' } | null
  // On hold is shown but unticked by default.
  statusDefaultOn: boolean
  // The library says completed and the device is part-way through.
  rereading: boolean
  percent: number | null
  // Manga only: volume files read on the Kindle. Shown, never turned into a
  // chapter count.
  volumesRead: number[]
  quotes: KindlePreviewQuote[]
  // Highlights whose quote was deleted in NaviHUB; never imported again.
  skippedDeleted: number
  reading: {
    days: number
    seconds: number
    firstDay: string
    lastDay: string
    credits: number // checklist book-session days this would credit
  } | null
}

// A word looked up in KOReader, offered for the English deck ('en') or the
// Japanese mining inbox ('jp'), with the sentence it was read in.
export interface KindlePreviewWord {
  key: string // frozen: 'en:lurch', 'jp:漢字'
  kind: 'en' | 'jp'
  word: string
  reading: string | null
  meaning: string | null // from the offline dictionary
  context: string | null
  book: string | null
  // False when the offline dictionary has no meaning; shown, not importable.
  importable: boolean
}

export interface KindleImportPreview {
  scanId: string
  scannedAt: string
  deviceLabel: string
  readingRange: { first: string; last: string } | null
  books: KindlePreviewBook[]
  // Device books with KOReader data that are not linked to a library book.
  unmatched: KindleDeviceBook[]
  // New words from KOReader's vocabulary builder.
  words: KindlePreviewWord[]
  warnings: string[]
}

export interface KindleApplySelection {
  scanId: string
  progress: number[] // media ids
  status: number[]
  quotes: string[] // KindlePreviewQuote.key
  words: string[] // KindlePreviewWord.key
  // Meanings the user typed for words the offline dictionary did not know.
  wordMeanings?: Record<string, string>
  reading: number[]
}

export interface KindleImportResult {
  importId: number
  progressUpdated: number
  statusUpdated: number
  quotesAdded: number
  quotesUpdated: number
  readingDays: number
  checklistCredits: number
  wordsAdded: number
}

export interface KindleUndoResult {
  restored: number
  kept: number // items changed since the import, left alone
}

// Send to Kindle: a library book's local EPUB (a manga_chapter row of a book
// title) or a book NaviHUB made. Files go to documents/NaviHUB/ only.
export type KindleSendItem = { kind: 'chapter'; chapterId: number } | { kind: 'made'; fileName: string }

export interface KindleSendPreview {
  device: { label: string; freeBytes: number | null; totalBytes: number | null } | null
  files: Array<{ key: string; title: string; bytes: number; deviceName: string }>
  freeAfter: number | null
  // Why the send cannot go ahead; null when it can.
  refusal: string | null
}

export interface KindleSendStatus {
  running: boolean
  total: number
  done: number
  current: string | null
  sent: string[] // names in documents/NaviHUB/
  failed: Array<{ title: string; error: string }>
  stopped: boolean
  finishedAt: string | null
}

// An upload that may have left a partial file on the Kindle (the app quit
// mid-send, or its cleanup failed).
export interface KindleUnfinishedSend {
  id: number
  title: string
  devicePath: string
  bytes: number
  createdAt: string
}

// 'complete': the file turned out whole and is now recorded as sent;
// 'absent': nothing was there; 'removed': the partial copy was deleted;
// 'superseded': a later send owns that name now; 'foreign': the file there
// cannot be this send's (a folder, or larger than the upload). Neither is
// touched.
export type KindleUnfinishedResult = 'complete' | 'absent' | 'removed' | 'superseded' | 'foreign'

// Books NaviHUB makes for the Kindle, written under userData/kindle/generated/.
export type KindleBookRequest =
  | { kind: 'quotes'; grouping: 'source' | 'theme'; favoritesOnly: boolean }
  | { kind: 'jpReadings'; level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1' }

export interface KindleMadeBook {
  fileName: string
  bytes: number
  madeAt: string
}

export interface KindleBookReading {
  onDevice: boolean
  devicePath: string | null
  seconds: number
  days: number
  lastDay: string | null
}
