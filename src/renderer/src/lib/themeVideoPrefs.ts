// The theme video player's one preference that outlives a session (the
// listSortPrefs localStorage idiom).
const KEY = 'themeVideo.creditless'

export function loadPreferCreditless(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'false'
  } catch {
    return true
  }
}

export function savePreferCreditless(value: boolean): void {
  try {
    localStorage.setItem(KEY, String(value))
  } catch {
    // A full or disabled localStorage must never break playback.
  }
}
