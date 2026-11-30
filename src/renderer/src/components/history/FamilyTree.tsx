import { KIN_RELATIONS, type KinRelation } from '@shared/history/schema'
import type { HistoryArticleView, HistoryFamilyNode } from '@shared/types'
import { Cites } from './Citations'
import { RefLink, RefRow } from './HistoryBits'

// Family ties on History pages: a person's relatives grouped by tie, and a
// state's ruling family as an indented tree (rulers joined by parent-child
// ties). Every tie carries its citation; nothing is inferred.

const ORDER: KinRelation[] = ['parent', 'spouse', 'sibling', 'child']
const GROUP: Record<KinRelation, string> = { parent: 'Parents', spouse: 'Spouses', sibling: 'Siblings', child: 'Children' }

export function FamilyList({ view }: { view: HistoryArticleView }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {ORDER.map((rel) => {
        const ties = view.family.filter((k) => k.rel === rel)
        if (!ties.length) return null
        return (
          <div key={rel}>
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">{GROUP[rel]}</h3>
            <ul className="space-y-2">
              {ties.map((k) => (
                <li key={`${k.person}-${rel}`}>
                  {view.refs[k.person] ? (
                    <RefRow
                      info={view.refs[k.person]}
                      extra={
                        <span className="text-xs">
                          <span className="sr-only">{KIN_RELATIONS[rel]}</span>
                          <Cites cites={k.cites} />
                        </span>
                      }
                    />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

function Node({ node, view }: { node: HistoryFamilyNode; view: HistoryArticleView }) {
  const info = view.refs[node.person]
  return (
    <li className="mt-1.5">
      <span className={node.ruler ? 'font-medium text-ink' : 'text-ink-secondary'}>
        <RefLink info={info} />
      </span>
      {info?.years && <span className="ml-2 text-xs tabular-nums text-ink-muted">{info.years}</span>}
      {!node.ruler && <span className="ml-2 text-xs text-ink-muted">(held no office here)</span>}
      {node.children.length > 0 && (
        <ul className="ml-3 border-l border-line-subtle pl-4">
          {node.children.map((c) => (
            <Node key={c.person} node={c} view={view} />
          ))}
        </ul>
      )}
    </li>
  )
}

/** The ruling family, parents above children; each person's page carries the cited ties. */
export function RulingFamilyTree({ view }: { view: HistoryArticleView }) {
  return (
    <ul className="text-sm" aria-label="Ruling family: office holders, parents above their children">
      {view.rulingFamily.map((n) => (
        <Node key={n.person} node={n} view={view} />
      ))}
    </ul>
  )
}
