import type { ThemeVideo } from './types'

// Which of a theme's videos opens by default. A saved copy wins, since it plays
// offline; then a version without spoilers or NSFW content, the credits preference, a clean cut
// (no overlap with the episode, no burned-in lyrics or subtitles), the first
// broadcast version and the highest resolution. Turning the credits preference
// is a request for another cut, so it ignores what is saved (`anySaved: false`).
export function pickThemeVideo(
  videos: readonly ThemeVideo[],
  prefs: { creditless: boolean; anySaved?: boolean }
): ThemeVideo | null {
  const rank = (v: ThemeVideo): number[] => [
    v.filePath && prefs.anySaved !== false ? 0 : 1,
    v.spoiler ? 1 : 0,
    v.nsfw ? 1 : 0,
    v.creditless === prefs.creditless ? 0 : 1,
    v.overlap ? 1 : 0,
    v.lyrics || v.subbed ? 1 : 0,
    v.version ?? 1,
    -(v.resolution ?? 0)
  ]
  let best: ThemeVideo | null = null
  let bestRank: number[] = []
  for (const v of videos) {
    const r = rank(v)
    const at = best ? r.findIndex((n, i) => n !== bestRank[i]) : 0
    if (!best || (at >= 0 && r[at] < bestRank[at])) {
      best = v
      bestRank = r
    }
  }
  return best
}

// "v2 · 1080p · Credit-free · BD · Lyrics". Parts that say nothing are left out.
export function themeVideoLabel(v: ThemeVideo, several: boolean): string {
  return [
    several ? `v${v.version ?? 1}` : null,
    v.resolution ? `${v.resolution}p` : null,
    v.creditless ? 'Credit-free' : 'With credits',
    v.source,
    v.lyrics ? 'Lyrics' : null,
    v.subbed ? 'Subtitled' : null,
    v.uncensored ? 'Uncensored' : null,
    v.overlap === 'OVER' ? 'Overlaps the episode' : v.overlap === 'TRANS' ? 'Fades into the episode' : null,
    v.nsfw ? 'NSFW' : null,
    v.spoiler ? 'Spoilers' : null
  ]
    .filter(Boolean)
    .join(' · ')
}
