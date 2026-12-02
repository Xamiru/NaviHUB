import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { GoldbergState } from '@shared/types'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { confirmDialog } from '../lib/confirm'
import { toast, toastError } from '../lib/toast'
import Dialog from './Dialog'

// One-click achievement saving. The Goldberg emulator (gbe_fork) only saves an
// achievement its steam_settings/achievements.json lists, so for a game already
// running Goldberg this writes a complete list beside its DLL, backing up the
// release's own list once (Restore puts it back). NaviHUB never touches the DLL
// itself: a game that is not on Goldberg yet gets a warning that protected
// games break when the DLL is replaced, with the manual steps behind a
// disclosure for an unprotected one.

export const GBE_RELEASES = 'https://github.com/Detanup01/gbe_fork/releases'

function listSummary(state: GoldbergState): string {
  if (state.list === 'complete') return `The achievement list is in place (${state.total} achievements).`
  if (state.list === 'incomplete') {
    return `The achievement list is missing ${state.missing} of ${state.total} achievements, so those cannot be saved when you earn them.`
  }
  return 'There is no achievement list yet, so the emulator cannot save any achievement you earn.'
}

export default function GoldbergWizardDialog({
  mediaId,
  onClose
}: {
  mediaId: number
  onClose: () => void
}) {
  const qc = useQueryClient()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<string | null>(null)
  const query = useQuery({
    queryKey: qk.achievements.goldberg(mediaId),
    queryFn: () => api.achievements.goldbergState(mediaId),
    // The folder changes outside the app (a DLL swapped by hand in Explorer),
    // so every opening reads it fresh rather than trusting the app's 5 s cache.
    refetchOnMount: 'always'
  })
  const state = query.data
  const close = (): void => {
    if (!busy) onClose()
  }

  async function run(fn: () => Promise<GoldbergState | null>, message: string): Promise<void> {
    setBusy(true)
    try {
      const next = await fn()
      if (next) {
        qc.setQueryData(qk.achievements.goldberg(mediaId), next)
        setDone(message)
        toast(message, 'success')
      }
    } catch (e) {
      toastError(e)
      // A failure can still have changed the folder (Restore reporting a lost
      // original drops its manifest), so read it again.
      void qc.invalidateQueries({ queryKey: qk.achievements.goldberg(mediaId) })
    } finally {
      setBusy(false)
    }
  }

  async function saveElsewhere(): Promise<void> {
    setBusy(true)
    try {
      const res = await api.achievements.generateGoldberg(mediaId)
      if (res) toast(`Wrote ${res.achievements} achievements to ${res.dir}`, 'success')
    } catch (e) {
      toastError(e)
    } finally {
      setBusy(false)
    }
  }

  async function restore(): Promise<void> {
    const ok = await confirmDialog(
      "Put the game's original achievement list back? Achievements it does not list will not be saved again.",
      { confirmLabel: 'Restore original' }
    )
    if (ok) await run(() => api.achievements.goldbergRestore(mediaId), 'The original list is back.')
  }

  return (
    <Dialog
      labelledBy="goldberg-setup-title"
      describedBy="goldberg-setup-help"
      onClose={close}
      overlayClassName="fixed inset-0 z-50 bg-black/70 p-4 overflow-y-auto"
      panelClassName="card w-full max-w-2xl p-6"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 id="goldberg-setup-title" className="text-lg font-medium">
            Achievement list
          </h2>
          <p id="goldberg-setup-help" className="mt-1 text-sm text-gray-400">
            The game’s Steam emulator (gbe_fork) saves an achievement only if this list names it.
            NaviHUB writes the list and keeps a backup of the release’s own.
          </p>
        </div>
        <button className="btn-ghost" onClick={close} disabled={busy} aria-label="Close" title="Close">
          ✕
        </button>
      </div>

      {query.isError ? (
        <div role="alert" className="text-sm text-gray-400">
          Could not look at the game folder.
          <button className="btn ml-3" onClick={() => void query.refetch()}>
            Try again
          </button>
        </div>
      ) : !state ? (
        <div className="space-y-3" aria-label="Checking the game folder">
          <div className="h-3 w-64 motion-safe:animate-pulse rounded bg-base-600" />
          <div className="h-10 motion-safe:animate-pulse rounded bg-base-700" />
        </div>
      ) : (
        <div className="space-y-4 text-sm">
          {state.gameDir && (
            <p className="text-xs text-gray-400">
              Game folder: <span className="break-all font-mono text-gray-300">{state.gameDir}</span>
            </p>
          )}

          {state.emulator === 'none' && (
            <p className="text-gray-300">
              There is no Steam emulator next to this game’s executable, so there is no list to
              write. The tracking check on the Achievements tab explains what to do.
            </p>
          )}

          {state.emulator === 'other' && (
            <>
              <p className="text-gray-300">
                This game’s {state.dllName} is not an emulator NaviHUB recognises, so there is no
                achievement list for NaviHUB to write.
              </p>
              <p className="text-signal-caution">
                Keep the game's own {state.dllName}. A game protected by Denuvo or another DRM
                beyond Steam's own stops launching when that file is replaced.
              </p>
              <p className="text-gray-400">
                Mark achievements by hand on the Achievements tab instead. If the release ships
                its own Steam emulator, Read save files now there can read its unlocks.
              </p>
              <details className="rounded border border-base-700 px-3 py-2">
                <summary className="cursor-pointer text-gray-300">
                  Only for a game with no protection: swap in gbe_fork by hand
                </summary>
                <ol className="mt-2 list-decimal space-y-2 pl-5 text-gray-400">
                  <li>
                    Download the gbe_fork release and unpack it.
                    <button
                      className="btn-ghost ml-2 text-xs"
                      onClick={() => void api.app.openExternal(GBE_RELEASES)}
                    >
                      Open releases page
                    </button>
                  </li>
                  <li>
                    In the game folder, rename {state.dllName} to {state.dllName}.bak so you can
                    undo this.
                  </li>
                  <li>
                    Copy in the release's {state.dllName} from{' '}
                    <code className="text-gray-300">
                      release/regular/{state.dllName === 'steam_api64.dll' ? 'x64' : 'x86'}
                    </code>
                    .
                  </li>
                  <li>
                    If the game no longer starts, delete the copied file and rename the .bak back.
                  </li>
                  <li>Open this dialog again to write the achievement list.</li>
                </ol>
              </details>
            </>
          )}

          {state.emulator === 'goldberg' && (
            <>
              <p className={state.list === 'complete' ? 'text-gray-300' : 'text-signal-caution'}>
                {listSummary(state)}
              </p>
              <button
                className="btn-primary"
                disabled={busy}
                onClick={() =>
                  void run(
                    () => api.achievements.goldbergInstall(mediaId),
                    `Wrote ${state.total} achievements to the game folder.`
                  )
                }
              >
                {busy
                  ? 'Writing…'
                  : state.list === 'complete'
                    ? 'Rewrite the list'
                    : 'Write the achievement list'}
              </button>
              {state.list === 'complete' && (
                <p className="text-xs text-gray-400">
                  Rewrite after fixing a name, so the game's own notifications use it too.
                </p>
              )}
            </>
          )}

          {done && (
            <p role="status" className="text-signal-affirmative">
              {done}
            </p>
          )}

          <div className="flex flex-wrap gap-2 border-t border-base-700 pt-4">
            {state.canRestore && (
              <button className="btn-ghost text-xs" disabled={busy} onClick={() => void restore()}>
                Restore the original list
              </button>
            )}
            <button className="btn-ghost ml-auto" onClick={close} disabled={busy}>
              {done ? 'Done' : 'Not now'}
            </button>
          </div>
          <details className="text-xs text-gray-400">
            <summary className="cursor-pointer">Advanced</summary>
            <p className="mt-2">
              Writes the list and icons into a folder you pick instead of the game folder, to copy
              in yourself.
            </p>
            <button className="btn-ghost mt-2 text-xs" disabled={busy} onClick={() => void saveElsewhere()}>
              Save the list to a folder…
            </button>
          </details>
        </div>
      )}
    </Dialog>
  )
}
