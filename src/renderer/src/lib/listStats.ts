import type { ListEntry, MediaType } from '@shared/types'

export interface ListStats {
  count: number
  // Media lists only (null elsewhere).
  completed: number | null
  averageScore: number | null
  scored: number
  // Media types present, in first-appearance order, with counts.
  types: { type: MediaType; count: number }[]
  // Character lists: how many distinct titles the characters come from.
  sourceTitles: number | null
}

// `completedByType` is each type's completed status (completedStatusByType):
// statuses are user-renameable, so "completed" is resolved positionally.
export function listStats(
  items: ListEntry[],
  completedByType: Map<MediaType, string>
): ListStats {
  const types = new Map<MediaType, number>()
  let completed = 0
  let scoreSum = 0
  let scored = 0
  let anyMedia = false
  const titles = new Set<number>()
  let anyCharacter = false
  for (const item of items) {
    const m = item.media
    if (m) {
      anyMedia = true
      types.set(m.mediaType, (types.get(m.mediaType) ?? 0) + 1)
      const done = completedByType.get(m.mediaType)
      if (done && norm(m.status) === norm(done)) completed++
      if (m.score != null) {
        scoreSum += m.score
        scored++
      }
    }
    if (item.appearsIn !== undefined) {
      if (item.appearsIn) titles.add(item.appearsIn.id)
      anyCharacter = anyCharacter || item.appearsIn !== null
    }
  }
  return {
    count: items.length,
    completed: anyMedia ? completed : null,
    averageScore: scored > 0 ? Math.round((scoreSum / scored) * 10) / 10 : null,
    scored,
    types: [...types].map(([type, count]) => ({ type, count })),
    sourceTitles: anyCharacter ? titles.size : null
  }
}

function norm(s: string | null | undefined): string {
  return (s ?? '').trim().toLowerCase()
}

export function yearOf(date: string | null | undefined): string | null {
  const y = date?.slice(0, 4)
  return y && /^\d{4}$/.test(y) ? y : null
}
