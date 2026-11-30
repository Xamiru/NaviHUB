import { unlink } from 'fs/promises'
import { absoluteMediaPath } from './files'
import { logWarn } from './logBus'

// Where saved theme videos live, and the one way they are deleted. Both the
// theme import and the video module use it, so neither imports the other.
export const THEME_VIDEO_PREFIX = 'audio/theme-videos/'

// Deletes saved copies whose rows are gone or going. Anything outside the theme
// video folder is refused, and a file that is already gone is not an error.
export async function deleteSavedVideoFiles(paths: readonly string[]): Promise<void> {
  for (const rel of paths) {
    if (!rel.startsWith(THEME_VIDEO_PREFIX)) continue
    try {
      await unlink(absoluteMediaPath(rel))
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code
      if (code !== 'ENOENT') logWarn('app', `Could not delete saved theme video ${rel}: ${String(err)}`)
    }
  }
}
