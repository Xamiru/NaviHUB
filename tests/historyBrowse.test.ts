import { describe, expect, it } from 'vitest'
import { browseEra, browseEras, filterBrowseRows, type BrowseFilters } from '../src/shared/history/browse'
import type { HistoryBrowseRow } from '../src/shared/types'

// The Browse index's pure filters (/history/browse).

function row(ref: string, title: string, s: number | null, over: Partial<HistoryBrowseRow> = {}): HistoryBrowseRow {
  return {
    info: { ref, kind: 'event', title, native: null, years: null, sub: null, image: null, region: null, personal: false, missing: false },
    s,
    regions: ['iran'],
    types: ['war'],
    prominence: 2,
    read: false,
    favorite: false,
    about: [],
    ...over
  }
}

const all: BrowseFilters = { text: '', region: 'all', era: 'all', type: 'all', status: 'all', sort: 'time' }

describe('History browse eras', () => {
  it('uses centuries from 1000, half-millennia from 1 CE and one BCE bucket', () => {
    expect(browseEra(1979.1)).toMatchObject({ key: 'c1900', label: '1900s' })
    expect(browseEra(1000)).toMatchObject({ key: 'c1000', label: '1000s' })
    expect(browseEra(999)).toMatchObject({ key: 'h500', label: '500–999' })
    expect(browseEra(224)).toMatchObject({ key: 'h1', label: '1–499' })
    expect(browseEra(0)).toMatchObject({ key: 'bce' })
    expect(browseEra(-52)).toMatchObject({ key: 'bce', label: 'BCE' })
  })

  it('lists the eras present, oldest first, skipping undated rows', () => {
    const eras = browseEras([row('event:a', 'A', 1906), row('event:b', 'B', -500), row('event:c', 'C', null), row('event:d', 'D', 1501)])
    expect(eras.map((e) => e.key)).toEqual(['bce', 'c1500', 'c1900'])
  })
})

describe('History browse filters', () => {
  const rows = [
    row('event:coup', '1953 Iranian coup', 1953.6, { read: true }),
    row('event:carrhae', 'Battle of Carrhae', -52, { regions: ['mena'], types: ['battle'], prominence: 1 }),
    row('event:undated', 'Undated thing', null, { favorite: true, prominence: 3 }),
    row('event:revolution', 'Iranian Revolution', 1978, { info: { ...row('x', '', 0).info, ref: 'event:revolution', title: 'Iranian Revolution', native: { text: 'انقلاب ۵۷', lang: 'fa' } } })
  ]

  it('sorts by date with undated rows last, by name, and leading events first', () => {
    expect(filterBrowseRows(rows, all).map((r) => r.info.ref)).toEqual(['event:carrhae', 'event:coup', 'event:revolution', 'event:undated'])
    expect(filterBrowseRows(rows, { ...all, sort: 'title' }).map((r) => r.info.title)).toEqual([
      '1953 Iranian coup',
      'Battle of Carrhae',
      'Iranian Revolution',
      'Undated thing'
    ])
    expect(filterBrowseRows(rows, { ...all, sort: 'prominence' }).map((r) => r.info.ref)[0]).toBe('event:carrhae')
  })

  it('filters by region, era, type and read state', () => {
    expect(filterBrowseRows(rows, { ...all, region: 'mena' }).map((r) => r.info.ref)).toEqual(['event:carrhae'])
    expect(filterBrowseRows(rows, { ...all, era: 'c1900' }).map((r) => r.info.ref)).toEqual(['event:coup', 'event:revolution'])
    expect(filterBrowseRows(rows, { ...all, type: 'battle' }).map((r) => r.info.ref)).toEqual(['event:carrhae'])
    expect(filterBrowseRows(rows, { ...all, status: 'read' }).map((r) => r.info.ref)).toEqual(['event:coup'])
    expect(filterBrowseRows(rows, { ...all, status: 'unread' })).toHaveLength(3)
    expect(filterBrowseRows(rows, { ...all, status: 'favorite' }).map((r) => r.info.ref)).toEqual(['event:undated'])
  })

  it('matches the name and the native name after search folding', () => {
    expect(filterBrowseRows(rows, { ...all, text: 'carrhae' }).map((r) => r.info.ref)).toEqual(['event:carrhae'])
    expect(filterBrowseRows(rows, { ...all, text: 'انقلاب' }).map((r) => r.info.ref)).toEqual(['event:revolution'])
  })
})
