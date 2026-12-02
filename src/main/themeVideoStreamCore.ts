// Pure decisions for playing a theme video while it downloads. The app fetches
// the file once, front to back, into a partial beside the saved videos; the
// player reads that partial through navimg://themestream/<id> as it grows, so
// a Download pressed after Stream keeps the bytes already fetched.

export type StreamJobState = 'fetching' | 'ready' | 'saved' | 'failed'

// One read is at most this much, so a request never holds the file open for long
// (Windows refuses to rename a file another handle holds).
export const STREAM_CHUNK = 256 * 1024

// A WebM's index (Cues) and tags usually sit at its end, and Chromium reads them
// before it starts playing. A request this close to the end that has not arrived
// yet is fetched on its own instead of waiting for the whole file.
export const TAIL_BYTES = 2 * 1024 * 1024

export type ReadStep =
  | { kind: 'read'; from: number; to: number } // inclusive
  | { kind: 'wait' }
  | { kind: 'done' }
  | { kind: 'fail' }

// What to do next for a response that has sent everything before `pos` and
// must end at `end` (inclusive), when `written` bytes of the file exist.
export function nextRead(
  pos: number,
  end: number,
  written: number,
  state: StreamJobState
): ReadStep {
  if (pos > end) return { kind: 'done' }
  if (pos < written) {
    return { kind: 'read', from: pos, to: Math.min(end, written - 1, pos + STREAM_CHUNK - 1) }
  }
  // Nothing more is coming: the fetch failed or stopped, or it finished shorter
  // than it declared (the commit check rejects that file too).
  if (state !== 'fetching') return { kind: 'fail' }
  return { kind: 'wait' }
}

// Whether a range is fetched on its own from AnimeThemes: only the file's last
// TAIL_BYTES, only while the download has not reached it, and only when the
// size is known.
export function servesTailUpstream(
  start: number,
  total: number,
  written: number,
  state: StreamJobState
): boolean {
  return state === 'fetching' && total > 0 && start >= written && total - start <= TAIL_BYTES
}

// Whether an upstream reply is exactly the range asked for, of a file the size
// the download declared, so its bytes can be served as they are.
export function upstreamRangeMatches(
  contentRange: string | null,
  start: number,
  end: number,
  total: number
): boolean {
  const m = /^bytes (\d+)-(\d+)\/(\d+|\*)$/.exec(contentRange?.trim() ?? '')
  return (
    !!m &&
    Number(m[1]) === start &&
    Number(m[2]) === end &&
    (m[3] === '*' || Number(m[3]) === total)
  )
}
