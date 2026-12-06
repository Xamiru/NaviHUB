import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { AchievementHealthAction, AchievementProvider, MediaDetail } from '@shared/types'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { confirmDialog } from '../lib/confirm'
import { toast, toastError } from '../lib/toast'
import { usePersistedState } from '../lib/navState'
import { localInputDate } from '../lib/hobbyForms'
import {
  schemaSourceInfo,
  selectTrophies,
  summarizeTrophies,
  type TrophySummary,
  type TrophyFilter,
  type TrophySort
} from '../lib/achievementDisplay'
import AchievementSetupDialog, { reportSetup } from './AchievementSetupDialog'
import GoldbergWizardDialog, { GBE_RELEASES } from './GoldbergWizardDialog'
import AchievementHealthPanel, { HealthDot, TrackingStatusLine } from './AchievementHealthPanel'
import {
  DlcSuggestionCard,
  GroupHeading,
  DISMISS_ALL,
  dismissAll,
  readDismissed,
  suggestionSignature
} from './AchievementGroups'
import AchievementNameDialog from './AchievementNameDialog'
import { Field } from './Field'
import EmptyState from './EmptyState'
import ActionMenu from './ActionMenu'
import { TrophyProgress, TrophyRow, formatAchievementDate, providerLabel } from './TrophyDisplay'

// `always`: shown even at zero. The rest appear only when the set has any, so
// a plain Steam set is not crowded with empty filters. `empty` titles the
// empty state.
const FILTERS: { key: TrophyFilter; label: string; empty: string; always?: boolean }[] = [
  { key: 'all', label: 'All', empty: 'No achievements', always: true },
  { key: 'earned', label: 'Earned', empty: 'No earned achievements', always: true },
  { key: 'locked', label: 'Locked', empty: 'No locked achievements', always: true },
  { key: 'in-progress', label: 'In progress', empty: 'No achievements in progress' },
  { key: 'ultra-rare', label: 'Ultra rare', empty: 'No ultra rare achievements' },
  { key: 'hidden', label: 'Hidden', empty: 'No hidden achievements' },
  { key: 'manual', label: 'Marked by hand', empty: 'No achievements marked by hand' }
]

function countFor(counts: TrophySummary, key: TrophyFilter): number {
  if (key === 'earned') return counts.earned
  if (key === 'locked') return counts.locked
  if (key === 'ultra-rare') return counts.ultraRare
  if (key === 'in-progress') return counts.inProgress
  if (key === 'hidden') return counts.hidden
  if (key === 'manual') return counts.manual
  return counts.total
}

// Local noon of the picked day, so no timezone pushes it onto a neighbour.
function dateInputToMs(value: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!m) return null
  const ms = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12).getTime()
  return Number.isFinite(ms) ? ms : null
}

export default function AchievementsSection({ m }: { m: MediaDetail }) {
  const qc = useQueryClient()
  const navigate = useNavigate()
  const [setupProvider, setSetupProvider] = useState<AchievementProvider | null>(null)
  // null: follow the verdict (open when something blocks saving).
  const [checkOpen, setCheckOpen] = useState<boolean | null>(null)
  const [wizardOpen, setWizardOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [filter, setFilter] = usePersistedState<TrophyFilter>('trophyFilter', 'all')
  const [sort, setSort] = usePersistedState<TrophySort>('trophySort', 'default')
  const [search, setSearch] = usePersistedState('trophySearch', '')
  const [nameDialogOpen, setNameDialogOpen] = useState(false)
  // Picking several achievements: 'earned' marks locked ones earned with one
  // date, 'group' puts any of them in a named DLC section. 'earned' shows only
  // locked achievements as a VIEW, never by rewriting the remembered filter:
  // that is history-scoped, so Back would otherwise return to "Locked" with
  // selection already off.
  const [selectMode, setSelectMode] = useState<'earned' | 'group' | null>(null)
  const selecting = selectMode != null
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<number>>(new Set())
  const [bulkDate, setBulkDate] = useState(localInputDate)
  const [groupName, setGroupName] = useState('')
  const [dlcDismissed, setDlcDismissed] = useState(() => readDismissed(m.id))

  const query = useQuery({
    queryKey: qk.achievements.list(m.id),
    queryFn: () => api.achievements.list(m.id)
  })
  // The tracking check reads the game folder only (no network), so it runs
  // with the tab. The folder changes outside the app (a DLL added by hand),
  // so every visit reads it fresh.
  const healthQuery = useQuery({
    queryKey: qk.achievements.health(m.id),
    queryFn: () => api.achievements.health(m.id),
    enabled: query.data?.eligible === true,
    refetchOnMount: 'always'
  })
  const health = healthQuery.data

  async function refresh(): Promise<void> {
    await qc.invalidateQueries({ queryKey: qk.achievements.all })
  }

  async function act(fn: () => Promise<void>): Promise<void> {
    setBusy(true)
    try {
      await fn()
      await refresh()
    } catch (e) {
      toastError(e)
    } finally {
      setBusy(false)
    }
  }

  if (query.isError) {
    return (
      <div className="card max-w-xl border-red-500/30 p-5">
        <p className="font-medium">This trophy set could not be loaded</p>
        <p className="mt-2 text-sm text-gray-400">The stored set and unlocks are unchanged.</p>
        <button className="btn-ghost mt-4" onClick={() => void query.refetch()}>
          Try again
        </button>
      </div>
    )
  }
  if (query.isLoading || !query.data) {
    return (
      <div className="card p-5" aria-label="Loading achievements">
        <div className="h-3 w-48 motion-safe:animate-pulse rounded bg-base-600" />
        <div className="mt-4 h-16 motion-safe:animate-pulse rounded bg-base-700" />
        <div className="mt-3 h-16 motion-safe:animate-pulse rounded bg-base-700" />
      </div>
    )
  }

  const data = query.data
  if (!data.eligible) {
    return (
      <EmptyState
        title="No achievements yet"
        body="Achievements are tracked for games you play through NaviHUB. Link this title's executable on the Playtime tab first, then return here."
      />
    )
  }

  if (!data.tracking) {
    const suggested: AchievementProvider = health?.suggestion?.provider ?? 'steam'
    const other: AchievementProvider = suggested === 'steam' ? 'ra' : 'steam'
    return (
      <>
        <div className="card max-w-3xl p-5">
          <div className="flex items-start gap-3">
            <span className="mt-2">
              <HealthDot state="untracked" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold text-white">Track achievements for {m.title}</h2>
              <p className="mt-1 text-sm leading-6 text-gray-300">
                {health
                  ? health.detail
                  : healthQuery.isLoading
                    ? 'Looking at the game folder…'
                    : 'Pick the game’s Steam entry, or its RetroAchievements entry for an emulated game.'}
              </p>
              {health?.suggestion?.gameId && (
                <p className="mt-2 text-xs text-gray-400">
                  Found app id {health.suggestion.gameId}. {health.suggestion.why}.
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-primary" onClick={() => setSetupProvider(suggested)}>
                  {suggested === 'steam' ? 'Track with Steam' : 'Track with RetroAchievements'}
                </button>
                <button className="btn-ghost" onClick={() => setSetupProvider(other)}>
                  {other === 'steam' ? 'Use Steam instead' : 'Use RetroAchievements instead'}
                </button>
              </div>
              <p className="mt-4 text-xs leading-5 text-gray-400">
                Steam: for PC games. Steam supplies the list, rarity and art; the game’s Steam
                emulator saves unlocks. RetroAchievements: for emulated games, with your account’s
                points and unlock history.
              </p>
            </div>
          </div>
        </div>
        {setupProvider && (
          <AchievementSetupDialog
            mediaId={m.id}
            provider={setupProvider}
            initialId={setupProvider === 'steam' ? health?.suggestion?.gameId : null}
            onClose={() => setSetupProvider(null)}
            onDone={(result) => {
              setSetupProvider(null)
              reportSetup(result)
              setCheckOpen(true)
              void refresh()
            }}
          />
        )}
      </>
    )
  }

  const { summary, achievements, tracking } = data
  const counts = summarizeTrophies(achievements)
  const shownFilter: TrophyFilter =
    selectMode === 'earned' ? 'locked' : selectMode === 'group' ? 'all' : filter
  const selected = selectTrophies(achievements, shownFilter, sort, search)
  const filters = FILTERS.filter(
    (item) => item.always || item.key === shownFilter || countFor(counts, item.key) > 0
  )
  const source = schemaSourceInfo(tracking)
  const sourceLine = [
    source.label,
    tracking.schemaFetchedAt ? `fetched ${formatAchievementDate(tracking.schemaFetchedAt)}` : null
  ]
    .filter(Boolean)
    .join(', ')
  const showCheck = checkOpen ?? health?.state === 'cannot-record'
  // Name swapping exists for lists paired by rank (Steam's community page).
  // Elsewhere it is offered only once a name has been swapped, to undo it.
  const canFixNames =
    tracking.provider === 'steam' &&
    achievements.length > 1 &&
    (source.suggestRefetch || achievements.some((a) => a.nameStatus === 'manual'))

  function stopSelecting(): void {
    setSelectMode(null)
    setSelectedIds(new Set())
    setGroupName('')
  }

  // Every pick starts empty: ticks made to group must never be marked earned
  // by switching mode (or the other way round).
  function startSelecting(mode: 'earned' | 'group'): void {
    setSelectedIds(new Set())
    setGroupName('')
    setSelectMode(mode)
  }

  // Only ticked rows the user can see right now: search or the locked-only
  // view can hide some after they were ticked.
  function visibleSelection(): number[] {
    return selected.filter((a) => selectedIds.has(a.id)).map((a) => a.id)
  }

  async function groupSelected(): Promise<void> {
    const ids = visibleSelection()
    if (!ids.length || !groupName.trim()) return
    await act(async () => {
      await api.achievements.createGroups(m.id, [{ name: groupName.trim(), achievementIds: ids }])
      toast(`Grouped ${ids.length} achievement${ids.length === 1 ? '' : 's'} as ${groupName.trim()}.`, 'success')
      stopSelecting()
    })
  }

  async function createSuggested(named: { name: string; achievementIds: number[] }[]): Promise<void> {
    await act(async () => {
      await api.achievements.createGroups(m.id, named)
      toast(`Created ${named.length} DLC section${named.length === 1 ? '' : 's'}.`, 'success')
    })
  }

  async function ungroup(groupId: number, name: string): Promise<void> {
    const ok = await confirmDialog(`Ungroup ${name}? Its achievements return to the base game.`, {
      confirmLabel: 'Ungroup'
    })
    if (!ok) return
    await act(async () => {
      await api.achievements.deleteGroup(groupId)
      // With the last section gone, main would suggest the runs again; the
      // user has already decided about them, so the card stays away.
      if (groups.length === 1) setDlcDismissed(dismissAll(m.id))
    })
  }

  const visibleCount = selected.filter((a) => selectedIds.has(a.id)).length
  const groups = data.groups
  const showSuggestions =
    !selecting &&
    data.groupSuggestions.length > 0 &&
    dlcDismissed !== DISMISS_ALL &&
    dlcDismissed !== suggestionSignature(data.groupSuggestions)

  function rowFor(achievement: (typeof selected)[number]) {
    return (
      <TrophyRow
        key={achievement.id}
        achievement={achievement}
        busy={busy}
        selection={
          selecting
            ? {
                selected: selectedIds.has(achievement.id),
                disabled: selectMode === 'earned' && achievement.unlockedAt != null,
                onChange: (on) => toggleSelected(achievement.id, on)
              }
            : undefined
        }
        onToggle={(unlocked) =>
          act(async () => {
            if (!unlocked) {
              const ok = await confirmDialog(`Mark "${achievement.name}" as locked again?`, {
                confirmLabel: 'Mark locked'
              })
              if (!ok) return
            }
            await api.achievements.toggleManual(achievement.id, unlocked)
          })
        }
      />
    )
  }

  // With DLC sections, the filtered rows are shown per section (base game
  // first), each with its own full-set progress; a section with no row left
  // after filtering is skipped. Marking several earned shows one flat list.
  function sectioned() {
    const base = achievements.filter((a) => a.groupId == null)
    const parts = [
      {
        key: 'base',
        name: 'Base game',
        unlocked: base.filter((a) => a.unlockedAt != null).length,
        total: base.length,
        rows: selected.filter((a) => a.groupId == null),
        group: null as (typeof groups)[number] | null
      },
      ...groups.map((g) => ({
        key: `g${g.id}`,
        name: g.name,
        unlocked: g.unlocked,
        total: g.total,
        rows: selected.filter((a) => a.groupId === g.id),
        group: g
      }))
    ].filter((p) => p.rows.length > 0)
    return parts.map((p) => (
      <section key={p.key} aria-labelledby={`ach-section-${p.key}`} className="mt-6 first:mt-0">
        <GroupHeading
          id={`ach-section-${p.key}`}
          name={p.name}
          unlocked={p.unlocked}
          total={p.total}
          busy={busy}
          onRename={
            p.group ? (name) => void act(() => api.achievements.renameGroup(p.group!.id, name)) : undefined
          }
          onUngroup={p.group ? () => void ungroup(p.group!.id, p.group!.name) : undefined}
        />
        <ul className="card overflow-hidden p-0">{p.rows.map(rowFor)}</ul>
      </section>
    ))
  }

  function toggleSelected(id: number, on: boolean): void {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })
  }

  async function markSelectedEarned(): Promise<void> {
    const ids = visibleSelection()
    if (!ids.length) return
    const at = dateInputToMs(bulkDate)
    await act(async () => {
      const changed = await api.achievements.markEarnedMany(ids, at)
      toast(`Marked ${changed} achievement${changed === 1 ? '' : 's'} earned by hand.`, 'success')
      stopSelecting()
    })
  }

  async function readSaves(): Promise<void> {
    await act(async () => {
      const result = await api.achievements.importEmu(m.id)
      if (result.found === 0) {
        setCheckOpen(true)
        toast('No save files were found. The tracking check shows every place NaviHUB looked.', 'error')
        return
      }
      const removed = result.removed
        ? ` ${result.removed} withdrawn because the files now mark ${result.removed === 1 ? 'it' : 'them'} not earned.`
        : ''
      toast(
        `Read ${result.found} file${result.found === 1 ? '' : 's'} from ${result.emus.join(', ')}. ${result.imported} new unlock${result.imported === 1 ? '' : 's'} imported.${removed}`,
        'success'
      )
    })
  }

  async function changeLink(): Promise<void> {
    const ok = await confirmDialog(
      'Link this title to a different game? When the new list arrives, every unlock recorded for this title is removed, including ones marked by hand. Picking the same game keeps them.',
      { confirmLabel: 'Choose game' }
    )
    if (ok) setSetupProvider(tracking.provider)
  }

  async function onHealthAction(action: AchievementHealthAction): Promise<void> {
    switch (action) {
      case 'setup':
        setSetupProvider(tracking.provider)
        return
      case 'writeList':
        await act(async () => {
          const state = await api.achievements.goldbergInstall(m.id)
          toast(`Wrote ${state.total} achievements to ${state.settingsDir ?? 'the game folder'}.`, 'success')
        })
        return
      case 'readSaves':
        await readSaves()
        return
      case 'changeLink':
        await changeLink()
        return
      case 'markSeveral':
        startSelecting('earned')
        return
      case 'openFolder':
        await api.achievements.openGameFolder(m.id).catch(toastError)
        return
      case 'openKeys':
        navigate('/settings?tab=keys')
        return
      case 'refetch':
        await act(async () => reportSetup(await api.achievements.refresh(m.id)))
        return
      case 'playtimeTab':
        navigate({ search: '?tab=media' })
        return
      case 'emulatorReleases':
        await api.app.openExternal(GBE_RELEASES).catch(toastError)
        return
    }
  }

  async function disableTracking(): Promise<void> {
    const ok = await confirmDialog(
      'Stop tracking achievements for this title? The set and its recorded unlocks will be deleted.',
      { confirmLabel: 'Stop tracking', danger: true }
    )
    if (ok) await api.achievements.disable(m.id)
  }

  return (
    <>
      <div className="mb-6 grid gap-5 border-b border-base-700 pb-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="card max-w-3xl p-5">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">{m.title} trophy set</h2>
              <p className="mt-1 text-xs text-gray-400">
                {providerLabel(tracking.provider)} · {sourceLine}
              </p>
              <TrackingStatusLine
                health={health}
                loading={healthQuery.isLoading}
                open={showCheck}
                onToggle={() => setCheckOpen(!showCheck)}
                onRetry={() => void healthQuery.refetch()}
              />
              {source.suggestRefetch && (
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-signal-caution">
                  Re-fetch the list to replace it with Steam’s exact one: names line up with
                  their achievements and hidden descriptions are filled in. Unlocks are kept.
                </p>
              )}
            </div>
            {counts.ultraRare > 0 && <span className="chip">{counts.ultraRare} ultra rare</span>}
          </div>
          <TrophyProgress
            earned={summary.unlocked}
            total={summary.total}
            points={summary.points}
            provider={tracking.provider}
          />
        </div>
        <div className="flex flex-wrap items-end gap-2 lg:justify-end">
          <button
            className="btn-ghost"
            disabled={busy}
            onClick={() =>
              act(async () => {
                const result = await api.achievements.refresh(m.id)
                reportSetup(result)
              })
            }
          >
            Re-fetch list
          </button>
          <ActionMenu
            items={[
              {
                label: showCheck ? 'Hide tracking check' : 'Tracking check',
                onSelect: () => {
                  if (!health) void healthQuery.refetch()
                  setCheckOpen(!showCheck)
                }
              },
              ...(tracking.provider === 'steam'
                ? [
                    { label: 'Read save files now', disabled: busy, onSelect: () => void readSaves() },
                    { label: 'Achievement list…', disabled: busy, onSelect: () => setWizardOpen(true) }
                  ]
                : []),
              {
                label: 'Mark several earned',
                disabled: busy || counts.locked === 0,
                onSelect: () => {
                  startSelecting('earned')
                }
              },
              {
                label: 'Group as DLC…',
                disabled: busy || achievements.length < 2,
                onSelect: () => startSelecting('group')
              },
              { label: 'Change linked game', disabled: busy, onSelect: () => void changeLink() },
              ...(canFixNames
                ? [
                    {
                      label: 'Fix achievement names',
                      disabled: busy,
                      onSelect: () => setNameDialogOpen(true)
                    }
                  ]
                : []),
              {
                label: 'Stop tracking',
                danger: true,
                disabled: busy,
                onSelect: () => act(disableTracking)
              }
            ]}
          />
        </div>
      </div>

      {showCheck && health && (
        <AchievementHealthPanel
          health={health}
          busy={busy}
          fetching={healthQuery.isFetching}
          sourceLine={sourceLine}
          onAction={(action) => void onHealthAction(action)}
          onRecheck={() => void healthQuery.refetch()}
          onListOptions={health.emulator?.emulator === 'goldberg' || health.emulator?.canRestore ? () => setWizardOpen(true) : null}
        />
      )}

      {showSuggestions && (
        <DlcSuggestionCard
          mediaId={m.id}
          suggestions={data.groupSuggestions}
          busy={busy}
          onCreate={(named) => void createSuggested(named)}
          onDismiss={() => setDlcDismissed(suggestionSignature(data.groupSuggestions))}
        />
      )}

      {achievements.length === 0 ? (
        <EmptyState title="No achievements in this set" />
      ) : (
        <>
          {selectMode === 'group' && (
            <div className="card mb-5 flex flex-wrap items-end gap-3 p-4" role="region" aria-label="Group as DLC">
              <p className="basis-full text-sm text-gray-300">
                Tick the achievements that belong to one DLC. Ones already in another section move.{' '}
                <span className="text-gray-400">{visibleCount} selected.</span>
              </p>
              <Field label="DLC name">
                <input
                  className="input h-9 w-64"
                  placeholder="e.g. Hearts of Stone"
                  value={groupName}
                  onChange={(event) => setGroupName(event.target.value)}
                />
              </Field>
              <button
                className="btn"
                disabled={busy || visibleCount === 0 || !groupName.trim()}
                onClick={() => void groupSelected()}
              >
                Group {visibleCount || ''}
              </button>
              <button className="btn-ghost" disabled={busy} onClick={stopSelecting}>
                Cancel
              </button>
            </div>
          )}
          {selectMode === 'earned' && (
            <div className="card mb-5 flex flex-wrap items-end gap-3 p-4" role="region" aria-label="Mark several earned">
              <p className="basis-full text-sm text-gray-300">
                Tick the achievements you earned but the emulator never recorded.{' '}
                <span className="text-gray-400">{visibleCount} selected.</span>
              </p>
              <Field label="Earned on" description="One date for all of them; your best guess is fine.">
                <input
                  type="date"
                  className="input h-9 w-44"
                  value={bulkDate}
                  max={localInputDate()}
                  onChange={(event) => setBulkDate(event.target.value)}
                />
              </Field>
              <button
                className="btn"
                disabled={busy || visibleCount === 0 || dateInputToMs(bulkDate) == null}
                onClick={() => void markSelectedEarned()}
              >
                Mark {visibleCount || ''} earned
              </button>
              <button className="btn-ghost" disabled={busy} onClick={stopSelecting}>
                Cancel
              </button>
            </div>
          )}

          <div className="mb-5 flex flex-wrap items-center gap-2">
            {filters.map((item) => (
              <button
                key={item.key}
                className={`pill ${shownFilter === item.key ? 'pill-active' : ''}`}
                aria-pressed={shownFilter === item.key}
                disabled={selecting}
                onClick={() => setFilter(item.key)}
              >
                {item.label} <span className={shownFilter === item.key ? 'opacity-75' : 'text-gray-500'}>{countFor(counts, item.key)}</span>
              </button>
            ))}
            <Field label="Search achievements" hiddenLabel className="contents">
              <input
                type="search"
                className="input h-9 w-full sm:ml-auto sm:w-56"
                placeholder="Search names and descriptions"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </Field>
            <label className="flex items-center gap-2 text-xs text-gray-400">
              Sort
              <select className="input h-9 w-44" value={sort} onChange={(event) => setSort(event.target.value as TrophySort)}>
                <option value="default">Default</option>
                <option value="unlock-date">Unlock date</option>
                <option value="rarity">Rarity</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>

          {selected.length ? (
            // Picking for a DLC keeps the sections, so a row's current
            // section is visible before it is moved.
            groups.length && selectMode !== 'earned' ? (
              sectioned()
            ) : (
              <ul className="card overflow-hidden p-0">{selected.map(rowFor)}</ul>
            )
          ) : (
            <EmptyState
              title={
                search.trim()
                  ? `No achievements match "${search.trim()}"`
                  : (FILTERS.find((item) => item.key === shownFilter)?.empty ?? 'No achievements')
              }
              body={
                search.trim()
                  ? 'Search covers names and the descriptions shown on each row.'
                  : 'Choose another trophy filter to return to the full set.'
              }
              action={
                <button
                  className="btn-primary"
                  onClick={() => {
                    setSearch('')
                    if (!selecting) setFilter('all')
                  }}
                >
                  Show all achievements
                </button>
              }
            />
          )}
        </>
      )}

      {wizardOpen && (
        <GoldbergWizardDialog
          mediaId={m.id}
          onClose={() => {
            setWizardOpen(false)
            void refresh()
          }}
        />
      )}
      {setupProvider && (
        <AchievementSetupDialog
          mediaId={m.id}
          provider={setupProvider}
          onClose={() => setSetupProvider(null)}
          onDone={(result) => {
            setSetupProvider(null)
            reportSetup(result)
            void refresh()
          }}
        />
      )}
      {nameDialogOpen && (
        <AchievementNameDialog
          achievements={achievements}
          onClose={() => setNameDialogOpen(false)}
          onDone={() => {
            setNameDialogOpen(false)
            void refresh()
          }}
        />
      )}
    </>
  )
}
