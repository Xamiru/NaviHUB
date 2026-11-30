import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLeaveDeleted, usePersistedState } from '../lib/navState'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { KIND_NOUN } from '../lib/listLinks'
import { configFor } from '../lib/mediaConfig'
import { completedStatusByType, useSettings } from '../lib/hooks'
import { listStats } from '../lib/listStats'
import { ENTRY_SHAPE } from '../lib/listEntryLook'
import { LIST_VIEWS, loadListView, saveListView, type ListView } from '../lib/listViewPrefs'
import PageStatus from '../components/PageStatus'
import EmptyState from '../components/EmptyState'
import ActionMenu from '../components/ActionMenu'
import { useOptimisticReorder } from '../components/SortableList'
import UniversalPicker, { type PickedEntity } from '../components/UniversalPicker'
import ListHero from '../components/lists/ListHero'
import ListArrange from '../components/lists/ListArrange'
import { ListCompactView, ListDetailedView, ListGridView } from '../components/lists/ListViews'
import type { RankedEntry } from '../components/lists/ListEntryParts'
import type { MediaType } from '@shared/types'
import { confirmDialog } from '../lib/confirm'

// A list opens as a showcase (Detailed / Grid / Compact); editing — drag,
// type a position, notes, add, remove — lives behind Arrange.
export default function ListDetailPage() {
  const { id } = useParams()
  const listId = Number(id)
  const leaveDeleted = useLeaveDeleted()
  const qc = useQueryClient()
  const { data: settings } = useSettings()

  const { data: list, isLoading } = useQuery({
    queryKey: qk.lists.detail(listId),
    queryFn: () => api.lists.get(listId)
  })

  const [arranging, setArranging] = usePersistedState('listArrange', false)
  const [adding, setAdding] = usePersistedState('listAdding', false)
  const [typeFilter, setTypeFilter] = usePersistedState<MediaType | null>('listType', null)
  // null until the user picks: the list's own default (ranked → Detailed).
  const [pickedView, setPickedView] = useState<ListView | null>(null)

  const invalidate = (): void => {
    qc.invalidateQueries({ queryKey: qk.lists.all })
  }

  // Optimistic reorder over the server's item list (shared with playlists).
  const { items, setItems, sensors, onDragEnd, moveTo } = useOptimisticReorder(
    list?.items,
    (next) =>
      api.lists.reorder(
        listId,
        next.map((i) => i.itemId)
      ),
    invalidate
  )

  const completedByType = useMemo(() => completedStatusByType(settings), [settings])
  const ranked = list?.ranked ?? false

  // Rank is the position in the whole list; the type filter only hides rows.
  const allEntries: RankedEntry[] = useMemo(
    () => items.map((item, i) => ({ item, rank: i + 1 })),
    [items]
  )
  const types = useMemo(() => {
    const seen: MediaType[] = []
    for (const i of items) if (i.media && !seen.includes(i.media.mediaType)) seen.push(i.media.mediaType)
    return seen
  }, [items])
  const mixed = types.length > 1
  const activeType = typeFilter && types.includes(typeFilter) ? typeFilter : null
  const entries = activeType
    ? allEntries.filter((e) => e.item.media?.mediaType === activeType)
    : allEntries
  // Arrange shows the whole list, so its header counts the whole list too.
  const statsSource = arranging ? allEntries : entries
  const stats = useMemo(
    () => listStats(statsSource.map((e) => e.item), completedByType),
    [statsSource, completedByType]
  )

  if (isLoading) return <PageStatus>Loading…</PageStatus>
  if (!list) return <PageStatus>List not found.</PageStatus>

  const kind = list.kind
  const listTitle = list.title
  const view = pickedView ?? loadListView(ranked)
  const empty = items.length === 0
  // An empty list is never a dead end: the Add panel shows by itself.
  const showPicker = adding || empty

  function chooseView(v: ListView): void {
    setPickedView(v)
    saveListView(v)
  }

  async function addEntity(e: PickedEntity) {
    // Keep the panel open: on an empty list it was showing only because the
    // list was empty, and the first add would otherwise close it mid-flow.
    setAdding(true)
    await api.lists.addItem(listId, e.entityId)
    await qc.invalidateQueries({ queryKey: qk.lists.detail(listId) })
    invalidate()
  }

  async function removeItem(itemId: number) {
    setItems((prev) => prev.filter((i) => i.itemId !== itemId))
    await api.lists.removeItem(itemId)
    invalidate()
  }

  async function saveNote(itemId: number, note: string | null) {
    await api.lists.updateItem(itemId, { note })
    invalidate()
  }

  async function del() {
    const ok = await confirmDialog(`Delete the list “${listTitle}”? This can’t be undone.`, {
      confirmLabel: 'Delete',
      danger: true
    })
    if (!ok) return
    await api.lists.remove(listId)
    const base = `/lists/${listId}`
    leaveDeleted((path) => path === base || path.startsWith(`${base}/`), '/lists')
    invalidate()
  }

  const actions = (
    <>
      {!empty && (
        <button
          className={showPicker ? 'btn-primary' : 'btn-ghost'}
          aria-expanded={showPicker}
          aria-controls="list-add-panel"
          onClick={() => setAdding((v) => !v)}
        >
          Add
        </button>
      )}
      {!empty && (
        <button
          className={arranging ? 'btn-primary' : 'btn-ghost'}
          aria-pressed={arranging}
          onClick={() => setArranging((v) => !v)}
        >
          {arranging ? 'Done' : 'Arrange'}
        </button>
      )}
      <Link to={`/lists/${listId}/edit`} className="btn-ghost">
        Edit
      </Link>
      <ActionMenu items={[{ label: 'Delete', onSelect: del, danger: true }]} />
    </>
  )

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      <ListHero
        title={list.title}
        description={list.description}
        kind={kind}
        ranked={ranked}
        // The fan crops to portrait covers, so logo/clip/match lists skip it.
        images={
          ENTRY_SHAPE[kind] === 'portrait' ? items.slice(0, 5).map((i) => i.imagePath) : []
        }
        backdrop={items.find((i) => i.imagePath)?.imagePath ?? null}
        stats={stats}
        actions={actions}
      />

      {showPicker && (
        <section id="list-add-panel" aria-label="Add to list" className="card mb-6 p-4">
          <UniversalPicker
            kind={kind}
            autoFocus={!empty}
            excludeIds={items.map((i) => i.entityId)}
            onPick={addEntity}
          />
        </section>
      )}

      {empty ? (
        <EmptyState title={`No entries yet. Search above to add a ${KIND_NOUN[kind]}.`} />
      ) : arranging ? (
        <>
          <p className="mb-3 text-xs text-gray-400">
            Drag the handle (or focus it, press Space, use the arrow keys, press Space)
            {ranked ? ', or type a new position' : ''}. Notes save when you leave the box.
          </p>
          <ListArrange
            kind={kind}
            items={items}
            ranked={ranked}
            sensors={sensors}
            onDragEnd={onDragEnd}
            onMoveTo={(itemId, index) => void moveTo(itemId, index)}
            onRemove={removeItem}
            onSaveNote={saveNote}
          />
        </>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {mixed && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Media type">
                {[null, ...types].map((t) => (
                  <button
                    key={t ?? 'all'}
                    className={`pill ${activeType === t ? 'pill-active' : ''}`}
                    aria-pressed={activeType === t}
                    onClick={() => setTypeFilter(t)}
                  >
                    {t ? configFor(t).singular : 'All'}
                  </button>
                ))}
              </div>
            )}
            <div
              className="ml-auto flex overflow-hidden rounded border border-base-600"
              role="group"
              aria-label="View"
            >
              {LIST_VIEWS.map((v) => (
                <button
                  key={v.value}
                  className={`px-3 py-1.5 text-xs ${
                    view === v.value ? 'bg-accent/15 text-accent' : 'text-gray-400 hover:text-white'
                  }`}
                  aria-pressed={view === v.value}
                  onClick={() => chooseView(v.value)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {view === 'grid' ? (
            <ListGridView kind={kind} entries={entries} ranked={ranked} mixed={mixed} listId={listId} />
          ) : view === 'compact' ? (
            <ListCompactView kind={kind} entries={entries} ranked={ranked} mixed={mixed} listId={listId} />
          ) : (
            <ListDetailedView
              kind={kind}
              entries={entries}
              ranked={ranked}
              mixed={mixed}
              listId={listId}
              podium={ranked && !activeType}
            />
          )}
        </>
      )}
    </div>
  )
}
