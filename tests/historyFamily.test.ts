import { describe, expect, it } from 'vitest'
import { buildIndex } from '../src/main/history/historyIndex'
import { article, type LibraryPort } from '../src/main/history/historyViews'
import { familyIndex, rulingFamilyTree } from '../src/shared/history/family'
import type { CatalogEntry } from '../src/shared/history/model'
import { definePerson, definePolity, type HistoryPerson, type KinRelation } from '../src/shared/history/schema'
import { errorsOnly, validateCatalog } from '../src/shared/history/validate'
import { fixture } from './historyFixture'

// Family ties: stored once, on either person's page, cited; the other direction
// is derived, and a state's rulers joined by parent-child ties form its ruling
// family tree.

const c = (page: string) => [{ source: 'book-a', loc: { page } }]
const date = (d: string) => ({ alts: [{ value: { d }, cites: c('1') }] })

function person(id: string, born: string, family: Array<[string, KinRelation]> = [], rules = true): HistoryPerson {
  return definePerson({
    id,
    names: [{ text: id, lang: 'en', role: 'primary' }],
    researched: '2026-11-20',
    born: date(born),
    regions: ['iran'],
    roles: ['monarch'],
    offices: rules ? [{ title: 'Shah', polity: 'polity:a-dynasty', start: date(String(Number(born) + 30)), cites: c('2') }] : undefined,
    family: family.map(([p, rel]) => ({ person: `person:${p}`, rel, cites: c('3') })),
    sections: []
  })
}

// founder -> (prince, did not rule) -> grandson; founder -> second (a ruler);
// founder's spouse is not a ruler; a stranger rules without any tie.
function entries(): CatalogEntry[] {
  const people = [
    person('founder', '1700', [['consort', 'spouse']]),
    person('consort', '1705', [], false),
    person('prince', '1725', [['founder', 'parent']], false),
    person('grandson', '1750', [['prince', 'parent'], ['second', 'sibling']]),
    person('second', '1730', [['founder', 'parent']]),
    person('stranger', '1760')
  ]
  const state = definePolity({
    id: 'a-dynasty',
    names: [{ text: 'A Dynasty', lang: 'en', role: 'primary' }],
    researched: '2026-11-20',
    polityType: 'kingdom',
    start: date('1730'),
    regions: ['iran'],
    prominence: 2,
    sections: []
  })
  return [...fixture(), ...[...people, state].map((e) => ({ path: `${e.kind === 'person' ? 'people' : 'polities'}/${e.id}.ts`, entity: e }))]
}

const lock = (es: CatalogEntry[]) => ({ ids: es.map((e) => `${e.entity.kind}:${e.entity.id}`), redirects: {} })
const empty: LibraryPort = { byExternal: () => new Map(), byIds: () => new Map(), cast: () => new Map() }
const ctx = { marks: new Map(), cached: () => null, library: empty, personalLinks: [], archive: [], fileExists: () => false, note: null }

describe('History family ties', () => {
  it('derives the reverse of every stored tie and merges a tie stored on both pages', () => {
    const a = person('a', '1700', [['b', 'child']])
    const b = person('b', '1730', [['a', 'parent']])
    const c2 = person('c', '1732', [['b', 'sibling'], ['ghost', 'parent']])
    const fam = familyIndex([a, b, c2], (r) => ['person:a', 'person:b', 'person:c'].includes(r))
    expect(fam.get('person:a')).toEqual([{ person: 'person:b', rel: 'child', cites: c('3') }])
    expect(fam.get('person:b')?.map((k) => [k.person, k.rel])).toEqual([
      ['person:a', 'parent'],
      ['person:c', 'sibling']
    ])
    // A relative with no page is dropped, not shown as a dead link.
    expect(fam.get('person:c')?.map((k) => k.person)).toEqual(['person:b'])
  })

  it('validates a tie and rejects an unknown relation, a non-person and oneself', () => {
    expect(errorsOnly(validateCatalog(entries(), lock(entries()))).map((i) => `${i.code} ${i.message}`)).toEqual([])
    const bad = structuredClone(entries())
    const p = bad.find((e) => e.entity.id === 'grandson')!.entity as HistoryPerson
    p.family = [
      { person: 'person:prince', rel: 'cousin' as KinRelation, cites: c('3') },
      { person: 'polity:a-dynasty', rel: 'parent', cites: c('3') },
      { person: 'person:grandson', rel: 'sibling', cites: c('3') },
      { person: 'person:second', rel: 'sibling', cites: [] }
    ]
    const codes = errorsOnly(validateCatalog(bad, lock(bad))).map((i) => i.code)
    expect(codes).toEqual(expect.arrayContaining(['bad-enum', 'bad-ref', 'self-ref']))
    expect(codes.length).toBeGreaterThanOrEqual(4)
  })

  it('builds the ruling family through a prince who did not rule, leaving untied rulers out', () => {
    const index = buildIndex(entries())
    const fam = index.family
    const tree = rulingFamilyTree(['person:founder', 'person:second', 'person:grandson', 'person:stranger'], fam, (r) =>
      Number((index.catalog.people.get(r.slice(7))!.born!.alts[0].value as { d: string }).d)
    )
    expect(tree).toEqual([
      {
        person: 'person:founder',
        ruler: true,
        children: [
          { person: 'person:prince', ruler: false, children: [{ person: 'person:grandson', ruler: true, children: [] }] },
          { person: 'person:second', ruler: true, children: [] }
        ]
      }
    ])
    // One tie is not a family tree.
    expect(rulingFamilyTree(['person:founder', 'person:second'], fam, () => 0)).toEqual([])
  })

  it('puts the ties and the tree on the article pages with their citations numbered', () => {
    const index = buildIndex(entries())
    const founder = article(index, 'person:founder', ctx)!
    expect(founder.family.map((k) => [k.person, k.rel])).toEqual(
      expect.arrayContaining([
        ['person:consort', 'spouse'],
        ['person:prince', 'child'],
        ['person:second', 'child']
      ])
    )
    expect(founder.refs['person:prince']?.title).toBe('prince')
    expect(founder.sourceOrder).toContain('book-a')
    const state = article(index, 'polity:a-dynasty', ctx)!
    expect(state.rulingFamily[0].person).toBe('person:founder')
    expect(state.refs['person:prince']?.title).toBe('prince')
    expect(state.family).toEqual([])
  })
})
