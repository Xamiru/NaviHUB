import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { DragEndEvent, SensorDescriptor, SensorOptions } from '@dnd-kit/core'
import { SortableList, SortableRow } from '../SortableList'
import { Field } from '../Field'
import { EntryArt, EntryFacts, entryPath } from './ListEntryParts'
import type { ListEntry, ListKind } from '@shared/types'

// Arrange mode: the editing surface. Drag (or the Space/Arrow keyboard flow),
// type a position on a ranked list, edit notes, remove entries. Always the
// whole list — filters never apply here, so an order is never computed on a
// subset.
export default function ListArrange({
  kind,
  items,
  ranked,
  sensors,
  onDragEnd,
  onMoveTo,
  onRemove,
  onSaveNote
}: {
  kind: ListKind
  items: ListEntry[]
  ranked: boolean
  sensors: SensorDescriptor<SensorOptions>[]
  onDragEnd: (e: DragEndEvent) => void
  onMoveTo: (itemId: number, index: number) => void
  onRemove: (itemId: number) => void
  onSaveNote: (itemId: number, note: string | null) => void
}) {
  return (
    <SortableList
      ids={items.map((i) => i.itemId)}
      sensors={sensors}
      onDragEnd={onDragEnd}
      className="space-y-2"
    >
      {items.map((item, index) => (
        <ArrangeRow
          key={item.itemId}
          kind={kind}
          item={item}
          index={index}
          total={items.length}
          ranked={ranked}
          onMoveTo={onMoveTo}
          onRemove={onRemove}
          onSaveNote={onSaveNote}
        />
      ))}
    </SortableList>
  )
}

function ArrangeRow({
  kind,
  item,
  index,
  total,
  ranked,
  onMoveTo,
  onRemove,
  onSaveNote
}: {
  kind: ListKind
  item: ListEntry
  index: number
  total: number
  ranked: boolean
  onMoveTo: (itemId: number, index: number) => void
  onRemove: (itemId: number) => void
  onSaveNote: (itemId: number, note: string | null) => void
}) {
  const [note, setNote] = useState(item.note ?? '')
  useEffect(() => setNote(item.note ?? ''), [item.note])
  const [position, setPosition] = useState(String(index + 1))
  useEffect(() => setPosition(String(index + 1)), [index])

  function commitPosition(): void {
    const n = Number.parseInt(position, 10)
    if (!Number.isFinite(n) || n - 1 === index) {
      setPosition(String(index + 1))
      return
    }
    onMoveTo(item.itemId, Math.max(1, Math.min(total, n)) - 1)
  }

  return (
    <SortableRow id={item.itemId} className="card flex items-start gap-3 p-3">
      {(handle) => (
        <>
          <div className="pt-6">{handle}</div>
          {ranked && (
            <Field label={`Position of ${item.name}`} hiddenLabel className="w-14 shrink-0 pt-4">
              <input
                className="input px-1 py-1.5 text-center text-lg font-bold tabular-nums"
                inputMode="numeric"
                value={position}
                onChange={(e) => setPosition(e.target.value.replace(/[^\d]/g, ''))}
                onBlur={commitPosition}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    commitPosition()
                  }
                }}
              />
            </Field>
          )}
          <Link to={entryPath(kind, item)} className="shrink-0">
            <EntryArt kind={kind} item={item} widthClass="w-14" thumbWidth={120} />
          </Link>
          <div className="min-w-0 flex-1">
            <Link to={entryPath(kind, item)} className="line-clamp-1 font-medium hover:text-accent">
              {item.name}
            </Link>
            <p className="mt-0.5 text-xs text-gray-500">
              <EntryFacts item={item} linkDebut={false} />
            </p>
            <Field label="Note" className="mt-2">
              <textarea
                className="input min-h-[2.5rem] resize-y py-1.5 text-sm"
                rows={2}
                placeholder="Why it is here, what to remember"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onBlur={() => {
                  if ((item.note ?? '') !== note) onSaveNote(item.itemId, note.trim() || null)
                }}
              />
            </Field>
          </div>
          <button
            className="px-2 pt-5 text-gray-500 hover:text-red-400"
            onClick={() => onRemove(item.itemId)}
            title={`Remove ${item.name}`}
            aria-label={`Remove ${item.name}`}
          >
            ✕
          </button>
        </>
      )}
    </SortableRow>
  )
}
