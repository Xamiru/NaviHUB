import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { REGIONS } from '@shared/history/schema'
import { browseEra } from '@shared/history/browse'
import type { HistoryTimelineItem } from '@shared/types'

// How much of History's events the user has read, by region and by era. Each
// row opens Browse on the events of that region or era not read yet. The bars
// are decorative; the numbers beside them carry the same values.

interface Row {
  key: string
  label: string
  read: number
  total: number
  to: string
}

function Bars({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div>
      <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">{title}</h3>
      <ul className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.key}>
            <Link to={r.to} className="group grid grid-cols-[minmax(0,10rem)_1fr_auto] items-center gap-3 text-xs">
              <span className="truncate text-ink-secondary group-hover:text-accent">{r.label}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-base-700" aria-hidden="true">
                <span className="block h-full rounded-full bg-accent" style={{ width: `${r.total ? (r.read / r.total) * 100 : 0}%` }} />
              </span>
              <span className="tabular-nums text-ink-muted">
                {r.read} of {r.total} read
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ReadingProgress({ items }: { items: HistoryTimelineItem[] }) {
  const { regions, eras } = useMemo(() => {
    const byRegion = new Map<string, { read: number; total: number }>()
    const byEra = new Map<string, { label: string; from: number; read: number; total: number }>()
    for (const i of items) {
      const r = byRegion.get(i.lane) ?? { read: 0, total: 0 }
      r.total++
      if (i.read) r.read++
      byRegion.set(i.lane, r)
      const era = browseEra(i.s)
      const e = byEra.get(era.key) ?? { label: era.label, from: era.from, read: 0, total: 0 }
      e.total++
      if (i.read) e.read++
      byEra.set(era.key, e)
    }
    return {
      regions: REGIONS.filter((r) => byRegion.has(r.key)).map((r) => ({
        key: r.key,
        label: r.label,
        ...byRegion.get(r.key)!,
        to: `/history/browse?kind=event&region=${r.key}&status=unread`
      })),
      eras: [...byEra.entries()]
        .sort((a, b) => a[1].from - b[1].from)
        .map(([key, e]) => ({ key, label: e.label, read: e.read, total: e.total, to: `/history/browse?kind=event&era=${key}&status=unread` }))
    }
  }, [items])
  if (!items.length) return null
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Bars title="By region" rows={regions} />
      <Bars title="By era" rows={eras} />
    </div>
  )
}
