import { useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { useDialog } from '../lib/hooks'
import { toast, toastError } from '../lib/toast'
import { Field } from './Field'
import type { AchievementProvider, AchievementSetupResult } from '@shared/types'

// Picking which provider's achievement set a title should track, and which of
// that provider's games it is. Steam is for PC titles (the set comes from the
// Web API, unlocks are read out of the crack's emulator); RetroAchievements is
// for anything played through an emulator.

export default function AchievementSetupDialog({
  mediaId,
  provider,
  initialId,
  onClose,
  onDone
}: {
  mediaId: number
  provider: AchievementProvider
  // A game id the tracking check found (steam_appid.txt), filled in for the
  // user to confirm.
  initialId?: string | null
  onClose: () => void
  onDone: (result: AchievementSetupResult) => void
}) {
  const [busy, setBusy] = useState(false)
  const [manualId, setManualId] = useState(initialId ?? '')
  // The tracking check may answer after the dialog opened; fill the id in then,
  // unless the user already typed one.
  useEffect(() => {
    if (initialId) setManualId((prev) => prev || initialId)
  }, [initialId])
  const inFlight = useRef(false)
  const close = (): void => {
    if (!inFlight.current) onClose()
  }
  const panelRef = useDialog(close)

  async function run(fn: () => Promise<AchievementSetupResult>): Promise<void> {
    if (inFlight.current) return
    inFlight.current = true
    setBusy(true)
    try {
      onDone(await fn())
    } catch (e) {
      toastError(e)
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-6 overflow-y-auto"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-setup-title"
        tabIndex={-1}
        className="card w-full max-w-2xl p-6 mt-10"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="achievement-setup-title" className="text-lg font-medium">
              {provider === 'steam' ? 'Steam achievements' : 'RetroAchievements'}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {provider === 'steam'
                ? 'Pick the Steam game this title is.'
                : 'Pick the RetroAchievements game this title is. Your unlock history syncs with it.'}
            </p>
          </div>
          <button
            className="btn-ghost"
            onClick={close}
            disabled={busy}
            aria-label="Close"
            title={busy ? 'Wait for setup to finish' : 'Close'}
          >
            ✕
          </button>
        </div>

        {provider === 'steam' ? (
          <SteamPicker mediaId={mediaId} busy={busy} onPick={(appid) => run(() => api.achievements.setupSteam(mediaId, appid))} />
        ) : (
          <RaPicker busy={busy} onPick={(gameId) => run(() => api.achievements.setupRa(mediaId, gameId))} />
        )}

        {/* The escape hatch for anything the pickers can't find. */}
        <div className="mt-6 border-t border-base-700/60 pt-4">
          <label className="label" htmlFor="manual-provider-id">
            {provider === 'steam' ? 'Or enter a Steam app id' : 'Or enter a RetroAchievements game id'}
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="manual-provider-id"
              className="input flex-1"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              placeholder={provider === 'steam' ? '1091500' : '4321'}
              inputMode="numeric"
            />
            <button
              className="btn"
              disabled={busy || !manualId.trim()}
              onClick={() =>
                run(() =>
                  provider === 'steam'
                    ? api.achievements.setupSteam(mediaId, manualId.trim())
                    : api.achievements.setupRa(mediaId, manualId.trim())
                )
              }
            >
              Use this id
            </button>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {provider === 'steam'
              ? initialId
                ? 'Filled in from the game folder’s steam_appid.txt. Use it if it matches the game.'
                : 'The number in the game’s Steam store URL.'
              : 'The number in the game’s retroachievements.org URL.'}
          </p>
        </div>

        {busy && (
          <p className="mt-4 text-sm text-gray-400" role="status" aria-live="polite">
            Fetching the achievement list…
          </p>
        )}
      </div>
    </div>
  )
}

function SteamPicker({
  mediaId,
  busy,
  onPick
}: {
  mediaId: number
  busy: boolean
  onPick: (appid: string) => void
}) {
  // Opening the dialog reads only the locally linked app id. Steam is asked
  // only after the user presses Search Steam.
  const [searching, setSearching] = useState(false)
  const local = useQuery({
    queryKey: qk.achievements.resolveSteamLocal(mediaId),
    queryFn: () => api.achievements.resolveSteam(mediaId, true)
  })
  const search = useQuery({
    queryKey: qk.achievements.resolveSteam(mediaId),
    queryFn: () => api.achievements.resolveSteam(mediaId),
    enabled: searching,
    refetchOnWindowFocus: false
  })
  const data = searching && search.data ? search.data : local.data

  const searchButton = (
    <button
      className="btn"
      onClick={() => (searching ? void search.refetch() : setSearching(true))}
      disabled={busy || search.isFetching}
    >
      {search.isFetching ? 'Searching Steam…' : 'Search Steam'}
    </button>
  )

  if (local.isLoading) return <p className="text-sm text-gray-500">Checking this game’s links…</p>
  if (searching && search.isError && !local.data?.length) {
    return (
      <div className="space-y-2">
        <p className="text-sm text-gray-500">Steam search failed — retry, or enter an app id below.</p>
        <button className="btn" onClick={() => void search.refetch()} disabled={search.isFetching}>
          Search Steam
        </button>
      </div>
    )
  }
  if (!data?.length) {
    return (
      <div className="space-y-2">
        <p className="text-sm text-gray-500">
          {searching && search.data
            ? 'Steam has no match for this title — enter an app id below.'
            : 'Not linked to a Steam app yet. Search Steam for this title, or enter an app id below.'}
        </p>
        {searchButton}
      </div>
    )
  }

  return (
    <>
      <ul className="space-y-1 max-h-80 overflow-y-auto">
        {data.map((c) => (
          <li key={c.appid}>
            <button
              className="w-full text-left flex items-center gap-3 rounded px-2 py-2 hover:bg-base-700/60 disabled:opacity-50"
              disabled={busy}
              onClick={() => onPick(c.appid)}
            >
              {c.coverUrl ? (
                <img src={c.coverUrl} alt="" className="h-10 w-20 rounded object-cover shrink-0" />
              ) : (
                <span className="h-10 w-20 rounded bg-base-700 shrink-0" />
              )}
              <span className="min-w-0">
                <span className="block truncate">{c.name}</span>
                <span className="block text-xs text-gray-500">
                  App {c.appid}
                  {c.exact ? ' · already linked to this title' : ''}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!(searching && search.data) && <div className="mt-3">{searchButton}</div>}
    </>
  )
}

function RaPicker({ busy, onPick }: { busy: boolean; onPick: (gameId: string) => void }) {
  const [consoleId, setConsoleId] = useState('')
  const [query, setQuery] = useState('')
  // Nothing is requested until a button is pressed: Load systems fetches the
  // console list, Search runs the title search for the terms as they were
  // when it was pressed.
  const [loadSystems, setLoadSystems] = useState(false)
  const [submitted, setSubmitted] = useState<{ query: string; consoleId: string } | null>(null)

  const {
    data: consoles,
    isError: consolesFailed,
    isFetching: loadingConsoles,
    refetch: refetchConsoles
  } = useQuery({
    queryKey: qk.achievements.raConsoles,
    queryFn: () => api.achievements.raConsoles(),
    enabled: loadSystems,
    // The console list never changes within a session.
    staleTime: Infinity,
    refetchOnWindowFocus: false
  })

  const {
    data: results,
    isFetching,
    refetch: refetchResults
  } = useQuery({
    queryKey: qk.achievements.raSearch(submitted?.query ?? '', submitted?.consoleId ?? ''),
    queryFn: () => api.achievements.raSearch(submitted!.query, submitted!.consoleId),
    enabled: !!submitted,
    refetchOnWindowFocus: false
  })

  const canSearch = !!consoleId && query.trim().length > 1
  function search(): void {
    if (!canSearch) return
    const next = { query: query.trim(), consoleId }
    if (submitted && submitted.query === next.query && submitted.consoleId === next.consoleId) {
      void refetchResults()
    } else {
      setSubmitted(next)
    }
  }

  if (!consoles) {
    return (
      <div className="space-y-2">
        {consolesFailed && !loadingConsoles && (
          <p className="text-sm text-gray-500">
            Could not reach RetroAchievements. Check your username and API key in Settings, or
            enter a game id below.
          </p>
        )}
        <button
          className="btn"
          disabled={loadingConsoles}
          onClick={() => (loadSystems ? void refetchConsoles() : setLoadSystems(true))}
        >
          {loadingConsoles ? 'Loading systems…' : 'Load systems'}
        </button>
      </div>
    )
  }

  return (
    <>
      <form
        className="grid gap-3 sm:grid-cols-[14rem_minmax(0,1fr)_auto] sm:items-end"
        onSubmit={(e) => {
          e.preventDefault()
          search()
        }}
      >
        <Field label="System">
          <select
            className="input mt-1 w-full"
            value={consoleId}
            onChange={(e) => setConsoleId(e.target.value)}
          >
            <option value="">Pick a system…</option>
            {consoles.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Game title">
          <input
            className="input mt-1 w-full"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search that system’s games…"
            disabled={!consoleId}
          />
        </Field>
        <button type="submit" className="btn" disabled={!canSearch || isFetching}>
          Search
        </button>
      </form>

      {/* RA has no free-text search endpoint, so this pulls the system's whole
          game list once and filters it here — worth saying, because the first
          search on a big system takes a moment. */}
      {isFetching && <p className="mt-3 text-sm text-gray-500">Searching…</p>}
      {results && results.length === 0 && !isFetching && (
        <p className="mt-3 text-sm text-gray-500">Nothing matched on that system.</p>
      )}
      {results && results.length > 0 && (
        <ul className="mt-3 space-y-1 max-h-72 overflow-y-auto">
          {results.map((g) => (
            <li key={g.gameId}>
              <button
                className="w-full text-left flex items-center gap-3 rounded px-2 py-2 hover:bg-base-700/60 disabled:opacity-50"
                disabled={busy}
                onClick={() => onPick(g.gameId)}
              >
                {g.iconUrl ? (
                  <img src={g.iconUrl} alt="" className="h-10 w-10 rounded object-cover shrink-0" />
                ) : (
                  <span className="h-10 w-10 rounded bg-base-700 shrink-0" />
                )}
                <span className="min-w-0">
                  <span className="block truncate">{g.title}</span>
                  <span className="block text-xs text-gray-500">{g.consoleName ?? `Game ${g.gameId}`}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

// Shared by the section below: one place that says what a setup run found.
export function reportSetup(result: AchievementSetupResult): void {
  const from =
    result.schemaSource === 'local'
      ? ' from the game’s own files'
      : result.schemaSource === 'public-api' || result.schemaSource === 'webapi'
        ? ' from Steam'
        : result.schemaSource === 'community'
          ? ' from Steam’s community page (names matched by rank)'
          : ''
  const found =
    result.importedFromFiles > 0
      ? ` · ${result.importedFromFiles} already earned`
      : result.schemaSource && result.filesFound === 0
        ? ' · no emulator save files found yet'
        : ''
  toast(`${result.total} achievements tracked${from}${found}`, 'success')
  if (result.unmatched) {
    toast(
      `${result.unmatched} achievement${result.unmatched === 1 ? '' : 's'} could not be matched to an id and ${result.unmatched === 1 ? 'was' : 'were'} skipped.`,
      'error'
    )
  }
}
