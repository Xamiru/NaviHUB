// PURE: the Browse index's filters, eras and sorting (/history/browse). The
// rows come whole from main (views.browseRows); everything here runs in the
// renderer over that one payload.

import type { HistoryBrowseRow } from '../types'
import { normalizeForSearch } from './search'

export type BrowseKind = 'event' | 'person' | 'polity' | 'period' | 'place' | 'theme' | 'interpretation'
export type BrowseStatus = 'all' | 'unread' | 'read' | 'favorite'
export type BrowseSort = 'time' | 'title' | 'prominence'

export interface BrowseFilters {
  text: string
  region: string
  era: string
  type: string
  status: BrowseStatus
  sort: BrowseSort
}

/**
 * The era a start year falls in: a century from 1000 CE, a half-millennium
 * from 1 CE, and one bucket for everything BCE (astronomical years, so 0 is 1 BCE).
 */
export function browseEra(s: number): { key: string; label: string; from: number } {
  const y = Math.floor(s)
  if (y >= 1000) {
    const c = Math.floor(y / 100) * 100
    return { key: `c${c}`, label: `${c}s`, from: c }
  }
  if (y >= 1) {
    const a = y < 500 ? 1 : 500
    return { key: `h${a}`, label: `${a}–${a === 1 ? 499 : 999}`, from: a }
  }
  return { key: 'bce', label: 'BCE', from: -Infinity }
}

/** The eras present in these rows, oldest first. */
export function browseEras(rows: HistoryBrowseRow[]): Array<{ key: string; label: string }> {
  const seen = new Map<string, { key: string; label: string; from: number }>()
  for (const r of rows) {
    if (r.s === null) continue
    const e = browseEra(r.s)
    if (!seen.has(e.key)) seen.set(e.key, e)
  }
  return [...seen.values()].sort((a, b) => a.from - b.from).map(({ key, label }) => ({ key, label }))
}

export function filterBrowseRows(rows: HistoryBrowseRow[], f: BrowseFilters): HistoryBrowseRow[] {
  const q = normalizeForSearch(f.text.trim())
  const out = rows.filter((r) => {
    if (f.region !== 'all' && !r.regions.includes(f.region as never)) return false
    if (f.era !== 'all' && (r.s === null || browseEra(r.s).key !== f.era)) return false
    if (f.type !== 'all' && !r.types.includes(f.type)) return false
    if (f.status === 'read' && !r.read) return false
    if (f.status === 'unread' && r.read) return false
    if (f.status === 'favorite' && !r.favorite) return false
    if (q) {
      const hay = normalizeForSearch([r.info.title, r.info.native?.text ?? '', ...r.about.map((a) => a.title)].join(' '))
      if (!hay.includes(q)) return false
    }
    return true
  })
  const byTitle = (a: HistoryBrowseRow, b: HistoryBrowseRow) => a.info.title.localeCompare(b.info.title)
  const byTime = (a: HistoryBrowseRow, b: HistoryBrowseRow) =>
    a.s === null ? (b.s === null ? byTitle(a, b) : 1) : b.s === null ? -1 : a.s - b.s || byTitle(a, b)
  if (f.sort === 'title') return out.sort(byTitle)
  if (f.sort === 'prominence') return out.sort((a, b) => (a.prominence ?? 4) - (b.prominence ?? 4) || byTime(a, b))
  return out.sort(byTime)
}
