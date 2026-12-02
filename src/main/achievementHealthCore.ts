// Pure decisions for the achievement tracking check (achievements:health):
// which files in a game folder name its crack or platform, what the gathered
// facts mean, and the plain-text report the user can copy. No fs, no
// electron — the gameLaunchCore.ts seam; the IO half is achievementHealth.ts.
//
// The check exists because a tracking failure used to show nothing: Persona 3
// Reload's voices38 release ships no Steam emulator at all, and once one was
// added by hand it dropped every unlock until the achievement list existed.
// Both are visible from the game folder, so the check reads the folder and
// says so, with the one action that fixes it where NaviHUB can.

import type {
  AchievementCrackHit,
  AchievementHealth,
  AchievementHealthAction,
  AchievementHealthReason,
  AchievementHealthState,
  AchievementProvider,
  AchievementSaveFile,
  GoldbergState
} from '@shared/types'

type Platform = AchievementCrackHit['platform']

type CrackMarker = {
  id: string
  label: string
  platform: Platform
  // NaviHUB reads the achievements this crack saves (its paths are in
  // achievementsCore.EMU_SOURCES).
  readable: boolean
  // Matched against a lowercased file name in the exe folder or up to two
  // folders above it.
  match: RegExp
  note: string
}

// Table-driven: a release NaviHUB has not seen is one line here. Only file
// names a real release is known to carry; a Goldberg steam_api DLL is
// recognised by its bytes elsewhere (goldbergInstall.isGoldbergFile), so it is
// not listed. Steam Unreal games often ship EOSSDK too, so the non-Steam
// platforms only decide the verdict when no Steam DLL is present.
export const CRACK_MARKERS: readonly CrackMarker[] = [
  {
    id: 'voices38',
    label: 'voices38',
    platform: 'none',
    readable: false,
    match: /^voices38\.dll$/,
    note: 'Bypasses the game’s DRM. It contains no Steam emulator, so it saves no achievements.'
  },
  {
    id: 'codex',
    label: 'CODEX',
    platform: 'steam',
    readable: true,
    match: /^steam_emu\.ini$/,
    note: 'A Steam emulator. NaviHUB reads the achievements it saves.'
  },
  {
    id: 'ali213',
    label: 'ALI213',
    platform: 'steam',
    readable: true,
    match: /^steamconfig\.ini$/,
    note: 'A Steam emulator. NaviHUB reads the achievements it saves.'
  },
  {
    id: 'online-fix',
    label: 'Online-Fix',
    platform: 'steam',
    readable: true,
    match: /^onlinefix(64)?\.(dll|ini)$/,
    note: 'A Steam emulator. NaviHUB reads the achievements it saves.'
  },
  {
    id: 'creamapi',
    label: 'CreamAPI',
    platform: 'steam',
    readable: false,
    match: /^cream_api\.ini$/,
    note: 'Unlocks DLC on a real Steam copy. Achievements go to the Steam account, not a file.'
  },
  {
    id: 'nemirtingas-epic',
    label: 'Nemirtingas Epic emulator',
    platform: 'epic',
    readable: false,
    match: /^nemirtingasepicemu\.json$|^nepice_settings$/,
    note: 'An Epic emulator. NaviHUB cannot read its achievements yet.'
  },
  {
    id: 'epic',
    label: 'Epic Online Services',
    platform: 'epic',
    readable: false,
    match: /^eossdk-win(64|32)-shipping\.dll$/,
    note: 'Epic’s achievement system.'
  },
  {
    id: 'universelan',
    label: 'UniverseLAN',
    platform: 'gog',
    readable: false,
    match: /^universelan\.ini$/,
    note: 'A GOG emulator. NaviHUB cannot read its achievements yet.'
  },
  {
    id: 'gog',
    label: 'GOG Galaxy',
    platform: 'gog',
    readable: false,
    match: /^galaxy(64)?\.dll$|^goggame-\d+\.info$/,
    note: 'GOG’s achievement system.'
  },
  {
    id: 'ubisoft',
    label: 'Ubisoft Connect',
    platform: 'ubisoft',
    readable: false,
    match: /^(uplay_r1_loader|uplay_r2_loader|upc_r1_loader|upc_r2_loader)(64)?\.dll$/,
    note: 'Ubisoft’s achievement system.'
  },
  {
    id: 'anadius',
    label: 'anadius EA emulator',
    platform: 'ea',
    readable: false,
    match: /^anadius(32|64)\.dll$|^anadius\.cfg$/,
    note: 'An EA emulator. NaviHUB cannot read its achievements yet.'
  },
  {
    id: 'gfwl',
    label: 'Games for Windows - LIVE',
    platform: 'gfwl',
    readable: false,
    match: /^xlive\.dll$/,
    note: 'Games for Windows - LIVE achievements.'
  }
]

const PLATFORM_NAMES: Record<Platform, string> = {
  steam: 'Steam',
  epic: 'Epic Games',
  gog: 'GOG',
  ubisoft: 'Ubisoft',
  ea: 'EA',
  gfwl: 'Games for Windows - LIVE',
  none: ''
}

export type FolderEntry = { dir: string; name: string; isDir: boolean; sizeBytes: number | null }

// Every marker hit in the listed folders, nearest folder first, one per marker.
export function detectCracks(
  entries: readonly FolderEntry[],
  join: (dir: string, name: string) => string
): AchievementCrackHit[] {
  const out: AchievementCrackHit[] = []
  const seen = new Set<string>()
  for (const e of entries) {
    const lower = e.name.toLowerCase()
    for (const m of CRACK_MARKERS) {
      if (seen.has(m.id) || !m.match.test(lower)) continue
      seen.add(m.id)
      out.push({
        id: m.id,
        label: m.label,
        platform: m.platform,
        readable: m.readable,
        file: join(e.dir, e.name),
        note: m.note
      })
    }
  }
  return out
}

// A Steam app id from a steam_appid.txt's text: the first run of digits.
export function parseAppidText(text: string): string | null {
  const m = /\b(\d{1,10})\b/.exec(text)
  return m ? m[1] : null
}

export type HealthFacts = {
  title: string
  tracking: { provider: AchievementProvider; providerGameId: string; schemaSource: string | null } | null
  total: number
  earned: number
  emulated: boolean // the title launches through an emulator (a linked game file)
  exeDir: string | null
  // The exe folder exists and could be listed.
  folderReadable: boolean
  folderFiles: FolderEntry[]
  cracks: AchievementCrackHit[]
  emulator: GoldbergState | null
  saveFiles: AchievementSaveFile[]
  raCredentials: boolean
  watchMessage: string | null
  lastSession: { startedAt: string; endedAt: string } | null
  lastUnlockAt: string | null
  appidHint: { appid: string; file: string } | null
  checkedAt: string // UTC ISO, for the report
}

type Verdict = {
  state: AchievementHealthState
  reason: AchievementHealthReason
  headline: string
  detail: string
  steps: string[]
  primary: AchievementHealthAction | null
  actions: AchievementHealthAction[]
}

const otherPlatformHit = (cracks: readonly AchievementCrackHit[]): AchievementCrackHit | null =>
  cracks.find((c) => c.platform !== 'steam' && c.platform !== 'none') ?? null

const bypassHit = (cracks: readonly AchievementCrackHit[]): AchievementCrackHit | null =>
  cracks.find((c) => c.platform === 'none') ?? null

const readableSteamHit = (cracks: readonly AchievementCrackHit[]): AchievementCrackHit | null =>
  cracks.find((c) => c.platform === 'steam' && c.readable) ?? null

// What the game folder alone says about saving Steam achievements, when no
// Goldberg-family emulator is there. Shared by the tracked verdict and the
// setup note, so both always say the same thing.
function folderProblem(f: HealthFacts): Verdict | null {
  const em = f.emulator
  if (em?.emulator === 'goldberg') return null
  const readable = readableSteamHit(f.cracks)
  if (readable) return null
  const bypass = bypassHit(f.cracks)
  const other = otherPlatformHit(f.cracks)
  const dllDir = em?.gameDir ?? f.exeDir

  if (em?.emulator !== 'other' && other) {
    const name = PLATFORM_NAMES[other.platform]
    return {
      state: 'cannot-record',
      reason: 'other-platform',
      headline: `This is a ${name} release`,
      detail:
        `${other.label} was found in the game folder and no Steam emulator was. ` +
        `NaviHUB tracks Steam and RetroAchievements sets, so it cannot read this game’s achievements yet.`,
      steps: [
        `${other.note}`,
        'If the game is also sold on Steam, a Steam emulator added by you would save achievements NaviHUB can read. Keep a copy of the game folder first.',
        'If you set up an emulator for this platform, use Copy report and send it, so a reader for its files can be added.'
      ],
      primary: 'openFolder',
      actions: ['openFolder']
    }
  }

  if (em?.emulator === 'other' && !bypass) {
    return {
      state: 'cannot-record',
      reason: 'unknown-steam-dll',
      headline: 'No achievement saving found',
      detail:
        `This game’s ${em.dllName} is not an emulator NaviHUB recognises. If it is Steam’s own file, ` +
        'the game sends achievements to Steam rather than saving them in a file NaviHUB can read.',
      steps: [
        'To save them in a file, a Steam emulator (gbe_fork) has to replace that DLL. NaviHUB never changes game files, so this step is yours.',
        'Games with DRM beyond Steam’s can stop launching when the DLL is replaced. Keep a copy of the original and put it back if that happens.',
        `gbe_fork’s steam_api64.dll is in its release under release/regular/x64 (x86 for steam_api.dll). It goes in ${dllDir ?? 'the game folder'}.`,
        'Then open this check again and press Write the achievement list: the emulator saves only achievements that list names.'
      ],
      primary: 'emulatorReleases',
      actions: ['emulatorReleases', 'openFolder']
    }
  }

  // No Steam emulator at all: the voices38 shape, or a folder with nothing.
  return {
    state: 'cannot-record',
    reason: 'no-steam-emulator',
    headline: 'This release does not save achievements',
    detail: bypass
      ? `${bypass.label} (${bypass.file}) is in the game folder. ${bypass.note}`
      : f.exeDir
        ? 'No Steam emulator was found next to the game. Without one, nothing records achievements.'
        : 'No executable is linked, so NaviHUB cannot look at the game folder.',
    steps: [
      'To save achievements, add a Steam emulator yourself: gbe_fork’s steam_api64.dll from its release (release/regular/x64), placed next to the game’s exe' +
        (dllDir ? ` in ${dllDir}.` : '.'),
      'NaviHUB never adds or changes game files. Keep a copy of the folder; if the game stops launching, remove the file you added.',
      'Then open this check again and press Write the achievement list. Achievements you earn after that are saved.',
      'Achievements earned before that were never saved anywhere. Add them with Mark several earned.'
    ],
    primary: 'emulatorReleases',
    actions: ['emulatorReleases', 'openFolder']
  }
}

// A linked executable whose folder cannot be listed: a moved game, an
// unplugged drive. Without this the empty listing would read as "no emulator".
function folderMissing(exeDir: string): Verdict {
  return {
    state: 'cannot-record',
    reason: 'folder-missing',
    headline: 'The game folder cannot be found',
    detail: `${exeDir} does not exist or cannot be opened. A moved game or a disconnected drive does this.`,
    steps: ['If the game moved, relink its executable on the Playtime tab, then check again.'],
    primary: 'playtimeTab',
    actions: ['playtimeTab', 'markSeveral']
  }
}

const utcMs = (stamp: string): number =>
  Date.parse(stamp.includes('T') ? stamp : stamp.replace(' ', 'T') + 'Z')

function steamVerdict(f: HealthFacts): Verdict {
  const em = f.emulator
  // A file that reads but lists nothing earned (a stub, a leftover with only
  // locked entries) shows a path works, not that saving does.
  const ok = f.saveFiles.filter((s) => s.status === 'ok' && s.earned > 0)
  const bad = f.saveFiles.filter((s) => s.status === 'unreadable' || s.status === 'unparsable')

  if (!f.total) {
    return {
      state: 'cannot-record',
      reason: 'no-achievements',
      headline: 'No achievement list',
      detail: 'The tracked set has no achievements, so there is nothing to record unlocks against.',
      steps: ['Re-fetch the list. If it stays empty, check the linked Steam game with Change linked game.'],
      primary: 'refetch',
      actions: ['refetch', 'changeLink']
    }
  }

  if (em?.emulator === 'goldberg' && em.list !== 'complete') {
    const missingAll = em.list === 'missing'
    return {
      state: 'cannot-record',
      reason: missingAll ? 'list-missing' : 'list-incomplete',
      headline: missingAll
        ? 'Achievements won’t be saved'
        : `${em.missing} of ${em.total} achievements cannot be saved`,
      detail:
        `The game’s Steam emulator (${em.dllName}) saves only achievements listed in ` +
        `${em.settingsDir ?? 'its steam_settings folder'}\\achievements.json, and ` +
        (missingAll ? 'that list is missing.' : `${em.missing} are not in that list.`),
      steps: [
        'Write the list: NaviHUB adds every tracked achievement and keeps a backup of the release’s own file.',
        'Achievements earned before this were not saved. Add them with Mark several earned.'
      ],
      primary: 'writeList',
      actions: ['writeList', 'markSeveral', 'openFolder']
    }
  }

  if (ok.length) {
    // A save file from an earlier install can outlive the emulator that wrote
    // it. When the folder no longer shows a working emulator and the last
    // session started after the file last changed, the file proves nothing
    // about saving now. A session with no unlock also leaves it unchanged, so
    // this is "may have", never a hard failure.
    const problem = f.folderReadable ? folderProblem(f) : null
    const newest = Math.max(...ok.map((s) => (s.modifiedAt ? utcMs(s.modifiedAt) : 0)))
    const played = f.lastSession ? utcMs(f.lastSession.startedAt) : NaN
    if (problem && newest > 0 && played > newest) {
      return {
        state: 'unproven',
        reason: 'save-stale',
        headline: 'Saving may have stopped',
        detail:
          'A save file with earlier unlocks exists, but it has not changed since before your last ' +
          `session, and the game folder shows no emulator that saves them. ${problem.detail}`,
        steps: ['If you earned no achievement in that session, nothing is wrong yet.', ...problem.steps],
        primary: problem.primary,
        actions: [...problem.actions, 'markSeveral']
      }
    }
    return {
      state: 'confirmed',
      reason: 'saving',
      headline: 'Achievements are being saved',
      detail:
        `NaviHUB reads the ${[...new Set(ok.map((s) => s.emu))].join(', ')} save file. ` +
        'New unlocks show up while you play from NaviHUB.',
      steps: [],
      primary: null,
      actions: ['readSaves', 'markSeveral', 'openFolder']
    }
  }

  if (bad.length) {
    return {
      state: 'cannot-record',
      reason: 'save-unreadable',
      headline: 'A save file could not be read',
      detail: bad
        .map(
          (s) =>
            `${s.path}: ${s.status === 'unreadable' ? `cannot open (${s.error ?? 'error'})` : 'not in a format NaviHUB reads'}`
        )
        .join('; '),
      steps: [
        'If the game is running, quit it and check again: emulators can lock the file while writing.',
        'If it stays unreadable, use Copy report and send it, so the reader can be fixed.'
      ],
      primary: 'readSaves',
      actions: ['readSaves', 'openFolder']
    }
  }

  if (em?.emulator === 'goldberg') {
    return waiting(`The game’s Steam emulator (${em.dllName}) and its achievement list are in place.`)
  }
  const readable = readableSteamHit(f.cracks)
  if (readable) return waiting(`${readable.label} was found in the game folder. ${readable.note}`)

  if (!f.exeDir) {
    return {
      state: 'cannot-record',
      reason: 'no-exe',
      headline: 'No executable linked',
      detail:
        'Save files beside the game cannot be found without the linked executable, and none were found elsewhere.',
      steps: ['Link the game’s executable on the Playtime tab, then check again.'],
      primary: 'playtimeTab',
      actions: ['playtimeTab', 'markSeveral']
    }
  }

  if (!f.folderReadable) return folderMissing(f.exeDir)

  const v = folderProblem(f)!
  return { ...v, actions: [...v.actions, 'markSeveral'] }
}

function waiting(why: string): Verdict {
  return {
    state: 'unproven',
    reason: 'waiting',
    headline: 'Ready, nothing saved yet',
    detail: `${why} No save file exists yet; the emulator creates it with the first achievement you earn.`,
    steps: [
      'Play from NaviHUB and earn an achievement. It should pop up and appear here.',
      'If you earn one and nothing appears, check again and use Copy report.'
    ],
    primary: null,
    actions: ['readSaves', 'markSeveral', 'openFolder']
  }
}

function raVerdict(f: HealthFacts): Verdict {
  if (!f.raCredentials) {
    return {
      state: 'cannot-record',
      reason: 'ra-credentials',
      headline: 'RetroAchievements is not connected',
      detail: 'Unlocks come from your RetroAchievements account, and no username or API key is set.',
      steps: ['Add your RetroAchievements username and Web API key under Settings > Keys.'],
      primary: 'openKeys',
      actions: ['openKeys']
    }
  }
  if (!f.total) {
    return {
      state: 'cannot-record',
      reason: 'no-achievements',
      headline: 'No achievement list',
      detail: 'RetroAchievements returned no achievements for the linked game.',
      steps: ['Check the linked game with Change linked game.'],
      primary: 'changeLink',
      actions: ['changeLink', 'refetch']
    }
  }
  return {
    state: f.earned ? 'confirmed' : 'unproven',
    reason: 'ra',
    headline: f.earned ? 'Achievements are being tracked' : 'Ready, nothing earned yet',
    detail:
      'Unlocks come from your RetroAchievements account. While you play from NaviHUB it checks every 30 seconds.' +
      (f.watchMessage ? ` Last problem: ${f.watchMessage}` : ''),
    steps: f.earned
      ? []
      : ['Log in to RetroAchievements in your emulator (RetroArch, PCSX2, DuckStation …) and earn an achievement.'],
    primary: null,
    actions: ['refetch']
  }
}

// One sentence for the setup card about what the folder showed.
function setupNote(problem: Verdict, f: HealthFacts): string {
  const other = otherPlatformHit(f.cracks)
  if (problem.reason === 'other-platform' && other) {
    return `The folder holds ${other.label}, which NaviHUB cannot read yet, and no Steam emulator.`
  }
  if (problem.reason === 'unknown-steam-dll') {
    return `The game’s ${f.emulator?.dllName ?? 'Steam DLL'} is not an emulator NaviHUB recognises. If it is Steam’s own, achievements go to your Steam account instead of a file.`
  }
  const bypass = bypassHit(f.cracks)
  return bypass
    ? `${bypass.label} is in the folder and saves no achievements; the tracking check explains what to add after setup.`
    : 'No Steam emulator was found next to the game, so nothing saves achievements yet; the tracking check explains what to add after setup.'
}

function untrackedVerdict(f: HealthFacts): Verdict {
  // Only a folder NaviHUB could actually look at says anything.
  const problem = f.emulated || !f.exeDir || !f.folderReadable ? null : folderProblem(f)
  const note = problem ? ` ${setupNote(problem, f)}` : ''
  return {
    state: 'untracked',
    reason: 'not-tracked',
    headline: 'Not tracked yet',
    detail:
      (f.emulated
        ? 'This game runs in an emulator, so RetroAchievements is the usual route.'
        : 'Pick the game’s Steam entry to get its achievement list.') + note,
    steps: [],
    primary: 'setup',
    actions: ['setup']
  }
}

export function decideHealth(f: HealthFacts): Verdict {
  if (!f.tracking) return untrackedVerdict(f)
  return f.tracking.provider === 'ra' ? raVerdict(f) : steamVerdict(f)
}

export function suggestionFor(f: HealthFacts): AchievementHealth['suggestion'] {
  if (f.tracking) return null
  if (f.emulated) return { provider: 'ra', gameId: null, why: 'The game runs in an emulator.' }
  if (f.appidHint) {
    return { provider: 'steam', gameId: f.appidHint.appid, why: `From ${f.appidHint.file}` }
  }
  return null
}

const size = (n: number | null): string => (n == null ? '' : `  ${n} bytes`)

// The plain text Copy report puts on the clipboard: everything a person needs
// to see why tracking fails, without another round of folder listings.
export function buildReport(f: HealthFacts, v: Verdict): string {
  const lines: string[] = []
  lines.push(`NaviHUB achievement check: ${f.title}`)
  lines.push(`Checked: ${f.checkedAt}`)
  lines.push(`Verdict: ${v.state} / ${v.reason}: ${v.headline}`)
  if (v.detail) lines.push(`  ${v.detail}`)
  lines.push(
    f.tracking
      ? `Tracking: ${f.tracking.provider} ${f.tracking.providerGameId}, list from ${f.tracking.schemaSource ?? 'unknown'}, ${f.earned}/${f.total} earned`
      : 'Tracking: not set up'
  )
  if (f.appidHint) lines.push(`App id hint: ${f.appidHint.appid} (${f.appidHint.file})`)
  lines.push(
    `Executable folder: ${f.exeDir ?? 'none linked'}${f.exeDir && !f.folderReadable ? ' (cannot be opened)' : ''}`
  )
  const em = f.emulator
  if (em) {
    lines.push(
      `Steam DLL: ${em.dllName ? `${em.dllName} in ${em.gameDir} (${em.emulator})` : 'none found'}`
    )
    if (em.emulator === 'goldberg') {
      lines.push(`Achievement list: ${em.list}, ${em.total - em.missing}/${em.total} in ${em.settingsDir}`)
    }
  }
  lines.push('Detected:')
  if (!f.cracks.length) lines.push('  nothing known')
  for (const c of f.cracks) lines.push(`  ${c.label}: ${c.file}`)
  lines.push('Files near the executable:')
  if (!f.folderFiles.length) lines.push('  (none listed)')
  for (const e of f.folderFiles) {
    lines.push(`  ${e.dir}${e.dir.includes('\\') ? '\\' : '/'}${e.name}${e.isDir ? '\\' : size(e.sizeBytes)}`)
  }
  lines.push('Save files checked:')
  for (const s of f.saveFiles) {
    const extra =
      s.status === 'ok'
        ? `, ${s.earned} earned, modified ${s.modifiedAt ?? '?'}`
        : s.status === 'unreadable'
          ? ` (${s.error ?? 'error'})`
          : ''
    lines.push(`  [${s.status}] ${s.emu}: ${s.path}${extra}`)
  }
  lines.push(
    `Last session: ${f.lastSession ? `${f.lastSession.startedAt} to ${f.lastSession.endedAt} UTC` : 'none'}`
  )
  lines.push(`Last unlock: ${f.lastUnlockAt ?? 'none'}`)
  if (f.watchMessage) lines.push(`Watcher: ${f.watchMessage}`)
  return lines.join('\n')
}

export function toHealth(f: HealthFacts): AchievementHealth {
  const v = decideHealth(f)
  return {
    ...v,
    provider: f.tracking?.provider ?? null,
    providerGameId: f.tracking?.providerGameId ?? null,
    total: f.total,
    earned: f.earned,
    exeDir: f.exeDir,
    gameDir: f.emulator?.gameDir ?? f.exeDir,
    folderFiles: f.folderFiles,
    cracks: f.cracks,
    emulator: f.emulator,
    saveFiles: f.saveFiles,
    lastSession: f.lastSession,
    lastUnlockAt: f.lastUnlockAt,
    suggestion: suggestionFor(f),
    report: buildReport(f, v)
  }
}
