import type { ReactNode } from 'react'
import BackButton from '../BackButton'
import FannedCovers, { fannedWidth } from './FannedCovers'
import { mediaUrl } from '@shared/mediaUrl'
import { KIND_LABEL } from '../../lib/listLinks'
import { configFor } from '../../lib/mediaConfig'
import type { ListStats } from '../../lib/listStats'
import type { ListKind } from '@shared/types'

// The list page's header: the opening entry blurred behind, the first covers
// fanned beside the title, and a strip of what the list holds.
export default function ListHero({
  title,
  description,
  kind,
  ranked,
  images,
  backdrop: backdropPath,
  stats,
  actions
}: {
  title: string
  description: string | null
  kind: ListKind
  ranked: boolean
  // Covers for the fan (empty for kinds whose art is not a portrait).
  images: (string | null)[]
  // The opening entry's image, blurred behind everything.
  backdrop: string | null
  stats: ListStats
  actions: ReactNode
}) {
  const backdrop = mediaUrl(backdropPath)
  return (
    <>
      <BackButton fallback="/lists" />
      <header className="relative mb-6 overflow-hidden rounded-2xl border border-line-subtle">
        {backdrop && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img src={backdrop} alt="" className="h-full w-full scale-125 object-cover opacity-30 blur-2xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-base-900 via-base-900/80 to-base-900/40" />
          </div>
        )}
        <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-end">
          {images.length > 0 && (
            <div className="hidden shrink-0 md:block" style={{ width: fannedWidth(images.length, 'hero') }}>
              <FannedCovers images={images} size="hero" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gray-400">
              {ranked ? 'Ranked list' : 'List'} · {KIND_LABEL[kind]}
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h1>
            {description && (
              <p className="mt-2 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-gray-300">
                {description}
              </p>
            )}
            <StatsStrip stats={stats} />
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:self-start">{actions}</div>
        </div>
      </header>
    </>
  )
}

function StatsStrip({ stats }: { stats: ListStats }) {
  const cells: { value: string; label: string; bar?: number }[] = [
    { value: String(stats.count), label: stats.count === 1 ? 'entry' : 'entries' }
  ]
  if (stats.completed != null && stats.count > 0) {
    const pct = Math.round((stats.completed / stats.count) * 100)
    cells.push({ value: `${stats.completed}/${stats.count}`, label: `completed · ${pct}%`, bar: pct })
  }
  if (stats.averageScore != null) {
    cells.push({ value: `★ ${stats.averageScore}`, label: `your average (${stats.scored} scored)` })
  }
  if (stats.sourceTitles != null) {
    cells.push({ value: String(stats.sourceTitles), label: stats.sourceTitles === 1 ? 'title' : 'titles' })
  }
  const types = stats.types.length > 1 ? stats.types : []
  return (
    <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-3">
      {cells.map((c) => (
        <div key={c.label} className="min-w-[5rem]">
          <p className="text-xl font-semibold tabular-nums text-white">{c.value}</p>
          <p className="text-xs text-gray-400">{c.label}</p>
          {c.bar != null && (
            <div className="mt-1 h-1 w-28 overflow-hidden rounded bg-base-700" aria-hidden="true">
              <div className="h-full bg-accent" style={{ width: `${c.bar}%` }} />
            </div>
          )}
        </div>
      ))}
      {types.length > 0 && (
        <p className="text-xs text-gray-400">
          {types.map((t) => `${t.count} ${configFor(t.type).singular}`).join(' · ')}
        </p>
      )}
    </div>
  )
}
