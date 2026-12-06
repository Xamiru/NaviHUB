import { useEffect, useState } from 'react'
import { Field } from '../Field'

// Zoom limits shared with the reader's +/- buttons and Ctrl+scroll.
export const ZOOM_MIN = 0.5
export const ZOOM_MAX = 4

// "150", "150%" or "1,5e2" style typos: anything that is not a plain positive
// number is rejected (null) so the field snaps back to the current zoom.
// Accepted values are clamped to the zoom range and rounded to whole percent.
export function parseZoomPercent(text: string): number | null {
  const m = /^\s*(\d+(?:\.\d+)?)\s*%?\s*$/.exec(text)
  if (!m) return null
  const pct = Math.round(Number(m[1]))
  if (!Number.isFinite(pct) || pct <= 0) return null
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, pct / 100))
}

// The reader HUD's zoom percentage: shows the current zoom and takes a typed
// one. Enter or leaving the field applies it, Esc puts the current zoom back.
export default function ZoomInput({ zoom, onChange }: { zoom: number; onChange: (zoom: number) => void }) {
  const shown = String(Math.round(zoom * 100))
  const [draft, setDraft] = useState(shown)
  const [editing, setEditing] = useState(false)
  useEffect(() => {
    if (!editing) setDraft(shown)
  }, [shown, editing])

  function commit() {
    const z = parseZoomPercent(draft)
    if (z != null && z !== zoom) onChange(z)
    setDraft(z != null ? String(Math.round(z * 100)) : shown)
    setEditing(false)
  }

  return (
    <Field label="Zoom percent" hiddenLabel className="contents">
      <input
        type="text"
        inputMode="numeric"
        value={editing ? draft : shown}
        title={`Zoom ${Math.round(ZOOM_MIN * 100)}–${Math.round(ZOOM_MAX * 100)}%: type a number, Enter applies`}
        className={`w-11 rounded bg-transparent px-1 py-0.5 text-center text-xs tabular-nums hover:bg-base-800 focus:bg-base-800 ${
          zoom !== 1 ? 'text-accent' : 'text-gray-400'
        }`}
        onFocus={(e) => {
          setEditing(true)
          setDraft(shown)
          e.currentTarget.select()
        }}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            e.currentTarget.blur()
          } else if (e.key === 'Escape') {
            e.preventDefault()
            e.stopPropagation()
            setDraft(shown)
            setEditing(false)
            // Blur after the revert so commit() sees the current zoom.
            const el = e.currentTarget
            requestAnimationFrame(() => el.blur())
          }
        }}
      />
    </Field>
  )
}

export function ZoomField(props: { zoom: number; onChange: (zoom: number) => void }) {
  return (
    <span className="flex items-center">
      <ZoomInput {...props} />
      <span className="text-xs text-gray-500" aria-hidden="true">
        %
      </span>
    </span>
  )
}
