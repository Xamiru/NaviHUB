// The History section's main-process entry point. It is the one module that
// loads the committed content catalog, so ipc.ts and searchRepo reach it only
// through a cached dynamic import (tests/performanceBoundaries.test.ts): the
// content never parses at launch. Everything here wires real lookups into the
// pure index and view builders.

import { existsSync } from 'fs'
import { ID_LOCK, loadCatalogEntries } from '@shared/history/catalog'
import { normalizeForSearch } from '@shared/history/search'
import { buildCatalog, lookup, type CatalogEntry } from '@shared/history/model'
import { HISTORY_SCHEMA_VERSION, primaryName, refOf, type ArchiveSuggestion, type HistoryEntity } from '@shared/history/schema'
import { validateEntity } from '@shared/history/validate'
import { ANCIENT_TO, territoryOf } from '@shared/history/mapGeometry'
import type {
  HistoryArticleView,
  HistoryBrowseRow,
  HistoryDecade,
  HistoryImage,
  HistoryYear,
  HistoryQuizCounts,
  HistoryQuizQuestion,
  HistoryQuizRequest,
  HistoryQuizScope,
  HistoryMark,
  HistoryMediaBacklink,
  HistoryNote,
  HistoryNoteKind,
  HistoryNoteRow,
  HistoryRequest,
  HistoryRequestRecord,
  HistoryMapPin,
  HistoryMapPolity,
  HistoryThemeRow,
  HistoryOnThisDay,
  HistoryOverview,
  HistorySaveResult,
  HistorySearchHit,
  HistorySourceRow,
  HistorySourceView,
  HistoryUserEntity
} from '@shared/types'
import { absoluteMediaPath, cachedDownload } from '../files'
import * as repo from '../repos/historyRepo'
import { buildIndex, refInfo, type HistoryIndex } from './historyIndex'
import { ensureImages } from './historyImages'
import * as views from './historyViews'
import * as quiz from './historyQuizPool'
import { historyTitleKeys, library, libraryItem } from './library'

/** The signed year of a stored date (`-0479` is 480 BCE). */
const yearOf = (d: string): number => parseInt(d, 10)

let entries: CatalogEntry[] | null = null
let cached: HistoryIndex | null = null

let redirectsFollowed = false

/** A retired ref's replacement (ids.lock.json redirects), or the ref itself. */
export function follow(ref: string): string {
  return ID_LOCK.redirects[ref] ?? ref
}

function index(): HistoryIndex {
  if (!cached) {
    if (!redirectsFollowed) {
      // Renamed content (a period that became a state) keeps this machine's
      // marks, notes, links and files: move them once per launch, before reading.
      repo.followRedirects(ID_LOCK.redirects)
      redirectsFollowed = true
    }
    entries ??= loadCatalogEntries()
    cached = buildIndex(entries, repo.userEntities())
  }
  return cached
}

/** Personal entities changed: rebuild on next read. */
function invalidate(): void {
  cached = null
}

const cachedUrl = (url: string): string | null => cachedDownload(url)
const themeRows = views.themeRows

function fileExists(relPath: string): boolean {
  try {
    return existsSync(absoluteMediaPath(relPath))
  } catch {
    return false
  }
}

function context(): views.ViewContext {
  return {
    marks: repo.marks(),
    cached: cachedUrl,
    library,
    personalLinks: repo.personalLinks(),
    archive: repo.archiveRows(),
    fileExists
  }
}

export function overview(): HistoryOverview {
  const o = views.overview(index(), { marks: repo.marks(), cached: cachedUrl })
  // The timeline's medallions: every event's picture, through the paced queue
  // behind any page that asked first, the lead events first. Cached once, so
  // this is a no-op after the first complete run.
  const missing = o.items
    .filter((i) => i.image && !i.image.cached)
    .sort((a, b) => a.prominence - b.prominence)
    .map((i) => i.image!.url)
  ensureImages(missing, 'Caching timeline images', Date.now(), { back: true })
  return o
}

export async function quizDeal(request: HistoryQuizRequest): Promise<HistoryQuizQuestion[]> {
  const ctx = { marks: repo.marks(), cached: cachedUrl }
  // Only the map kind needs borders, the whole span of them: an event's year
  // can fall anywhere from antiquity on.
  const borders = request.kind === 'historyMapState' ? quiz.bordersLookup(await (await import('./historyMap')).allBorders()) : null
  return quiz.quizDeal(index(), request, ctx, borders, new Date().getFullYear())
}

export function quizCounts(scope: HistoryQuizScope): HistoryQuizCounts {
  return quiz.quizCounts(quiz.quizPools(index(), scope, { marks: repo.marks(), cached: cachedUrl }))
}

export function year(y: number): HistoryYear {
  return views.yearView(index(), y, context())
}

export function decade(start: number): HistoryDecade {
  const d = views.decade(index(), start, context())
  ensureImages(views.decadeImageUrls(index(), start), `Caching ${d.label} images`)
  return d
}

export async function article(requested: string): Promise<HistoryArticleView | null> {
  // An old link (a bookmark, a note) to a renamed page opens its replacement.
  const ref = follow(requested)
  const view = views.article(index(), ref, { ...context(), note: repo.note(ref) })
  if (view?.entity.kind === 'polity' && view.entity.cshapes?.length) {
    // The borders file is large and lazy: only a state page that links to the
    // map loads it, and the map page shares the same parsed copy.
    const { borders, allBorders } = await import('./historyMap')
    // A state that began before 1700 also has outlines in the separate ancient file.
    const start = view.entity.start?.alts.map((a) => yearOf(a.value.d)).filter(Number.isFinite) ?? []
    const early = view.entity.cshapes.some((c) => c.set === 'early') && (!start.length || Math.min(...start) < ANCIENT_TO)
    const data = early ? await allBorders() : await borders()
    view.territory = territoryOf(data, view.entity.cshapes)
  }
  if (view) {
    const urls = [view.hero?.url, ...Object.values(view.refs).map((r) => r.image?.url), ...view.media.map((m) => m.poster)]
    ensureImages(urls.filter((u): u is string => !!u), 'Caching History images')
  }
  return view
}

export function sources(): HistorySourceRow[] {
  return views.sourceRows(index())
}

/** The uncached image URLs of rows a page shows (pages never load remote URLs themselves). */
function missingImages(rows: Array<{ image: HistoryImage | null }>): string[] {
  return rows.filter((r) => r.image && !r.image.cached).map((r) => r.image!.url)
}

export function source(id: string): HistorySourceView | null {
  const view = views.sourceView(index(), id, cachedUrl)
  if (view) ensureImages(missingImages(view.citedBy), 'Caching History images')
  return view
}

export function mapPins(): HistoryMapPin[] {
  const pins = views.mapPins(index(), { marks: repo.marks(), cached: cachedUrl })
  // Every pin's hover card shows its picture: a background prefetch behind any
  // page that asked first, as for the timeline's medallions.
  ensureImages(missingImages(pins), 'Caching map images', Date.now(), { back: true })
  return pins
}

export function onThisDay(month: number, day: number): HistoryOnThisDay[] {
  const rows = views.onThisDay(index(), month, day, cachedUrl)
  ensureImages(missingImages(rows.map((r) => r.info)), 'Caching History images')
  return rows
}

export function themes(): HistoryThemeRow[] {
  const rows = themeRows(index(), cachedUrl)
  ensureImages(missingImages(rows.map((r) => r.info)), 'Caching History images')
  return rows
}

/** Every page and interpretation, for the Browse index. */
export function browse(): HistoryBrowseRow[] {
  const rows = views.browseRows(index(), { marks: repo.marks(), cached: cachedUrl })
  ensureImages(missingImages(rows.map((r) => r.info)), 'Caching History images')
  return rows
}

export function mapPolities(): HistoryMapPolity[] {
  return views.mapPolities(index())
}

export function search(q: string): HistorySearchHit[] {
  return views.search(index(), q, cachedUrl)
}

export function backlinks(mediaId: number): HistoryMediaBacklink[] {
  const item = libraryItem(mediaId)
  if (!item) return []
  // A title without an importer id can still carry the user's own links.
  return views.backlinks(index(), historyTitleKeys(item), repo.personalLinksForMedia(mediaId), cachedUrl)
}

// ---- personal layer ----

export function setMark(ref: string, field: 'read' | 'favorite', value: boolean): HistoryMark {
  return repo.setMark(ref, field, value)
}

export function saveNote(ref: string, body: string, kind: HistoryNoteKind): HistoryNote | null {
  return repo.saveNote(ref, body, kind)
}

export function notes(kind?: HistoryNoteKind): HistoryNoteRow[] {
  const idx = index()
  const rows = repo.notes(kind).map((n) => ({ ...n, target: refInfo(idx, n.ref, cachedUrl) }))
  ensureImages(missingImages(rows.map((r) => r.target)), 'Caching History images')
  return rows
}

export function requests(): HistoryRequest[] {
  const idx = index()
  const rows = repo.requests().map((r) => {
    const ref = r.doneAt ? null : views.resolveRequest(idx, r.query)
    return { ...r, resolved: ref ? refInfo(idx, ref, cachedUrl) : null }
  })
  ensureImages(missingImages(rows.flatMap((r) => (r.resolved ? [r.resolved] : []))), 'Caching History images')
  return rows
}

/** True when no catalog page bears the query as a name: the palette offers a request then. */
export function requestable(query: string): boolean {
  return normalizeForSearch(query).length > 0 && views.resolveRequest(index(), query) === null
}

export function addRequest(query: string, body: string): HistoryRequestRecord {
  return repo.addRequest(query, body)
}

export function setRequestDone(id: number, done: boolean): boolean {
  return repo.setRequestDone(id, done)
}

export function removeRequest(id: number): void {
  repo.removeRequest(id)
}

export function linkMedia(ref: string, mediaId: number, kind: string): number {
  return repo.addPersonalLink(ref, mediaId, kind)
}

export function unlinkMedia(id: number): void {
  repo.removePersonalLink(id)
}

export function userEntities(): HistoryUserEntity[] {
  return repo.userEntities()
}

export function userEntity(id: string): HistoryUserEntity | null {
  return repo.userEntity(id)
}

function today(): string {
  const d = new Date()
  const pad = (n: number): string => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/**
 * Saves a personal entity after the same validation committed content gets.
 * A new entity (empty id) receives a `my-` id from its name.
 */
export function saveUserEntity(input: HistoryUserEntity): HistorySaveResult {
  const name = 'names' in input ? primaryName(input) : input.kind === 'source' ? input.title : input.kind
  const id = input.id && input.id.startsWith('my-') ? input.id : repo.nextUserId(input.kind, name)
  const entity = (
    input.kind === 'source'
      ? { ...input, v: HISTORY_SCHEMA_VERSION, id }
      : { ...input, v: HISTORY_SCHEMA_VERSION, id, researched: today() }
  ) as HistoryUserEntity
  const others = [...(entries ??= loadCatalogEntries()).map((e) => e.entity), ...repo.userEntities().filter((e) => e.id !== id)]
  const catalog = buildCatalog([...others, entity as HistoryEntity])
  const issues = validateEntity(entity as HistoryEntity, catalog).map((i) => ({
    severity: i.severity,
    code: i.code,
    message: i.message
  }))
  if (issues.some((i) => i.severity === 'error')) return { ok: false, id: null, issues }
  repo.saveUserEntity(entity)
  invalidate()
  return { ok: true, id, issues }
}

/** Also removes the entry's archive rows and copied files, which no page could reach afterwards. */
export async function removeUserEntity(id: string): Promise<void> {
  if (!id.startsWith('my-')) return
  const entity = repo.userEntity(id)
  if (entity) await (await import('./historyJobs')).removeArchiveForRef(refOf(entity.kind, id))
  repo.removeUserEntity(id)
  invalidate()
}

/** A research suggestion by its page ref and id, for the download job. */
export function suggestion(ref: string, id: string): ArchiveSuggestion | null {
  const e = lookup(index().catalog, ref)
  if (!e || (e.kind !== 'event' && e.kind !== 'person')) return null
  return e.archive?.find((a) => a.id === id) ?? null
}
