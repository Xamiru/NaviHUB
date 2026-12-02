import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { usePersistedState } from '../lib/navState'
import { configFor } from '../lib/mediaConfig'
import { useFranchiseLibrary } from '../lib/useFranchiseLibrary'
import { mediaUrl, thumbUrl } from '@shared/mediaUrl'
import {
  FRANCHISES,
  FRANCHISE_MEDIA_TYPES,
  franchiseMediaTypes,
  matchLibrary,
  type FranchiseCfg
} from '@shared/franchises'
import type { MediaType } from '@shared/types'
import PageHeader from '../components/PageHeader'

// The franchise index: one hero card per curated franchise with the user's
// completion state. Everything derives from the bundled canon + the per-type
// library lists HomePage-style pages already share, plus the hero art cache
// map (cached local art only).
export default function FranchisesPage() {
  const { items, isLoading, error, refetch: refetchLibrary, isFinished } =
    useFranchiseLibrary(FRANCHISE_MEDIA_TYPES)
  const [typeFilter, setTypeFilter] = usePersistedState<MediaType | 'all'>('franchises.type', 'all')
  const activeType =
    typeFilter !== 'all' && FRANCHISE_MEDIA_TYPES.includes(typeFilter) ? typeFilter : 'all'
  const shown =
    activeType === 'all'
      ? FRANCHISES
      : FRANCHISES.filter((f) => franchiseMediaTypes(f).includes(activeType))
  // One pass over the library for every card, not one per card render.
  const progress = useMemo(() => {
    const out = new Map<string, { owned: number; finished: number }>()
    for (const f of FRANCHISES) {
      const owned = [...matchLibrary(f.entries, items).values()]
      out.set(f.id, { owned: owned.length, finished: owned.filter(isFinished).length })
    }
    return out
  }, [items, isFinished])

  const { data: heroMap = {}, isSuccess: heroMapLoaded } = useQuery({
    queryKey: qk.franchise.heroMap,
    queryFn: () => api.franchise.heroMap()
  })
  // Hero art is downloaded only when the user presses the button; until a
  // cached path lands the cards show their tinted panel, never a remote URL.
  // While the batch runs, artStatus is polled and the map re-read when it ends.
  const qc = useQueryClient()
  const [caching, setCaching] = useState(false)
  const { data: artStatus } = useQuery({
    queryKey: qk.franchise.artStatus,
    queryFn: () => api.franchise.artStatus(),
    enabled: caching,
    refetchInterval: caching ? 1500 : false
  })
  useEffect(() => {
    if (caching && artStatus && !artStatus.running) {
      setCaching(false)
      qc.invalidateQueries({ queryKey: qk.franchise.heroMap })
    }
  }, [caching, artStatus, qc])
  const artMissing = heroMapLoaded && Object.values(heroMap).some((path) => !path)
  async function downloadArt(): Promise<void> {
    await api.franchise.ensureHeroes()
    // Read the status fresh before following it: a cached "not running" from an
    // earlier batch would end this one at once. A batch already running (the
    // other franchise page's) is followed the same way.
    await qc.fetchQuery({
      queryKey: qk.franchise.artStatus,
      queryFn: () => api.franchise.artStatus(),
      staleTime: 0
    })
    setCaching(true)
  }

  if (isLoading || error) {
    return (
      <div className="p-6">
        <PageHeader title="Franchises" />
        {isLoading ? (
          <p className="text-sm text-gray-400" role="status">Loading your library…</p>
        ) : (
          <div className="card p-6" role="alert">
            <p className="text-sm text-red-300">
              Could not load your library{error instanceof Error ? ` — ${error.message}` : '.'}
            </p>
            <button className="btn-ghost mt-3" onClick={refetchLibrary}>Try again</button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="p-6">
      <PageHeader title="Franchises" />
      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
        {(['all', ...FRANCHISE_MEDIA_TYPES] as const).map((t) => (
          <button
            key={t}
            className={`pill ${activeType === t ? 'pill-active' : ''}`}
            aria-pressed={activeType === t}
            onClick={() => setTypeFilter(t)}
          >
            {t === 'all' ? 'All' : configFor(t).plural}
          </button>
        ))}
      </div>
      {(artMissing || caching) && (
        <div className="mb-4 flex items-center gap-3">
          {caching ? (
            <span className="chip text-gray-400" role="status">
              Caching art{artStatus?.running ? ` ${artStatus.done}/${artStatus.total}` : '…'}
            </span>
          ) : (
            <button className="btn-ghost" onClick={() => void downloadArt()}>
              Download artwork
            </button>
          )}
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((f) => (
          <FranchiseCard
            key={f.id}
            cfg={f}
            heroSrcs={heroSources(heroMap[f.id])}
            owned={progress.get(f.id)?.owned ?? 0}
            finished={progress.get(f.id)?.finished ?? 0}
          />
        ))}
      </div>
    </div>
  )
}

// The cached hero is wide artwork shown in a 10rem banner, so cards load its
// thumbnail and fall back to the full file. Nothing remote is shown before the
// user downloads the artwork.
function heroSources(cached: string | null | undefined): string[] {
  if (!cached) return []
  return [thumbUrl(cached, 480), mediaUrl(cached)].filter((src): src is string => !!src)
}

function FranchiseCard({
  cfg,
  heroSrcs,
  owned,
  finished
}: {
  cfg: FranchiseCfg
  heroSrcs: string[]
  owned: number
  finished: number
}) {
  // A failed source falls through to the next; when every one fails (or there
  // is no cached art yet) the card shows its tinted panel instead of a broken
  // image.
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set())
  const heroSrc = heroSrcs.find((src) => !failed.has(src))
  const total = cfg.entries.length
  const pct = total ? Math.round((finished / total) * 100) : 0
  return (
    <Link
      to={`/franchises/${cfg.id}`}
      className="card group block overflow-hidden transition-colors hover:border-accent/60"
    >
      <div className="relative h-40 bg-base-700">
        {heroSrc && (
          <img
            src={heroSrc}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setFailed((prev) => new Set(prev).add(heroSrc))}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-base-800 via-base-800/30 to-transparent" />
        <div className="absolute bottom-2 left-4 right-4">
          <p className="truncate text-xl font-semibold drop-shadow" style={{ color: cfg.color }}>
            {cfg.name}
          </p>
        </div>
      </div>
      <div className="p-4 pt-3">
        <p className="mb-2 truncate text-xs text-gray-500">{cfg.tagline}</p>
        <p className="mb-2 text-sm text-gray-300">
          Owned {owned} of {total} · Finished {finished}
        </p>
        <p className="mb-2 truncate text-xs text-gray-500">
          {franchiseMediaTypes(cfg).map((t) => configFor(t).plural).join(' · ')}
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-base-700">
          <div
            className="h-full rounded-full transition-[width]"
            style={{ width: `${pct}%`, background: cfg.color }}
          />
        </div>
      </div>
    </Link>
  )
}
