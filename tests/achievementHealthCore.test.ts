import { mkdtempSync, rmSync, writeFileSync, chmodSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { afterAll, describe, expect, it } from 'vitest'
import {
  CRACK_MARKERS,
  decideHealth,
  detectCracks,
  parseAppidText,
  toHealth,
  type FolderEntry,
  type HealthFacts
} from '../src/main/achievementHealthCore'
import { probeSaveFile } from '../src/main/achievementSaveProbe'
import type { AchievementSaveFile, GoldbergState } from '../src/shared/types'

// The tracking check's verdicts, built from the real cases that motivated it:
// Persona 3 Reload's voices38 release (no Steam emulator at all), the same
// game after gbe_fork was added by hand (no achievement list, so every unlock
// was dropped), after NaviHUB wrote the list (ready, nothing saved yet), and
// once a save file exists.

const WIN64 = 'D:\\Persona 3 Reload\\P3R\\Binaries\\Win64'
const winJoin = (dir: string, name: string): string => `${dir}\\${name}`

const file = (name: string, dir = WIN64): FolderEntry => ({ dir, name, isDir: false, sizeBytes: 1 })

const gse = (over: Partial<GoldbergState> = {}): GoldbergState => ({
  gameDir: WIN64,
  dllName: 'steam_api64.dll',
  emulator: 'goldberg',
  settingsDir: `${WIN64}\\steam_settings`,
  list: 'complete',
  missing: 0,
  total: 50,
  canRestore: true,
  ...over
})

const save = (over: Partial<AchievementSaveFile> = {}): AchievementSaveFile => ({
  emu: 'GSE',
  path: 'C:\\Users\\PC\\AppData\\Roaming\\GSE Saves\\2161700\\achievements.json',
  status: 'missing',
  error: null,
  sizeBytes: null,
  modifiedAt: null,
  earned: 0,
  ...over
})

function facts(over: Partial<HealthFacts> = {}): HealthFacts {
  const folderFiles = over.folderFiles ?? [file('P3R.exe'), file('voices38.dll')]
  return {
    title: 'Persona 3 Reload',
    tracking: { provider: 'steam', providerGameId: '2161700', schemaSource: 'public-api' },
    total: 50,
    earned: 0,
    emulated: false,
    exeDir: WIN64,
    folderReadable: true,
    folderFiles,
    cracks: detectCracks(folderFiles, winJoin),
    emulator: gse({ emulator: 'none', dllName: null, gameDir: null, settingsDir: null, list: 'missing', missing: 50 }),
    saveFiles: [save()],
    raCredentials: false,
    watchMessage: null,
    lastSession: { startedAt: '2026-12-02 15:22:57', endedAt: '2026-12-02 15:31:15' },
    lastUnlockAt: null,
    appidHint: null,
    checkedAt: '2026-12-02T16:00:00.000Z',
    ...over
  }
}

describe('decideHealth — the Persona 3 Reload timeline', () => {
  it('voices38 release with no Steam DLL: cannot record, names the bypass', () => {
    const v = decideHealth(facts())
    expect(v.state).toBe('cannot-record')
    expect(v.reason).toBe('no-steam-emulator')
    expect(v.detail).toContain('voices38')
    expect(v.primary).toBe('emulatorReleases')
    expect(v.actions).toContain('markSeveral')
  })

  it('gbe_fork added by hand, no list yet: list-missing with the write action first', () => {
    const v = decideHealth(facts({ emulator: gse({ list: 'missing', missing: 50 }) }))
    expect(v.state).toBe('cannot-record')
    expect(v.reason).toBe('list-missing')
    expect(v.primary).toBe('writeList')
  })

  it('a partial list names how many cannot be saved', () => {
    const v = decideHealth(facts({ emulator: gse({ list: 'incomplete', missing: 4 }) }))
    expect(v.reason).toBe('list-incomplete')
    expect(v.headline).toContain('4 of 50')
  })

  it('emulator and list in place, no save file: unproven, never a failure', () => {
    const v = decideHealth(facts({ emulator: gse() }))
    expect(v.state).toBe('unproven')
    expect(v.reason).toBe('waiting')
    expect(v.primary).toBeNull()
  })

  it('a save file that reads: confirmed', () => {
    const v = decideHealth(
      facts({
        emulator: gse(),
        saveFiles: [save({ status: 'ok', earned: 1, modifiedAt: '2026-12-02T16:10:00.000Z' })]
      })
    )
    expect(v.state).toBe('confirmed')
    expect(v.reason).toBe('saving')
  })

  it('a save file that reads but lists nothing earned is not proof either', () => {
    const v = decideHealth(facts({ emulator: gse(), saveFiles: [save({ status: 'ok', earned: 0 })] }))
    expect(v.state).toBe('unproven')
  })

  it('an old save file with no emulator in the folder and a later session: saving may have stopped', () => {
    const v = decideHealth(
      facts({
        // voices38 only, the save file last written before the last session
        saveFiles: [save({ status: 'ok', earned: 3, modifiedAt: '2026-11-01T10:00:00.000Z' })]
      })
    )
    expect(v.state).toBe('unproven')
    expect(v.reason).toBe('save-stale')
    expect(v.primary).toBe('emulatorReleases')
  })

  it('the same old save file with no session since it changed stays confirmed', () => {
    const v = decideHealth(
      facts({
        lastSession: { startedAt: '2026-10-01 10:00:00', endedAt: '2026-10-01 11:00:00' },
        saveFiles: [save({ status: 'ok', earned: 3, modifiedAt: '2026-11-01T10:00:00.000Z' })]
      })
    )
    expect(v.state).toBe('confirmed')
  })

  it('a linked folder that cannot be opened is reported as such, not as a missing emulator', () => {
    const v = decideHealth(facts({ folderReadable: false, folderFiles: [], emulator: null }))
    expect(v.reason).toBe('folder-missing')
    expect(v.primary).toBe('playtimeTab')
  })

  it('an empty save file proves nothing: still waiting, not confirmed', () => {
    const v = decideHealth(facts({ emulator: gse(), saveFiles: [save({ status: 'empty', sizeBytes: 0 })] }))
    expect(v.state).toBe('unproven')
  })

  it('a list problem outranks a save file that reads (new unlocks would still be dropped)', () => {
    const v = decideHealth(
      facts({
        emulator: gse({ list: 'incomplete', missing: 2 }),
        saveFiles: [save({ status: 'ok', earned: 3 })]
      })
    )
    expect(v.reason).toBe('list-incomplete')
  })
})

describe('decideHealth — other folders', () => {
  it('a steam_api DLL that is not Goldberg and no known crack: unknown-steam-dll, with the DRM warning', () => {
    const v = decideHealth(
      facts({
        folderFiles: [file('Game.exe'), file('steam_api64.dll')],
        emulator: gse({ emulator: 'other', list: 'missing', missing: 50 })
      })
    )
    expect(v.reason).toBe('unknown-steam-dll')
    expect(v.steps.join(' ')).toContain('stop launching')
  })

  it('a non-Goldberg DLL beside voices38 is still the no-emulator case', () => {
    const v = decideHealth(
      facts({
        folderFiles: [file('Game.exe'), file('steam_api64.dll'), file('voices38.dll')],
        emulator: gse({ emulator: 'other', list: 'missing', missing: 50 })
      })
    )
    expect(v.reason).toBe('no-steam-emulator')
  })

  it('an Epic release (EOSSDK, no Steam DLL) is named as one', () => {
    const v = decideHealth(
      facts({
        folderFiles: [file('AlanWake2.exe'), file('EOSSDK-Win64-Shipping.dll')],
        emulator: gse({ emulator: 'none', dllName: null, list: 'missing', missing: 50 })
      })
    )
    expect(v.reason).toBe('other-platform')
    expect(v.headline).toContain('Epic Games')
  })

  it('EOSSDK beside a Goldberg steam_api (a Steam Unreal game) is not an Epic release', () => {
    const v = decideHealth(
      facts({
        folderFiles: [file('Game.exe'), file('steam_api64.dll'), file('EOSSDK-Win64-Shipping.dll')],
        emulator: gse()
      })
    )
    expect(v.reason).toBe('waiting')
  })

  it('a readable crack (CODEX) without a save file yet is waiting, not broken', () => {
    const v = decideHealth(
      facts({
        folderFiles: [file('Game.exe'), file('steam_api64.dll'), file('steam_emu.ini')],
        emulator: gse({ emulator: 'other', list: 'missing', missing: 50 })
      })
    )
    expect(v.reason).toBe('waiting')
    expect(v.detail).toContain('CODEX')
  })

  it('an unreadable save file asks to quit the game and retry', () => {
    const v = decideHealth(
      facts({ emulator: gse(), saveFiles: [save({ status: 'unreadable', error: 'EBUSY' })] })
    )
    expect(v.reason).toBe('save-unreadable')
    expect(v.detail).toContain('EBUSY')
  })

  it('no executable and no save file elsewhere: no-exe pointing at the Playtime tab', () => {
    const v = decideHealth(facts({ exeDir: null, folderFiles: [], emulator: null }))
    expect(v.reason).toBe('no-exe')
    expect(v.primary).toBe('playtimeTab')
  })

  it('an empty set asks for a re-fetch before anything else', () => {
    expect(decideHealth(facts({ total: 0 })).reason).toBe('no-achievements')
  })
})

describe('decideHealth — RetroAchievements and setup', () => {
  const ra = { provider: 'ra' as const, providerGameId: '1234', schemaSource: 'ra' }

  it('RA without credentials points at Settings > Keys', () => {
    const v = decideHealth(facts({ tracking: ra, emulator: null, saveFiles: [] }))
    expect(v.reason).toBe('ra-credentials')
    expect(v.primary).toBe('openKeys')
  })

  it('RA with credentials and unlocks is confirmed; none yet is unproven', () => {
    const base = { tracking: ra, emulator: null, saveFiles: [], raCredentials: true }
    expect(decideHealth(facts({ ...base, earned: 3 })).state).toBe('confirmed')
    expect(decideHealth(facts({ ...base, earned: 0 })).state).toBe('unproven')
  })

  it('an untracked title suggests the app id a steam_appid.txt gives', () => {
    const h = toHealth(
      facts({
        tracking: null,
        emulator: gse(),
        appidHint: { appid: '2161700', file: `${WIN64}\\steam_settings\\steam_appid.txt` }
      })
    )
    expect(h.state).toBe('untracked')
    expect(h.primary).toBe('setup')
    expect(h.suggestion).toMatchObject({ provider: 'steam', gameId: '2161700' })
  })

  it('an untracked voices38 game says before setup that it saves nothing', () => {
    const h = toHealth(facts({ tracking: null }))
    expect(h.detail).toContain('voices38 is in the folder and saves no achievements')
  })

  it('an untracked emulated title suggests RetroAchievements', () => {
    const h = toHealth(facts({ tracking: null, emulated: true, exeDir: null, folderFiles: [] }))
    expect(h.suggestion).toMatchObject({ provider: 'ra' })
  })
})

describe('detectCracks and the report', () => {
  it('matches case-insensitively, one hit per marker, nearest folder first', () => {
    const hits = detectCracks(
      [file('VOICES38.DLL'), file('voices38.dll', 'D:\\Persona 3 Reload'), file('goggame-1207658924.info')],
      winJoin
    )
    expect(hits.map((h) => h.id)).toEqual(['voices38', 'gog'])
    expect(hits[0].file).toBe(`${WIN64}\\VOICES38.DLL`)
  })

  it('every marker id is unique', () => {
    const ids = CRACK_MARKERS.map((m) => m.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('parseAppidText takes the first number', () => {
    expect(parseAppidText('2161700\r\n')).toBe('2161700')
    expect(parseAppidText('none')).toBeNull()
  })

  it('the report carries the verdict, folder, detections and every save path checked', () => {
    const h = toHealth(facts())
    expect(h.report).toContain('Verdict: cannot-record / no-steam-emulator')
    expect(h.report).toContain(`${WIN64}\\voices38.dll`)
    expect(h.report).toContain('[missing] GSE:')
    expect(h.report).toContain('Last session: 2026-12-02 15:22:57 to 2026-12-02 15:31:15 UTC')
  })
})

describe('probeSaveFile — says why a file did not read', () => {
  const dir = mkdtempSync(join(tmpdir(), 'navihub-health-'))
  afterAll(() => rmSync(dir, { recursive: true, force: true }))

  it('missing, empty, unparsable and ok are told apart', async () => {
    const empty = join(dir, 'empty.json')
    const torn = join(dir, 'torn.json')
    const good = join(dir, 'good.json')
    writeFileSync(empty, '')
    writeFileSync(torn, '{"ACH_1": {"earned": tru')
    writeFileSync(good, '{"ACH_1": {"earned": true, "earned_time": 1764690000}}')
    expect((await probeSaveFile('GSE', join(dir, 'nope.json'), 'goldberg-json')).status).toBe('missing')
    expect((await probeSaveFile('GSE', empty, 'goldberg-json')).status).toBe('empty')
    expect((await probeSaveFile('GSE', torn, 'goldberg-json')).status).toBe('unparsable')
    const header = join(dir, 'header.ini')
    writeFileSync(header, '[ACH_1')
    expect((await probeSaveFile('CODEX', header, 'ini')).status).not.toBe('ok')
    const ok = await probeSaveFile('GSE', good, 'goldberg-json')
    expect(ok).toMatchObject({ status: 'ok', earned: 1 })
    expect(ok.modifiedAt).toMatch(/^\d{4}-\d\d-\d\dT/)
  })

  it.skipIf(process.platform === 'win32' || process.getuid?.() === 0)(
    'a file it cannot open is unreadable with the OS code',
    async () => {
      const locked = join(dir, 'locked.json')
      writeFileSync(locked, '{}')
      chmodSync(locked, 0o000)
      const r = await probeSaveFile('GSE', locked, 'goldberg-json')
      expect(r).toMatchObject({ status: 'unreadable', error: 'EACCES' })
    }
  )
})
