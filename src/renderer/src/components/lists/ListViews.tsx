import { Link } from 'react-router-dom'
import MediaCard from '../MediaCard'
import CoverImage from '../CoverImage'
import { useIncrementalList } from '../../lib/hooks'
import { configFor } from '../../lib/mediaConfig'
import { yearOf } from '../../lib/listStats'
import { ENTRY_SHAPE } from '../../lib/listEntryLook'
import { communityScoreFromMeta } from '@shared/communityScore'
import type { ListEntry, ListKind } from '@shared/types'
import {
  EntryArt,
  EntryFacts,
  EntryNote,
  RankNumeral,
  ScorePair,
  entryPath,
  type RankedEntry
} from './ListEntryParts'

interface ViewProps {
  kind: ListKind
  entries: RankedEntry[]
  ranked: boolean
  // Mixed media lists label each title with its type.
  mixed: boolean
  listId: number
}

// ---- Grid: large tiles, the rank set above each one ----

export function ListGridView({ kind, entries, ranked, mixed, listId }: ViewProps) {
  const { visible, sentinelRef } = useIncrementalList(entries, 96, listId)
  return (
    <>
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-x-5 gap-y-8">
        {visible.map(({ item, rank }) => (
          <li key={item.itemId} className="min-w-0">
            {ranked && (
              <p className="mb-2">
                <RankNumeral rank={rank} size="sm" />
              </p>
            )}
            {item.media ? (
              <MediaCard item={item.media} showTypeBadge={mixed} />
            ) : (
              <EntityTile kind={kind} item={item} />
            )}
            {item.note && <p className="mt-1.5 line-clamp-2 text-xs text-gray-400">{item.note}</p>}
          </li>
        ))}
      </ol>
      <div ref={sentinelRef} />
    </>
  )
}

function EntityTile({ kind, item }: { kind: ListKind; item: ListEntry }) {
  return (
    <Link to={entryPath(kind, item)} className="group block">
      <EntryArt kind={kind} item={item} widthClass="w-full" thumbWidth={360} hoverZoom />
      <div className="mt-2">
        <p className="line-clamp-2 text-sm font-medium group-hover:text-accent">{item.name}</p>
        <p className="text-xs text-gray-500">
          <EntryFacts item={item} linkDebut={false} />
        </p>
      </div>
    </Link>
  )
}

// ---- Detailed: the editorial view; a ranked list's top three get a podium ----

export function ListDetailedView({
  kind,
  entries,
  ranked,
  mixed,
  podium
}: ViewProps & { podium: boolean }) {
  const top = podium ? entries.slice(0, 3) : []
  const rest = podium ? entries.slice(3) : entries
  return (
    <div className="space-y-8">
      {top.length > 0 && (
        <ol className="grid gap-4 md:grid-cols-2" aria-label="Top three">
          {top.map((e, i) => (
            <li key={e.item.itemId} className={i === 0 ? 'md:col-span-2' : ''}>
              <PodiumCard kind={kind} entry={e} lead={i === 0} mixed={mixed} />
            </li>
          ))}
        </ol>
      )}
      {rest.length > 0 && (
        <ol className="divide-y divide-base-700/70">
          {rest.map((e) => (
            <li key={e.item.itemId}>
              <DetailedRow kind={kind} entry={e} ranked={ranked} mixed={mixed} />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

function PodiumCard({
  kind,
  entry,
  lead,
  mixed
}: {
  kind: ListKind
  entry: RankedEntry
  lead: boolean
  mixed: boolean
}) {
  const { item, rank } = entry
  const to = entryPath(kind, item)
  return (
    <article className="card relative flex h-full gap-5 overflow-hidden p-5">
      {/* The cover, blurred, as the card's own backdrop. Decorative. */}
      {item.imagePath && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <CoverImage
            path={item.imagePath}
            alt=""
            thumbWidth={240}
            rounded=""
            className="h-full w-full scale-125 opacity-20 blur-2xl"
          />
        </div>
      )}
      <div className="relative flex shrink-0 flex-col items-center gap-3">
        <RankNumeral rank={rank} size={lead ? 'lg' : 'md'} />
      </div>
      <Link to={to} className="group relative shrink-0">
        <EntryArt
          kind={kind}
          item={item}
          widthClass={lead ? 'w-40' : 'w-28'}
          thumbWidth={lead ? 480 : 360}
          hoverZoom
        />
      </Link>
      <div className="relative min-w-0 flex-1 space-y-2">
        <Link
          to={to}
          className={`block font-semibold hover:text-accent ${lead ? 'text-2xl' : 'text-lg'} line-clamp-2`}
        >
          {item.name}
        </Link>
        <EntryLines item={item} mixed={mixed} long={lead} />
      </div>
    </article>
  )
}

function DetailedRow({
  kind,
  entry,
  ranked,
  mixed
}: {
  kind: ListKind
  entry: RankedEntry
  ranked: boolean
  mixed: boolean
}) {
  const { item, rank } = entry
  const to = entryPath(kind, item)
  return (
    <article className="flex items-start gap-5 py-5">
      {ranked && (
        <div className="pt-1">
          <RankNumeral rank={rank} />
        </div>
      )}
      <Link to={to} className="group shrink-0">
        <EntryArt kind={kind} item={item} widthClass="w-24" thumbWidth={240} hoverZoom />
      </Link>
      <div className="min-w-0 flex-1 space-y-2">
        <Link to={to} className="line-clamp-1 text-lg font-semibold hover:text-accent">
          {item.name}
        </Link>
        <EntryLines item={item} mixed={mixed} long={false} />
      </div>
    </article>
  )
}

// Facts, scores and status, then the note — or, for a title with no note,
// the opening of its synopsis.
function EntryLines({ item, mixed, long }: { item: ListEntry; mixed: boolean; long: boolean }) {
  const m = item.media
  const native = m?.titleOriginal && m.titleOriginal !== item.name ? m.titleOriginal : null
  return (
    <>
      {native && <p className="line-clamp-1 text-sm text-gray-400">{native}</p>}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
        <EntryFacts item={item} showType={mixed || !m} />
        <ScorePair item={item} />
        {m?.status && (
          <span className="rounded bg-base-700/80 px-1.5 py-0.5 text-[11px] text-gray-300">{m.status}</span>
        )}
      </div>
      {item.note ? (
        <EntryNote note={item.note} />
      ) : m?.synopsis ? (
        <p className={`text-sm text-gray-400 ${long ? 'line-clamp-4' : 'line-clamp-2'}`}>{m.synopsis}</p>
      ) : null}
    </>
  )
}

// ---- Compact: one dense table row per entry ----

export function ListCompactView({ kind, entries, ranked, listId }: ViewProps) {
  const { visible, sentinelRef } = useIncrementalList(entries, 96, listId)
  const isMedia = kind === 'media'
  const th = 'px-3 py-2 text-left text-[11px] font-medium uppercase tracking-wider text-gray-400'
  return (
    <div className="card overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead className="border-b border-base-700">
          <tr>
            {ranked && (
              <th scope="col" className={`${th} w-12 text-right`}>
                #
              </th>
            )}
            <th scope="col" className={th}>
              {isMedia ? 'Title' : 'Name'}
            </th>
            {isMedia ? (
              <>
                <th scope="col" className={th}>Type</th>
                <th scope="col" className={th}>Year</th>
                <th scope="col" className={th}>Status</th>
                <th scope="col" className={`${th} text-right`}>Score</th>
                <th scope="col" className={`${th} text-right`}>Community</th>
              </>
            ) : (
              <th scope="col" className={th}>Details</th>
            )}
            <th scope="col" className={th}>Note</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-base-700/60">
          {visible.map(({ item, rank }) => {
            const m = item.media
            const community = m ? communityScoreFromMeta(m.metadata) : null
            return (
              <tr key={item.itemId} className="hover:bg-base-700/40">
                {ranked && (
                  <td className="px-3 py-1.5 text-right font-semibold tabular-nums text-gray-400">{rank}</td>
                )}
                <td className="px-3 py-1.5">
                  <Link to={entryPath(kind, item)} className="flex min-w-0 items-center gap-3 hover:text-accent">
                    {ENTRY_SHAPE[kind] !== 'text' && (
                      <EntryArt kind={kind} item={item} widthClass="w-8" thumbWidth={80} decorative />
                    )}
                    <span className="line-clamp-1 font-medium">{item.name}</span>
                  </Link>
                </td>
                {m ? (
                  <>
                    <td className="px-3 py-1.5 text-gray-400">{configFor(m.mediaType).singular}</td>
                    <td className="px-3 py-1.5 tabular-nums text-gray-400">{yearOf(m.releaseDate) ?? ''}</td>
                    <td className="px-3 py-1.5 text-gray-400">{m.status ?? ''}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums text-signal-caution">
                      {m.score != null ? `★ ${m.score}` : ''}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums text-gray-400">
                      {community != null ? Math.round(community) : ''}
                    </td>
                  </>
                ) : (
                  <td className="px-3 py-1.5 text-gray-400">
                    <EntryFacts item={item} />
                  </td>
                )}
                <td className="max-w-[18rem] px-3 py-1.5 text-gray-400">
                  <span className="line-clamp-1">{item.note ?? ''}</span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div ref={sentinelRef} />
    </div>
  )
}
