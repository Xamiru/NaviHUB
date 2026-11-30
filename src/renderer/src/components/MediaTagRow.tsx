import { useId } from 'react'
import { Link } from 'react-router-dom'
import { usePersistedState } from '@/lib/navState'
import type { MediaTag, MediaTagGroup } from '@shared/types'

// How many tags the collapsed row shows. The detail query sorts genres first,
// then strongest first, so these are the tags that describe the title best.
export const TAG_ROW_LIMIT = 15

// Ungrouped links (genres, the user's own tags) lead, as they do collapsed.
const GROUPS: { key: MediaTagGroup | null; label: string }[] = [
  { key: null, label: 'General' },
  { key: 'content', label: 'Content' },
  { key: 'technical', label: 'Technical' },
  { key: 'sexual', label: 'Sexual content' }
]

// Genres and hand-made tags (no importer scope) always show collapsed.
const isPinned = (t: MediaTag): boolean => t.category === null || t.category === 'genre'

function TagChips({ tags }: { tags: MediaTag[] }): JSX.Element {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <Link key={t.id} to={`/tags/${t.id}`} className="chip hover:text-accent">
          {t.name}
        </Link>
      ))}
    </div>
  )
}

// A title's tags on its detail page. Short lists show whole; a long one (VNDB
// titles carry a hundred or more) shows its genres, the user's own tags and the
// strongest imported tags outside the sexual-content group, and "Show all"
// lists every tag under its source group.
export default function MediaTagRow({ tags }: { tags: MediaTag[] }): JSX.Element | null {
  const [expanded, setExpanded] = usePersistedState('tagsExpanded', false)
  const panelId = useId()
  if (tags.length === 0) return null

  // The strongest imported tags fill what the pinned ones leave; the query's
  // order is kept, so genres still lead.
  const room = Math.max(0, TAG_ROW_LIMIT - tags.filter(isPinned).length)
  const strongest = new Set(
    tags.filter((t) => !isPinned(t) && t.group !== 'sexual').slice(0, room)
  )
  const summary = tags.filter((t) => isPinned(t) || strongest.has(t))
  const collapsible = summary.length < tags.length
  if (!collapsible) {
    return (
      <div className="mt-4">
        <TagChips tags={tags} />
      </div>
    )
  }

  const grouped = tags.some((t) => t.group !== null)
  const sections = grouped
    ? GROUPS.map((g) => ({ ...g, tags: tags.filter((t) => t.group === g.key) })).filter(
        (g) => g.tags.length > 0
      )
    : []

  return (
    <div className="mt-4">
      <div id={panelId}>
        {!expanded ? (
          <TagChips tags={summary} />
        ) : grouped ? (
          <div className="space-y-3">
            {sections.map((s) => (
              <section key={s.label} aria-label={`${s.label} tags`}>
                <h3 className="mb-1.5 text-xs uppercase tracking-wide text-gray-400">
                  {s.label} <span className="text-gray-500">{s.tags.length}</span>
                </h3>
                <TagChips tags={s.tags} />
              </section>
            ))}
          </div>
        ) : (
          <TagChips tags={tags} />
        )}
      </div>
      <button
        type="button"
        className="mt-2 text-xs text-gray-400 hover:text-accent"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((v) => !v)}
      >
        {expanded ? 'Show fewer tags' : `Show all ${tags.length} tags`}
      </button>
    </div>
  )
}
