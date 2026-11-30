// PURE: family ties between History people, and the ruling-family tree a
// state page draws. A tie is stored once, on either person's page; the other
// direction is derived here, so a parent's page lists the child without the
// child being written into it.

import { refOf, type Cite, type HistoryPerson, type KinRelation } from './schema'

export interface KinEdge {
  /** The relative's ref. */
  person: string
  /** What the relative is to the page's person. */
  rel: KinRelation
  cites: Cite[]
}

const INVERSE: Record<KinRelation, KinRelation> = { parent: 'child', child: 'parent', spouse: 'spouse', sibling: 'sibling' }

/** person ref -> every tie in both directions, one per relative and relation, citations merged. */
export function familyIndex(people: Iterable<HistoryPerson>, exists: (ref: string) => boolean): Map<string, KinEdge[]> {
  const out = new Map<string, Map<string, KinEdge>>()
  const add = (from: string, to: string, rel: KinRelation, cites: Cite[]): void => {
    let m = out.get(from)
    if (!m) out.set(from, (m = new Map()))
    const key = `${to}|${rel}`
    const had = m.get(key)
    if (had) {
      const seen = new Set(had.cites.map((c) => JSON.stringify(c)))
      had.cites.push(...cites.filter((c) => !seen.has(JSON.stringify(c))))
    } else m.set(key, { person: to, rel, cites: [...cites] })
  }
  for (const p of people) {
    const self = refOf('person', p.id)
    for (const k of p.family ?? []) {
      if (k.person === self || !exists(k.person)) continue
      add(self, k.person, k.rel, k.cites)
      add(k.person, self, INVERSE[k.rel], k.cites)
    }
  }
  return new Map([...out].map(([ref, m]) => [ref, [...m.values()]]))
}

export interface FamilyNode {
  person: string
  /** Held one of the state's offices (a ruler), not only linking two rulers. */
  ruler: boolean
  children: FamilyNode[]
}

/**
 * The state's rulers joined by parent-child ties, plus the parents of rulers
 * who did not rule themselves (so a line passing through a prince still
 * connects). People with no tie inside that set are left out; a child of two
 * parents in the set appears once, under the first. Empty when fewer than two
 * ties connect anyone.
 */
export function rulingFamilyTree(rulers: string[], family: Map<string, KinEdge[]>, order: (ref: string) => number): FamilyNode[] {
  const ruling = new Set(rulers)
  const nodes = new Set(rulers)
  for (const r of rulers) for (const k of family.get(r) ?? []) if (k.rel === 'parent') nodes.add(k.person)
  const childrenOf = new Map<string, string[]>()
  const hasParent = new Set<string>()
  let ties = 0
  for (const n of nodes) {
    for (const k of family.get(n) ?? []) {
      if (k.rel !== 'child' || !nodes.has(k.person)) continue
      childrenOf.set(n, [...(childrenOf.get(n) ?? []), k.person])
      hasParent.add(k.person)
      ties++
    }
  }
  if (ties < 2) return []
  const byOrder = (a: string, b: string) => order(a) - order(b) || a.localeCompare(b)
  const placed = new Set<string>()
  const build = (ref: string): FamilyNode => {
    placed.add(ref)
    const kids = (childrenOf.get(ref) ?? []).filter((c) => !placed.has(c)).sort(byOrder)
    const children: FamilyNode[] = []
    for (const c of kids) if (!placed.has(c)) children.push(build(c))
    return { person: ref, ruler: ruling.has(ref), children }
  }
  return [...nodes]
    .filter((n) => !hasParent.has(n) && childrenOf.has(n))
    .sort(byOrder)
    .map(build)
}
