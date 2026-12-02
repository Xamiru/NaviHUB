// One candidate save file, read the way the tracking check needs it: unlike
// the watcher's reads (emuScan.nodeFileIO), nothing is swallowed, because
// "missing", "cannot open (EACCES)" and "not in a format NaviHUB reads" call
// for different fixes. Kept apart from achievementHealth.ts so it tests with
// real temp files and no electron.

import { readFile, stat } from 'fs/promises'
import { parseUnlockFileFull } from './achievementsCore'
import type { EmuFormat } from './achievementsCore'
import type { AchievementSaveFile } from '@shared/types'

const errCode = (e: unknown): string =>
  (e && typeof e === 'object' && 'code' in e ? String((e as { code: unknown }).code) : '') || 'error'

export async function probeSaveFile(
  emu: string,
  path: string,
  format: EmuFormat
): Promise<AchievementSaveFile> {
  const base = { emu, path, error: null, sizeBytes: null, modifiedAt: null, earned: 0 }
  let st: Awaited<ReturnType<typeof stat>>
  try {
    st = await stat(path)
  } catch (e) {
    const code = errCode(e)
    return code === 'ENOENT' || code === 'ENOTDIR'
      ? { ...base, status: 'missing' }
      : { ...base, status: 'unreadable', error: code }
  }
  const meta = { sizeBytes: Number(st.size), modifiedAt: new Date(Number(st.mtimeMs)).toISOString() }
  let text: string
  try {
    text = await readFile(path, 'utf8')
  } catch (e) {
    return { ...base, ...meta, status: 'unreadable', error: errCode(e) }
  }
  if (!text.trim()) return { ...base, ...meta, status: 'empty' }
  const parsed = parseUnlockFileFull(format, text)
  if (!parsed.complete) return { ...base, ...meta, status: 'unparsable' }
  // Text the parser accepted but that names no achievement at all (a stub, a
  // cut-off INI header) proves nothing; it must not read as a working file.
  if (!parsed.unlocks.length && !parsed.locked.length && !parsed.progress.length) {
    return { ...base, ...meta, status: 'empty' }
  }
  return { ...base, ...meta, status: 'ok', earned: parsed.unlocks.length }
}
