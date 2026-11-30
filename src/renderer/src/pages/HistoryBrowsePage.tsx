import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  EVENT_TYPES,
  INTERPRETATION_TOPICS,
  PERIOD_TYPES,
  PERSON_ROLES,
  PLACE_TYPES,
  POLITY_TYPES,
  REGIONS,
  regionLabel
} from '@shared/history/schema'
import type { HistoryBrowseRow } from '@shared/types'
import PageHeader from '../components/PageHeader'
import PageStatus from '../components/PageStatus'
import EmptyState from '../components/EmptyState'
import { Field } from '../components/Field'
import { RefCard, RefLink, RefRow } from '../components/history/HistoryBits'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { usePersistedState } from '../lib/navState'
import { useDebouncedValue, useIncrementalList } from '../lib/hooks'
import { useHistoryImageRefresh } from '../lib/historyUi'
import { browseEra, browseEras, filterBrowseRows, type BrowseKind, type BrowseSort, type BrowseStatus } from '@shared/history/browse'

// Every History page by kind: people, states, events, periods, places, themes
// and the recorded debates (interpretations), with region, era, type and
// read-status filters. The timeline and decade pages read by time; this page
// answers "which people do we have" and "what have I not read yet".

const KINDS: Array<{ key: BrowseKind; label: string }> = [
  { key: 'event', label: 'Events' },
  { key: 'person', label: 'People' },
  { key: 'polity', label: 'States' },
  { key: 'period', label: 'Periods' },
  { key: 'place', label: 'Places' },
  { key: 'theme', label: 'Themes' },
  { key: 'interpretation', label: 'Debates' }
]

const TYPE_LABELS: Record<BrowseKind, Record<string, string>> = {
  event: EVENT_TYPES,
  person: PERSON_ROLES,
  polity: POLITY_TYPES,
  period: PERIOD_TYPES,
  place: PLACE_TYPES,
  theme: {},
  interpretation: INTERPRETATION_TOPICS
}

const CARD_KINDS = new Set<BrowseKind>(['event', 'person', 'polity', 'period'])

export default function HistoryBrowsePage() {
  const { data, isLoading, isError, refetch, dataUpdatedAt } = useQuery({ queryKey: qk.history.browse, queryFn: () => api.history.browse() })
  useHistoryImageRefresh(dataUpdatedAt)
  const [params] = useSearchParams()
  const asked = KINDS.find((k) => k.key === params.get('kind'))?.key
  const [kind, setKind] = usePersistedState<BrowseKind>('history.browse.kind', asked ?? 'event')
  const [text, setText] = usePersistedState('history.browse.text', '')
  const [region, setRegion] = usePersistedState('history.browse.region', params.get('region') ?? 'all')
  const [era, setEra] = usePersistedState('history.browse.era', params.get('era') ?? 'all')
  const [type, setType] = usePersistedState('history.browse.type', 'all')
  const asks = params.get('status')
  const [status, setStatus] = usePersistedState<BrowseStatus>(
    'history.browse.status',
    asks === 'unread' || asks === 'read' || asks === 'favorite' ? asks : 'all'
  )
  const [sort, setSort] = usePersistedState<BrowseSort>('history.browse.sort', 'time')
  const q = useDebouncedValue(text, 150)

  const counts = useMemo(() => {
    const m = new Map<string, number>()
    for (const r of data ?? []) m.set(r.info.kind, (m.get(r.info.kind) ?? 0) + 1)
    return m
  }, [data])
  const ofKind = useMemo(() => (data ?? []).filter((r) => r.info.kind === kind), [data, kind])
  const types = useMemo(() => [...new Set(ofKind.flatMap((r) => r.types))].sort((a, b) => label(kind, a).localeCompare(label(kind, b))), [ofKind, kind])
  const eras = useMemo(() => browseEras(ofKind), [ofKind])
  const regions = useMemo(() => REGIONS.filter((r) => ofKind.some((x) => x.regions.includes(r.key))), [ofKind])
  const rows = useMemo(
    () => filterBrowseRows(ofKind, { text: q, region, era, type, status, sort }),
    [ofKind, q, region, era, type, status, sort]
  )
  const scope = `${kind}|${q}|${region}|${era}|${type}|${status}|${sort}`
  const { visible, sentinelRef, hasMore } = useIncrementalList(rows, 96, scope)

  const pickKind = (k: BrowseKind) => {
    setKind(k)
    setType('all')
    setEra('all')
    setRegion('all')
  }

  if (isLoading) return <PageStatus>Loading History pages…</PageStatus>
  return (
    <div className="mx-auto max-w-[1400px] p-6">
      <PageHeader title="Browse" className="mb-5" />
      {isError ? (
        <PageStatus>
          The History pages could not be loaded.{' '}
          <button type="button" className="underline" onClick={() => void refetch()}>
            Retry
          </button>
        </PageStatus>
      ) : !data?.length ? (
        <EmptyState title="No History pages yet" body="Pages arrive with each research session." />
      ) : (
        <>
          <nav className="mb-4 flex flex-wrap items-center gap-2" aria-label="Kinds of page">
            {KINDS.map((k) => (
              <button
                key={k.key}
                type="button"
                className={`pill ${kind === k.key ? 'pill-active' : ''}`}
                aria-pressed={kind === k.key}
                onClick={() => pickKind(k.key)}
              >
                {k.label} <span className={kind === k.key ? 'opacity-70' : 'text-gray-500'}>{counts.get(k.key) ?? 0}</span>
              </button>
            ))}
          </nav>
          <div className="mb-5 flex flex-wrap items-end gap-3">
            <div className="w-64">
              <Field label="Filter by name">
                <input className="input" placeholder="Name or native name" value={text} onChange={(e) => setText(e.target.value)} />
              </Field>
            </div>
            {regions.length > 1 && (
              <Field label="Region">
                <select className="input w-auto" value={region} onChange={(e) => setRegion(e.target.value)}>
                  <option value="all">All regions</option>
                  {regions.map((r) => (
                    <option key={r.key} value={r.key}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            {eras.length > 1 && (
              <Field label="Era">
                <select className="input w-auto" value={era} onChange={(e) => setEra(e.target.value)}>
                  <option value="all">All eras</option>
                  {eras.map((x) => (
                    <option key={x.key} value={x.key}>
                      {x.label}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            {types.length > 1 && (
              <Field label="Type">
                <select className="input w-auto" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="all">All types</option>
                  {types.map((t) => (
                    <option key={t} value={t}>
                      {label(kind, t)}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            <Field label="Status">
              <select className="input w-auto" value={status} onChange={(e) => setStatus(e.target.value as BrowseStatus)}>
                <option value="all">All</option>
                <option value="unread">Not read yet</option>
                <option value="read">Read</option>
                <option value="favorite">Favorites</option>
              </select>
            </Field>
            <Field label="Sort">
              <select className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value as BrowseSort)}>
                <option value="time">By date</option>
                <option value="title">By name</option>
                {kind === 'event' && <option value="prominence">Leading first</option>}
              </select>
            </Field>
            <p className="ml-auto text-xs tabular-nums text-ink-muted" role="status">
              {rows.length} of {ofKind.length}
            </p>
          </div>
          {rows.length === 0 ? (
            <p className="text-sm text-ink-muted">No pages match these filters.</p>
          ) : CARD_KINDS.has(kind) ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-5">
              {visible.map((r) => (
                <li key={r.info.ref}>
                  <RefCard info={r.info} aspect={kind === 'person' ? 'aspect-[3/4]' : 'aspect-[4/3]'} caption={caption(r)} />
                </li>
              ))}
            </ul>
          ) : kind === 'interpretation' ? (
            <ul className="divide-y divide-line-subtle rounded-lg border border-line-subtle bg-base-900/40">
              {visible.map((r) => (
                <li key={r.info.ref} className="flex flex-wrap items-baseline gap-x-3 px-4 py-3 text-sm">
                  <span className="font-medium text-ink">{r.info.title}</span>
                  <span className="text-ink-secondary">
                    about <RefLink info={r.about[0]} />
                    {r.about.length > 1 && <span className="text-ink-muted"> and {r.about.length - 1} more</span>}
                  </span>
                  <span className="ml-auto text-xs text-ink-muted">{statusText(r)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-x-6 gap-y-1 rounded-lg border border-line-subtle bg-base-900/40 p-4 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((r) => (
                <li key={r.info.ref} className="py-1.5">
                  <RefRow info={r.info} extra={statusText(r) ? <span className="text-xs text-ink-muted">{statusText(r)}</span> : undefined} />
                </li>
              ))}
            </ul>
          )}
          {hasMore && <div ref={sentinelRef} className="h-8" />}
        </>
      )}
    </div>
  )
}

function label(kind: BrowseKind, key: string): string {
  return TYPE_LABELS[kind][key] ?? key
}

function statusText(r: HistoryBrowseRow): string {
  return [r.favorite && 'Favorite', r.read && 'Read'].filter(Boolean).join(' · ')
}

function caption(r: HistoryBrowseRow): string {
  const where = r.regions[0] ? regionLabel(r.regions[0]) : null
  const era = r.info.years ? null : r.s !== null ? browseEra(r.s).label : null
  return [r.info.sub, r.info.years ?? era, where, statusText(r) || null].filter(Boolean).join(' · ')
}
