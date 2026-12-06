import { useEffect, useRef, useState } from 'react'
import type { AchievementGroupSuggestion } from '@shared/types'
import { Field } from './Field'

// DLC sections of an achievement set. Steam has no achievement-to-DLC field,
// so main suggests the trailing prefix runs of its list (The Witcher 3's
// EP1_*, EP2_*) and the user names each one once; see achievementsCore
// suggestDlcGroups.

const dismissKey = (mediaId: number): string => `achievements.dlcDismissed.${mediaId}`

// Suggestions the user answered "Not DLC" to, remembered per title by their
// prefixes so a different suggestion later still shows.
export function readDismissed(mediaId: number): string {
  try {
    return localStorage.getItem(dismissKey(mediaId)) ?? ''
  } catch {
    return ''
  }
}

// Stored after the user ungroups the last section by hand: they have decided
// about this title's DLC, so no suggestion is offered again.
export const DISMISS_ALL = '*'

export function dismissAll(mediaId: number): string {
  try {
    localStorage.setItem(dismissKey(mediaId), DISMISS_ALL)
  } catch {
    // storage unavailable: the card may show again next visit
  }
  return DISMISS_ALL
}

export function suggestionSignature(suggestions: readonly AchievementGroupSuggestion[]): string {
  return suggestions.map((s) => `${s.key}:${s.achievementIds.length}`).join(',')
}

export function DlcSuggestionCard({
  mediaId,
  suggestions,
  busy,
  onCreate,
  onDismiss
}: {
  mediaId: number
  suggestions: AchievementGroupSuggestion[]
  busy: boolean
  onCreate: (named: { name: string; achievementIds: number[] }[]) => void
  onDismiss: () => void
}) {
  const [names, setNames] = useState<Record<string, string>>({})
  const named = suggestions
    .map((s) => ({ name: (names[s.key] ?? '').trim(), achievementIds: s.achievementIds }))
    .filter((s) => s.name)

  function dismiss(): void {
    try {
      localStorage.setItem(dismissKey(mediaId), suggestionSignature(suggestions))
    } catch {
      // storage unavailable: it shows again next visit
    }
    onDismiss()
  }

  return (
    <section aria-labelledby="dlc-suggestion-title" className="card mb-6 max-w-3xl p-5">
      <h3 id="dlc-suggestion-title" className="font-medium text-white">
        These look like DLC achievements
      </h3>
      <p className="mt-1 text-sm leading-6 text-gray-300">
        Steam adds a DLC’s achievements to the end of the game’s list without saying which DLC they
        belong to. Name each group to show it as its own section; the game’s totals still count
        everything.
      </p>
      <div className="mt-4 space-y-4">
        {suggestions.map((s) => (
          <Field
            key={s.key}
            label={`${s.achievementIds.length} achievements starting with ${s.key}_`}
            description={`Including ${s.sample.join(', ')}`}
          >
            <input
              className="input h-9 w-full max-w-sm"
              placeholder="DLC name, e.g. Hearts of Stone"
              value={names[s.key] ?? ''}
              onChange={(event) => setNames((prev) => ({ ...prev, [s.key]: event.target.value }))}
            />
          </Field>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn-primary" disabled={busy || named.length === 0} onClick={() => onCreate(named)}>
          {named.length > 1 ? `Create ${named.length} sections` : 'Create section'}
        </button>
        <button className="btn-ghost" disabled={busy} onClick={dismiss}>
          Not DLC
        </button>
      </div>
      {suggestions.length > 1 && (
        <p className="mt-3 text-xs text-gray-400">
          A group left unnamed stays with the base game; Group as DLC in the menu can add it later.
        </p>
      )}
    </section>
  )
}

// One section's heading: its name, its own progress, Rename and Ungroup.
export function GroupHeading({
  id,
  name,
  unlocked,
  total,
  busy,
  onRename,
  onUngroup
}: {
  id: string
  name: string
  unlocked: number
  total: number
  busy: boolean
  onRename?: (name: string) => void
  onUngroup?: () => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)
  const renameRef = useRef<HTMLButtonElement>(null)
  const wasEditing = useRef(false)
  // Closing the form unmounts its focused button; hand focus back to Rename.
  useEffect(() => {
    if (wasEditing.current && !editing) renameRef.current?.focus()
    wasEditing.current = editing
  }, [editing])
  const pct = total ? Math.round((unlocked / total) * 100) : 0
  return (
    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
      {/* The section is labelled by this heading, so it stays mounted (visually
          hidden) while the rename form shows. */}
      <h3 id={id} className={editing ? 'sr-only' : 'text-base font-semibold text-white'}>
        {name}
      </h3>
      {editing && (
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (draft.trim()) onRename?.(draft.trim())
            setEditing(false)
          }}
        >
          <Field label={`New name for ${name}`} hiddenLabel className="contents">
            <input className="input h-8 w-56" value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus />
          </Field>
          <button className="btn h-8" type="submit" disabled={busy || !draft.trim()}>
            Save
          </button>
          <button className="btn-ghost h-8" type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      )}
      <span className="text-sm text-gray-400">
        {unlocked} / {total}
      </span>
      <span aria-hidden="true" className="h-1.5 w-28 overflow-hidden rounded-full bg-base-700">
        <span className="block h-full bg-accent" style={{ width: `${pct}%` }} />
      </span>
      {!editing && onRename && (
        <button
          ref={renameRef}
          className="text-xs text-accent hover:underline"
          disabled={busy}
          aria-label={`Rename ${name}`}
          onClick={() => {
            setDraft(name)
            setEditing(true)
          }}
        >
          Rename
        </button>
      )}
      {!editing && onUngroup && (
        <button
          className="text-xs text-accent hover:underline"
          disabled={busy}
          aria-label={`Ungroup ${name}`}
          onClick={onUngroup}
        >
          Ungroup
        </button>
      )}
    </div>
  )
}
