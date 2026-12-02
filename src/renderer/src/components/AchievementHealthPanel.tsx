import { useState } from 'react'
import type {
  AchievementHealth,
  AchievementHealthAction,
  AchievementHealthState,
  AchievementSaveFile
} from '@shared/types'
import { api } from '../lib/api'
import { toast, toastError } from '../lib/toast'

// The tracking check (achievements:health), shown on the Achievements tab: a
// one-line status in the header, and a panel with the verdict, the step that
// fixes it, and everything NaviHUB looked at. The copy comes from main
// (achievementHealthCore) so the panel and Copy report always agree.

// Session and file times are worth the clock time, unlike unlock dates.
function formatWhen(utc: string): string {
  const d = new Date(utc.includes('T') ? utc : utc.replace(' ', 'T') + 'Z')
  if (Number.isNaN(d.getTime())) return utc
  return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export const ACTION_LABELS: Record<AchievementHealthAction, string> = {
  setup: 'Set up tracking',
  writeList: 'Write the achievement list',
  readSaves: 'Read save files now',
  changeLink: 'Change linked game',
  markSeveral: 'Mark several earned',
  openFolder: 'Open game folder',
  openKeys: 'Open Settings > Keys',
  refetch: 'Re-fetch list',
  playtimeTab: 'Go to the Playtime tab',
  emulatorReleases: 'Open gbe_fork releases'
}

const DOT: Record<AchievementHealthState, string> = {
  confirmed: 'bg-signal-affirmative',
  unproven: 'bg-signal-link',
  'cannot-record': 'bg-signal-anomaly',
  untracked: 'bg-gray-500'
}

const STATE_WORD: Record<AchievementHealthState, string> = {
  confirmed: 'Working',
  unproven: 'Ready',
  'cannot-record': 'Problem',
  untracked: 'Not tracked'
}

export function HealthDot({ state }: { state: AchievementHealthState }) {
  return <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${DOT[state]}`} />
}

// The header line. A button: it opens and closes the panel below.
export function TrackingStatusLine({
  health,
  loading,
  open,
  onToggle,
  onRetry
}: {
  health: AchievementHealth | undefined
  loading: boolean
  open: boolean
  onToggle: () => void
  onRetry: () => void
}) {
  if (!health) {
    return loading ? (
      <p className="mt-2 text-xs text-gray-400" role="status">
        Checking achievement saving…
      </p>
    ) : (
      <p className="mt-2 text-xs text-gray-400" role="status">
        The tracking check could not run.
        <button type="button" className="ml-2 text-accent hover:underline" onClick={onRetry}>
          Try again
        </button>
      </p>
    )
  }
  return (
    <button
      type="button"
      className="mt-2 flex max-w-full items-center gap-2 rounded text-left text-sm text-gray-300 hover:text-white"
      aria-expanded={open}
      aria-controls={open ? 'achievement-tracking-check' : undefined}
      onClick={onToggle}
    >
      <HealthDot state={health.state} />
      <span className="truncate">
        <span className="sr-only">{STATE_WORD[health.state]}: </span>
        {health.headline}
      </span>
      <span className="shrink-0 text-xs text-gray-400">{open ? 'Hide check ▾' : 'Tracking check ›'}</span>
    </button>
  )
}

function fileLine(s: AchievementSaveFile): string {
  if (s.status === 'ok') {
    return `${s.earned} earned${s.modifiedAt ? `, written ${formatWhen(s.modifiedAt)}` : ''}`
  }
  if (s.status === 'empty') return 'no achievements in it'
  if (s.status === 'unparsable') return 'not in a format NaviHUB reads'
  if (s.status === 'unreadable') return `cannot open (${s.error ?? 'error'})`
  return 'not there'
}

export default function AchievementHealthPanel({
  health,
  busy,
  fetching,
  sourceLine,
  onAction,
  onRecheck,
  onListOptions
}: {
  health: AchievementHealth
  busy: boolean
  fetching: boolean
  // Provider, where the list came from, and when.
  sourceLine: string | null
  onAction: (action: AchievementHealthAction) => void
  onRecheck: () => void
  onListOptions: (() => void) | null
}) {
  const [copied, setCopied] = useState(false)
  const found = health.saveFiles.filter((s) => s.status !== 'missing')
  const missing = health.saveFiles.filter((s) => s.status === 'missing')
  const secondary = health.actions.filter((a) => a !== health.primary)
  const em = health.emulator

  async function copyReport(): Promise<void> {
    try {
      await navigator.clipboard.writeText(health.report)
      setCopied(true)
      toast('Tracking report copied.', 'success')
    } catch (e) {
      toastError(e)
    }
  }

  return (
    <section
      id="achievement-tracking-check"
      aria-labelledby="achievement-tracking-check-title"
      className="card mb-6 max-w-3xl p-5"
    >
      <div className="flex items-start gap-3">
        <span className="mt-2">
          <HealthDot state={health.state} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 id="achievement-tracking-check-title" className="font-medium text-white">
            {health.headline}
          </h3>
          <p className="mt-1 text-sm leading-6 text-gray-300">{health.detail}</p>
          {health.steps.length > 0 && (
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-gray-300">
              {health.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {health.primary && (
              <button className="btn-primary" disabled={busy} onClick={() => onAction(health.primary!)}>
                {ACTION_LABELS[health.primary]}
              </button>
            )}
            {secondary.map((action) => (
              <button key={action} className="btn-ghost" disabled={busy} onClick={() => onAction(action)}>
                {ACTION_LABELS[action]}
              </button>
            ))}
            <button className="btn-ghost" disabled={busy || fetching} onClick={onRecheck}>
              {fetching ? 'Checking…' : 'Check again'}
            </button>
            <button className="btn-ghost" onClick={() => void copyReport()}>
              {copied ? 'Report copied' : 'Copy report'}
            </button>
            <button
              className="btn-ghost"
              onClick={() => void api.achievements.testPopup().catch(toastError)}
            >
              Test popup and sound
            </button>
          </div>

          <details className="mt-5 rounded border border-base-700 px-3 py-2 text-sm">
            <summary className="cursor-pointer text-gray-300">What NaviHUB checked</summary>
            <dl className="mt-3 grid gap-x-4 gap-y-2 text-xs sm:grid-cols-[10rem_minmax(0,1fr)]">
              {health.provider && (
                <>
                  <dt className="text-gray-400">Linked game</dt>
                  <dd className="text-gray-300">
                    {health.provider === 'steam' ? 'Steam app' : 'RetroAchievements game'}{' '}
                    <span className="font-mono">{health.providerGameId}</span>
                    {sourceLine ? ` · ${sourceLine}` : ''}
                    <button
                      className="ml-2 text-accent hover:underline"
                      disabled={busy}
                      onClick={() => onAction('changeLink')}
                    >
                      Change
                    </button>
                  </dd>
                </>
              )}
              <dt className="text-gray-400">Executable folder</dt>
              <dd className="break-all font-mono text-gray-300">{health.exeDir ?? 'none linked'}</dd>
              {em && (
                <>
                  <dt className="text-gray-400">Steam emulator</dt>
                  <dd className="text-gray-300">
                    {em.dllName
                      ? `${em.dllName} (${em.emulator === 'goldberg' ? 'gbe_fork / Goldberg' : 'not an emulator NaviHUB recognises'})`
                      : 'none found'}
                    {em.emulator === 'goldberg' &&
                      ` · list ${em.list === 'complete' ? 'complete' : em.list === 'incomplete' ? `missing ${em.missing} of ${em.total}` : 'missing'}`}
                    {onListOptions && (
                      <button className="ml-2 text-accent hover:underline" disabled={busy} onClick={onListOptions}>
                        List options
                      </button>
                    )}
                  </dd>
                </>
              )}
              <dt className="text-gray-400">Found in the folder</dt>
              <dd className="text-gray-300">
                {health.cracks.length ? (
                  <ul className="space-y-1">
                    {health.cracks.map((c) => (
                      <li key={c.id}>
                        <span className="text-white">{c.label}</span>: {c.note}
                      </li>
                    ))}
                  </ul>
                ) : (
                  'nothing NaviHUB recognises'
                )}
              </dd>
              {health.provider === 'steam' && (
                <>
                  <dt className="text-gray-400">Save files</dt>
                  <dd className="text-gray-300">
                    {found.length ? (
                      <ul className="space-y-1">
                        {found.map((s) => (
                          <li key={s.path}>
                            <span className="text-white">{s.emu}</span>: {fileLine(s)}
                            <span className="block break-all font-mono text-gray-400">{s.path}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      'none yet'
                    )}
                    {missing.length > 0 && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-gray-400">
                          {missing.length} other place{missing.length === 1 ? '' : 's'} checked, nothing there
                        </summary>
                        <ul className="mt-1 space-y-0.5 break-all font-mono text-gray-400">
                          {missing.map((s) => (
                            <li key={s.path}>{s.path}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </dd>
                </>
              )}
              <dt className="text-gray-400">Last session</dt>
              <dd className="text-gray-300">
                {health.lastSession
                  ? `${formatWhen(health.lastSession.startedAt)} to ${formatWhen(health.lastSession.endedAt)}`
                  : 'none recorded'}
              </dd>
              <dt className="text-gray-400">Last unlock</dt>
              <dd className="text-gray-300">
                {health.lastUnlockAt ? formatWhen(health.lastUnlockAt) : 'none'}
              </dd>
            </dl>
          </details>
        </div>
      </div>
    </section>
  )
}
