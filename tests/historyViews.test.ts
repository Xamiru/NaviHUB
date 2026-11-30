import { describe, expect, it } from 'vitest'
import { buildIndex, yearsLabel } from '../src/main/history/historyIndex'
import {
  article,
  backlinks,
  browseRows,
  decade,
  mapPins,
  overview,
  resolveRequest,
  search,
  sourceRows,
  sourceView,
  type LibraryPort,
  type ViewContext
} from '../src/main/history/historyViews'
import { defineEvent, definePerson, definePlace } from '../src/shared/history/schema'
import type { HistoryMark, HistoryUserEntity } from '../src/shared/types'
import { fixture, q } from './historyFixture'

// The pure History views over the shared fixture catalog, with a fake library
// in which Argo (tmdb movie 68734) is owned as media id 7 and credits an actor
// as the character the fixture's portrayal names.

const library: LibraryPort = {
  byExternal: (keys) =>
    new Map(
      keys
        .filter((k) => k.source === 'tmdb' && k.externalId === '68734')
        .map((k) => [
          `${k.source}|${k.mediaType}|${k.externalId}`,
          { id: 7, title: 'Argo', mediaType: 'movie' as const, year: 2012, cover: 'media/argo.jpg', status: 'Completed', source: 'tmdb', externalId: '68734' }
        ])
    ),
  byIds: (ids) =>
    new Map(
      ids
        .filter((id) => id === 9)
        .map((id) => [id, { id, title: 'Persepolis', mediaType: 'movie' as const, year: 2007, cover: null, status: null, source: 'tmdb', externalId: '2011' }])
    ),
  cast: (ids) =>
    new Map(
      ids.map((id) => [
        id,
        id === 7
          ? [
              { characterId: 3, characterName: 'SOMEONE', personId: 40, personName: 'An Actor', photo: null },
              { characterId: 4, characterName: 'Someone else', personId: 41, personName: 'Other', photo: null }
            ]
          : []
      ])
    )
}

function ctx(over: Partial<ViewContext> = {}): ViewContext {
  return {
    marks: new Map<string, HistoryMark>(),
    cached: (url) => (url.endsWith('cached.jpg') ? 'media/dl-x.jpg' : null),
    library,
    personalLinks: [],
    archive: [],
    fileExists: () => true,
    ...over
  }
}

const elsewhere = defineEvent({
  id: 'faraway-war',
  names: [{ text: 'Faraway War', lang: 'en', role: 'primary' }],
  researched: '2026-10-12',
  type: 'war',
  start: { alts: [{ value: { d: '1978-06' }, cites: [{ source: 'book-a', loc: { page: '1' } }] }] },
  regions: ['east-asia'],
  prominence: 2,
  sections: [{ kind: 'overview', quotes: [q('f1')] }],
  hero: {
    url: 'https://upload.wikimedia.org/x/cached.jpg',
    credit: { institution: 'A Museum' },
    license: { id: 'public-domain' }
  }
})

const mine = definePerson({
  id: 'my-grandfather',
  names: [{ text: 'My Grandfather', lang: 'en', role: 'primary' }],
  researched: '2026-10-12',
  born: { alts: [{ value: { d: '1950' }, cites: [{ source: 'book-a', loc: { page: '2' } }] }] },
  regions: ['iran'],
  roles: ['other'],
  sections: []
}) as HistoryUserEntity

const index = buildIndex([...fixture(), { path: 'events/faraway-war.ts', entity: elsewhere }], [mine])

describe('History index', () => {
  it('counts quotes once and marks personal entities', () => {
    // 3 event quotes + 1 person + 5 interpretation + 1 accuracy + 1 elsewhere
    expect(index.quoteCount).toBe(11)
    expect(index.personal.has('person:my-grandfather')).toBe(true)
    expect(index.events.map((e) => e.ref)).toEqual(['event:sample-revolution', 'event:faraway-war'])
  })
})

describe('History year labels', () => {
  it('writes a dated range inside a span with a dash and drops a same-year bound', () => {
    const c = [{ source: 'book-a', loc: { page: '1' } }]
    const p = definePerson({
      id: 'ranged',
      names: [{ text: 'Ranged', lang: 'en', role: 'primary' }],
      researched: '2026-11-21',
      born: { alts: [{ value: { d: '0990', notAfter: '0999' }, cites: c }] },
      died: { alts: [{ value: { d: '1072-11', notAfter: '1072-12' }, cites: c }] },
      regions: ['iran'],
      roles: ['monarch'],
      sections: []
    })
    expect(yearsLabel(p)).toBe('990–999 to 1072')
  })
})

describe('History browse index', () => {
  it('lists every page and interpretation with its type, dates, region and marks', () => {
    const marks = new Map([['event:faraway-war', { read: '2026-10-12', favorite: true }]])
    const rows = browseRows(index, { marks, cached: ctx().cached })
    const by = new Map(rows.map((r) => [r.info.ref, r]))
    expect([...by.keys()].sort()).toEqual(
      [...index.catalog.events.keys()].map((id) => `event:${id}`)
        .concat([...index.catalog.people.keys()].map((id) => `person:${id}`))
        .concat([...index.catalog.periods.keys()].map((id) => `period:${id}`))
        .concat([...index.catalog.polities.keys()].map((id) => `polity:${id}`))
        .concat([...index.catalog.places.keys()].map((id) => `place:${id}`))
        .concat([...index.catalog.themes.keys()].map((id) => `theme:${id}`))
        .concat([...index.catalog.interpretations.keys()].map((id) => `interpretation:${id}`))
        .sort()
    )
    expect(by.get('event:faraway-war')).toMatchObject({ types: ['war'], regions: ['east-asia'], prominence: 2, read: true, favorite: true })
    expect(by.get('event:faraway-war')!.s).toBeCloseTo(1978.4, 0)
    expect(by.get('event:faraway-war')!.info.image?.cached).toBe('media/dl-x.jpg')
    expect(by.get('person:my-grandfather')).toMatchObject({ types: ['other'], prominence: null, read: false })
    expect(by.get('person:my-grandfather')!.info.personal).toBe(true)
    // An interpretation borrows its subject's dates and regions and names it.
    const debate = by.get('interpretation:sample-revolution-causes')!
    expect(debate.about.map((a) => a.ref)).toEqual(['event:sample-revolution'])
    expect(debate.regions).toEqual(by.get('event:sample-revolution')!.regions)
    expect(debate.s).toBe(by.get('event:sample-revolution')!.s)
  })
})

describe('History overview and decade', () => {
  it('summarises the timeline, decades and read state', () => {
    const marks = new Map([['event:sample-revolution', { read: '2026-10-12', favorite: false }]])
    const o = overview(index, { marks })
    expect(o.items.find((i) => i.ref === 'event:sample-revolution')).toMatchObject({ read: true, lane: 'iran', prominence: 1 })
    expect(o.decades).toEqual([{ start: 1970, span: 10, label: '1970s', events: 2, read: 1 }])
    expect(o.counts).toMatchObject({ events: 2, people: 2, sources: 4, read: 1, personal: 1 })
  })

  it('builds a decade front page with owned and missing titles', () => {
    const d = decade(index, 1970, ctx())
    expect(d.lead.map((r) => r.ref)).toEqual(['event:sample-revolution', 'event:faraway-war'])
    expect(d.born.map((r) => r.ref)).toEqual([])
    expect(d.media).toHaveLength(1)
    expect(d.media[0]).toMatchObject({ title: 'Argo', library: { id: 7 }, kind: 'set-during' })
    expect(decade(index, 1950, ctx()).born.map((r) => r.ref)).toEqual(['person:my-grandfather'])
  })

  it('lists events from an earlier decade that run into this one', () => {
    // The fixture revolution starts and ends inside the 1970s, so nothing
    // continues there; a 1975-1983 war continues into the 1980s and no further.
    expect(decade(index, 1970, ctx()).continuing).toEqual([])
    const long = defineEvent({
      ...elsewhere,
      id: 'long-war',
      names: [{ text: 'Long War', lang: 'en', role: 'primary' }],
      start: { alts: [{ value: { d: '1975' }, cites: [{ source: 'book-a', loc: { page: '1' } }] }] },
      end: { alts: [{ value: { d: '1983' }, cites: [{ source: 'book-a', loc: { page: '2' } }] }] }
    })
    const withLong = buildIndex([...fixture(), { path: 'events/long-war.ts', entity: long }])
    const d80 = decade(withLong, 1980, ctx())
    expect(d80.continuing.map((r) => r.ref)).toEqual(['event:long-war'])
    expect(d80.lead).toEqual([])
    expect(decade(withLong, 1990, ctx()).continuing).toEqual([])
  })
})

describe('History article', () => {
  it('resolves references, footnote order, interpretations and media', () => {
    const view = article(index, 'event:sample-revolution', { ...ctx(), note: null })!
    expect(view.solarHijri).toBe(true)
    expect(view.sourceOrder).toEqual(['book-a', 'web-page', 'book-fa', 'book-fa-en'])
    expect(view.refs['person:sample-person']).toMatchObject({ title: 'Sample Person', kind: 'person', missing: false })
    expect(view.interpretations.map((i) => i.id)).toEqual(['sample-revolution-causes'])
    expect(view.meanwhile.map((r) => r.ref)).toEqual(['event:faraway-war'])
    expect(view.meanwhile[0].image).toMatchObject({ cached: 'media/dl-x.jpg', credit: 'A Museum', license: 'Public domain' })
    const argo = view.media[0]
    expect(argo.portrayals[0].actors).toEqual([{ personId: 40, name: 'An Actor', characterId: 3, photo: null }])
  })

  it('merges research suggestions with downloaded and attached files', () => {
    const view = article(index, 'event:sample-revolution', {
      ...ctx({
        archive: [
          { id: 1, ref: 'event:sample-revolution', kind: 'audio', relPath: 'history/a.mp3', title: 'A recording', credit: null, license: 'public-domain', page: null, suggestionKey: 'event:sample-revolution#a1', bytes: 5 },
          { id: 2, ref: 'event:sample-revolution', kind: 'image', relPath: 'history/gone.jpg', title: 'Mine', credit: null, license: null, page: null, suggestionKey: null, bytes: null }
        ],
        fileExists: (p) => p !== 'history/gone.jpg'
      }),
      note: null
    })!
    expect(view.archive.map((a) => [a.key, a.origin, a.state])).toEqual([
      ['event:sample-revolution#a1', 'research', 'local'],
      ['file-2', 'user', 'missing']
    ])
    expect(view.archive[0].date).toBe('September 1978')
  })

  it('lists the events a person took part in and the titles portraying them', () => {
    const view = article(index, 'person:sample-person', { ...ctx(), note: null })!
    expect(view.appearsIn).toEqual([{ ref: 'event:sample-revolution', role: 'leader', side: 'state' }])
    expect(view.media.map((m) => m.title)).toEqual(['Argo'])
    expect(view.solarHijri).toBe(true)
    expect(article(index, 'source:book-a', { ...ctx(), note: null })).toBeNull()
    expect(article(index, 'event:nope', { ...ctx(), note: null })).toBeNull()
  })
})

describe('History person chronology and page requests', () => {
  it('lists a person\'s events in time order whatever order the files load in', () => {
    const earlier = defineEvent({
      id: 'earlier-uprising',
      names: [{ text: 'Earlier Uprising', lang: 'en', role: 'primary' }],
      researched: '2026-10-18',
      type: 'uprising',
      start: { alts: [{ value: { d: '1905-12' }, cites: [{ source: 'book-a', loc: { page: '1' } }] }] },
      regions: ['iran'],
      prominence: 2,
      participants: [{ ref: 'person:sample-person', role: 'leader', cites: [{ source: 'book-a', loc: { page: '2' } }] }],
      sections: [{ kind: 'overview', quotes: [q('e1')] }]
    })
    // Loaded after the 1978 revolution, read before it.
    const idx = buildIndex([...fixture(), { path: 'events/earlier-uprising.ts', entity: earlier }])
    const view = article(idx, 'person:sample-person', { ...ctx(), note: null })!
    expect(view.appearsIn.map((a) => a.ref)).toEqual(['event:earlier-uprising', 'event:sample-revolution'])
  })

  it('resolves a request only to a page whose name equals it', () => {
    expect(resolveRequest(index, 'Sample Revolution')).toBe('event:sample-revolution')
    // A prefix or a word inside a longer name is not the page asked for.
    expect(resolveRequest(index, 'sample rev')).toBeNull()
    expect(resolveRequest(index, 'Sample')).toBeNull()
    expect(resolveRequest(index, 'Revolution')).toBeNull()
    // A source's title or author is not a page.
    expect(resolveRequest(index, 'Fixture Book')).toBeNull()
    expect(resolveRequest(index, 'Kingdom of Benin')).toBeNull()
    expect(resolveRequest(index, '  ')).toBeNull()
    // Case and spacing fold as in search.
    expect(resolveRequest(index, '  SAMPLE   revolution ')).toBe('event:sample-revolution')
  })
})

describe('History sources, search and backlinks', () => {
  it('counts citations per source and attributes interpretation quotes to their subject', () => {
    expect(sourceRows(index).find((r) => r.id === 'book-a')!.cited).toBeGreaterThan(10)
    const v = sourceView(index, 'web-page', () => null)!
    expect(v.citedBy.map((c) => [c.ref, c.quotes])).toEqual([['event:sample-revolution', 2]])
    expect(sourceView(index, 'book-fa', () => null)!.translations.map((s) => s.id)).toEqual(['book-fa-en'])
  })

  it('searches names in any script', () => {
    expect(search(index, 'sample rev', () => null)[0]).toMatchObject({ ref: 'event:sample-revolution', kind: 'event' })
    expect(search(index, 'نام', () => null)[0].ref).toBe('event:sample-revolution')
  })

  it('finds the curated and personal links of a library title', () => {
    const links = backlinks(
      index,
      [{ mediaType: 'movie', source: 'tmdb', externalId: '68734' }],
      [{ id: 3, ref: 'person:sample-person', mediaId: 7, kind: 'features-person' }],
      () => null
    )
    expect(links.map((l) => [l.target.ref, l.kind, l.origin])).toEqual([
      ['event:sample-revolution', 'set-during', 'curated'],
      ['person:sample-person', 'features-person', 'personal']
    ])
  })
})

describe('History map pins', () => {
  const tehran = definePlace({
    id: 'tehran',
    names: [{ text: 'Tehran', lang: 'en', role: 'primary' }],
    researched: '2026-10-12',
    placeType: 'city',
    regions: ['iran'],
    coords: { lat: 35.69, lon: 51.42, cites: [{ source: 'book-a', loc: { page: '3' } }] }
  })
  const nowhere = definePlace({
    id: 'nowhere',
    names: [{ text: 'Nowhere', lang: 'en', role: 'primary' }],
    researched: '2026-10-12',
    placeType: 'site',
    regions: ['iran']
  })
  const located = defineEvent({
    ...elsewhere,
    id: 'located',
    names: [{ text: 'Located', lang: 'en', role: 'primary' }],
    places: [{ ref: 'place:nowhere' }, { ref: 'place:tehran' }]
  })
  const idx = buildIndex([
    ...fixture(),
    { path: 'places/tehran.ts', entity: tehran },
    { path: 'places/nowhere.ts', entity: nowhere },
    { path: 'events/located.ts', entity: located }
  ])

  it('pins an event at its first place with coordinates and leaves the rest off the map', () => {
    const pins = mapPins(idx, { marks: new Map() })
    expect(pins.map((p) => [p.ref, p.place, p.lat, p.lon])).toEqual([['event:located', 'Tehran', 35.69, 51.42]])
  })

  it('offers the map from the article only for a located event', () => {
    expect(article(idx, 'event:located', { ...ctx(), note: null })!.mapYear).toBe(1978)
    expect(article(idx, 'event:sample-revolution', { ...ctx(), note: null })!.mapYear).toBeNull()
  })
})
