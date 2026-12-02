// The IO half of the tracking check (achievements:health). Gathers facts —
// the game folder listing, the emulator DLL and its list, every candidate
// save file with WHY it did or did not read — and hands them to the pure
// achievementHealthCore. Read-only: nothing here writes anywhere, and it
// never touches the network, so it can run when the tab opens.
//
// The watcher's reads (emuScan.nodeFileIO) swallow every error on purpose;
// this probe must not, because "cannot open (EACCES)" and "missing" call for
// different fixes. Every filesystem call is async except goldbergState,
// whose one heavy read (the DLL bytes) is primed asynchronously first.

import { readdir, readFile, stat } from 'fs/promises'
import { shell } from 'electron'
import { joinUnder } from './achievementsCore'
import { probeSaveFile } from './achievementSaveProbe'
import {
  detectCracks,
  parseAppidText,
  toHealth,
  type FolderEntry,
  type HealthFacts
} from './achievementHealthCore'
import {
  allUnlockCandidates,
  exeDirOf,
  gameDirCandidates,
  LOADER_DLLS,
  nodeFileIO,
  windowsEnv
} from './emuScan'
import { goldbergState, primeGoldbergCheck } from './goldbergInstall'
import * as achievementRepo from './repos/achievementRepo'
import { getWatchStatus } from './achievementWatcher'
import type { AchievementHealth, AchievementSaveFile } from '@shared/types'

// A game folder can hold thousands of files (an unpacked release). Markers are
// matched against every name; only the first ones are stat'd and listed.
const MAX_LISTED_PER_DIR = 60

async function listDir(
  dir: string
): Promise<{ ok: boolean; names: FolderEntry[]; listed: FolderEntry[] }> {
  try {
    const entries = (await readdir(dir, { withFileTypes: true })).sort((a, b) =>
      a.name.localeCompare(b.name)
    )
    const names = entries.map((e) => ({ dir, name: e.name, isDir: e.isDirectory(), sizeBytes: null }))
    const listed = await Promise.all(
      names.slice(0, MAX_LISTED_PER_DIR).map(async (e) => {
        if (e.isDir) return e
        try {
          return { ...e, sizeBytes: (await stat(joinUnder(dir, e.name))).size }
        } catch {
          return e
        }
      })
    )
    return { ok: true, names, listed }
  } catch {
    return { ok: false, names: [], listed: [] }
  }
}

// Reads every Steam DLL's bytes off the main thread first, so the synchronous
// Goldberg check goldbergState runs next is a cache hit (a gbe_fork DLL can be
// 20+ MB). findEmuDll looks a DLL up by its lower-case name, so the cache is
// keyed the same way (Windows paths are case-insensitive).
async function primeDlls(entries: readonly FolderEntry[]): Promise<void> {
  const dllNames = new Set<string>(['steam_api64.dll', 'steam_api.dll', ...LOADER_DLLS])
  await Promise.all(
    entries
      .filter((e) => !e.isDir && dllNames.has(e.name.toLowerCase()))
      .map((e) => primeGoldbergCheck(joinUnder(e.dir, e.name.toLowerCase())))
  )
}

async function appidHint(dirs: readonly string[]): Promise<HealthFacts['appidHint']> {
  for (const dir of dirs) {
    for (const rel of [['steam_appid.txt'], ['steam_settings', 'steam_appid.txt']]) {
      const file = joinUnder(dir, ...rel)
      try {
        const appid = parseAppidText(await readFile(file, 'utf8'))
        if (appid) return { appid, file }
      } catch {
        // not there
      }
    }
  }
  return null
}

// Real filesystem throughout: the decisions are tested in
// achievementHealthCore, the probe in achievementSaveProbe.
export async function checkHealth(mediaId: number): Promise<AchievementHealth> {
  const row = achievementRepo.healthRow(mediaId)
  if (!row) throw new Error('This title no longer exists.')
  const tracking = achievementRepo.getTracking(mediaId)
  const summary = achievementRepo.summaryFor(mediaId)
  const exeDir = exeDirOf(row.exePath)
  const dirs = gameDirCandidates(exeDir)

  const listings = await Promise.all(dirs.map(listDir))
  // A moved game or a disconnected drive: everything below would read an
  // empty folder as "no emulator", and the synchronous reads in goldbergState
  // would touch a volume that may be stalled.
  const folderReadable = !!exeDir && listings[0]?.ok === true
  const all = listings.flatMap((l) => l.names)
  const cracks = detectCracks(all, joinUnder)
  const folderFiles = listings.flatMap((l) => l.listed)

  const steamSide = !tracking || tracking.provider === 'steam'
  let emulator: HealthFacts['emulator'] = null
  if (steamSide && folderReadable) {
    await primeDlls(all)
    try {
      emulator = goldbergState(mediaId)
    } catch {
      emulator = null
    }
  }

  let saveFiles: AchievementSaveFile[] = []
  if (tracking?.provider === 'steam') {
    const candidates = allUnlockCandidates(
      tracking.providerGameId,
      folderReadable ? exeDir : null,
      nodeFileIO,
      windowsEnv()
    )
    saveFiles = await Promise.all(candidates.map((c) => probeSaveFile(c.emu, c.path, c.format)))
  }

  let raCredentials = false
  if (tracking?.provider === 'ra') {
    const { hasRaCredentials } = await import('./retroAchievements')
    raCredentials = hasRaCredentials()
  }
  const watch = getWatchStatus()

  const facts: HealthFacts = {
    title: row.title,
    tracking: tracking
      ? {
          provider: tracking.provider,
          providerGameId: tracking.providerGameId,
          schemaSource: tracking.schemaSource
        }
      : null,
    total: summary.total,
    earned: summary.unlocked,
    emulated: !row.exePath && row.hasRom,
    exeDir,
    folderReadable,
    folderFiles,
    cracks,
    emulator,
    saveFiles,
    raCredentials,
    watchMessage: watch && watch.mediaId === mediaId ? watch.message : null,
    lastSession: row.lastSession,
    lastUnlockAt: row.lastUnlockAt,
    appidHint: tracking ? null : await appidHint(dirs),
    checkedAt: new Date().toISOString()
  }
  return toHealth(facts)
}

// Open folder on the tracking check: the folder the check names for the
// emulator (goldbergState's, loaders included), else the linked executable's
// folder. Taken from the database, never a path the renderer passes in.
export async function openGameFolder(mediaId: number): Promise<void> {
  const exeDir = exeDirOf(achievementRepo.exePathOf(mediaId))
  if (!exeDir) throw new Error('No executable is linked for this title.')
  const listings = await Promise.all(gameDirCandidates(exeDir).map(listDir))
  let dir = exeDir
  if (listings[0]?.ok) {
    await primeDlls(listings.flatMap((l) => l.names))
    try {
      dir = goldbergState(mediaId).gameDir ?? exeDir
    } catch {
      dir = exeDir
    }
  }
  const failure = await shell.openPath(dir)
  if (failure) throw new Error(`Could not open ${dir}: ${failure}`)
}
