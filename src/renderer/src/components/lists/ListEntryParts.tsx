import { Link } from 'react-router-dom'
import CoverImage from '../CoverImage'
import { pathForEntity } from '../../lib/listLinks'
import { configFor } from '../../lib/mediaConfig'
import { ENTRY_SHAPE, SHAPE_ASPECT } from '../../lib/listEntryLook'
import { yearOf } from '../../lib/listStats'
import { communityScoreFromMeta } from '@shared/communityScore'
import type { ListEntry, ListKind } from '@shared/types'

// An entry as the views render it: the item plus its rank, which is always
// the position in the FULL list (a type filter never renumbers).
export interface RankedEntry {
  item: ListEntry
  rank: number
}

export function entryPath(kind: ListKind, item: ListEntry): string {
  return pathForEntity(kind, item.entityId, item.mediaType)
}

// The entry's artwork in the shape its kind wants. `widthClass` sizes it; the
// height follows from the shape's aspect ratio.
export function EntryArt({
  kind,
  item,
  widthClass,
  thumbWidth,
  hoverZoom = false,
  decorative = false
}: {
  kind: ListKind
  item: ListEntry
  widthClass: string
  thumbWidth: number
  hoverZoom?: boolean
  // The name is already written beside the art (a table row), so the image
  // takes an empty alt rather than repeating it.
  decorative?: boolean
}) {
  const alt = decorative ? '' : item.name
  const shape = ENTRY_SHAPE[kind]
  const box = `${SHAPE_ASPECT[shape]} ${widthClass} shrink-0 overflow-hidden rounded-lg ring-1 ring-black/40`
  if (shape === 'text') {
    return (
      <div
        className={`${box} flex items-center justify-center bg-gradient-to-br from-base-700 to-base-800 p-2`}
        aria-hidden="true"
      >
        <span className="line-clamp-4 text-center text-xs font-medium text-gray-300">{item.name}</span>
      </div>
    )
  }
  const zoom = hoverZoom ? 'transition-transform group-hover:scale-105' : ''
  if (shape === 'logo') {
    return (
      <div className={`${box} bg-base-800 p-3`}>
        <CoverImage
          path={item.imagePath}
          alt={alt}
          thumbWidth={thumbWidth}
          rounded="rounded"
          className={`h-full w-full !bg-transparent !object-contain ${zoom}`}
        />
      </div>
    )
  }
  return (
    <div className={box}>
      <CoverImage
        path={item.imagePath}
        alt={alt}
        thumbWidth={thumbWidth}
        rounded="rounded-lg"
        className={`h-full w-full ${zoom}`}
      />
    </div>
  )
}

// The large rank numeral of the ranked views.
export function RankNumeral({ rank, size = 'md' }: { rank: number; size?: 'sm' | 'md' | 'lg' }) {
  const cls =
    size === 'lg'
      ? 'text-6xl text-accent'
      : size === 'md'
        ? 'w-14 text-4xl text-gray-400'
        : 'text-3xl text-gray-400'
  return (
    <span className={`shrink-0 text-center font-black tabular-nums leading-none ${cls}`}>
      <span className="sr-only">Rank </span>
      {rank}
    </span>
  )
}

// One-line facts under an entry's name: year and type for a title, the debut
// title for a character, the stored subtitle otherwise.
export function EntryFacts({
  item,
  showType = true,
  linkDebut = true
}: {
  item: ListEntry
  showType?: boolean
  linkDebut?: boolean
}) {
  const m = item.media
  if (m) {
    const parts = [yearOf(m.releaseDate), showType ? configFor(m.mediaType).singular : null].filter(
      Boolean
    )
    return parts.length ? <span>{parts.join(' · ')}</span> : null
  }
  if (item.appearsIn) {
    const to = pathForEntity('media', item.appearsIn.id, item.appearsIn.mediaType)
    return (
      <span>
        from{' '}
        {linkDebut ? (
          <Link to={to} className="text-gray-300 hover:text-accent">
            {item.appearsIn.title}
          </Link>
        ) : (
          item.appearsIn.title
        )}
      </span>
    )
  }
  return item.subtitle ? <span>{item.subtitle}</span> : null
}

// Your score and the community score, as two distinct marks.
export function ScorePair({ item }: { item: ListEntry }) {
  const m = item.media
  if (!m) return null
  const community = communityScoreFromMeta(m.metadata)
  if (m.score == null && community == null) return null
  return (
    <span className="flex items-center gap-3 text-xs tabular-nums">
      {m.score != null && (
        <span className="font-semibold text-signal-caution" title="Your score">
          ★ {m.score}
          <span className="sr-only"> your score</span>
        </span>
      )}
      {community != null && (
        <span className="text-gray-400" title="Community score (0-100)">
          {Math.round(community)}
          <span className="ml-1 text-[10px] uppercase tracking-wider text-gray-500">community</span>
        </span>
      )}
    </span>
  )
}

// The note as readable text, keeping the author's line breaks.
export function EntryNote({ note, clamp }: { note: string; clamp?: boolean }) {
  return (
    <p
      className={`whitespace-pre-line border-l-2 border-accent/50 pl-3 text-sm leading-relaxed text-gray-300 ${
        clamp ? 'line-clamp-3' : ''
      }`}
    >
      {note}
    </p>
  )
}
