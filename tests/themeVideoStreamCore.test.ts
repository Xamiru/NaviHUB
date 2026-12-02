import { describe, expect, it } from 'vitest'
import {
  nextRead,
  servesTailUpstream,
  STREAM_CHUNK,
  TAIL_BYTES,
  upstreamRangeMatches
} from '../src/main/themeVideoStreamCore'

describe('reading a file that is still downloading', () => {
  it('reads what exists, a chunk at a time, up to the end asked for', () => {
    expect(nextRead(0, 99, 50, 'fetching')).toEqual({ kind: 'read', from: 0, to: 49 })
    expect(nextRead(0, 10, 50, 'fetching')).toEqual({ kind: 'read', from: 0, to: 10 })
    expect(nextRead(0, STREAM_CHUNK * 3, STREAM_CHUNK * 3, 'ready')).toEqual({
      kind: 'read',
      from: 0,
      to: STREAM_CHUNK - 1
    })
  })

  it('waits for bytes still coming, and fails when none will', () => {
    expect(nextRead(50, 99, 50, 'fetching')).toEqual({ kind: 'wait' })
    expect(nextRead(50, 99, 50, 'failed')).toEqual({ kind: 'fail' })
    expect(nextRead(50, 99, 50, 'ready')).toEqual({ kind: 'fail' })
  })

  it('is done past the end', () => {
    expect(nextRead(100, 99, 100, 'fetching')).toEqual({ kind: 'done' })
  })
})

describe('the end of the file', () => {
  const total = 10 * TAIL_BYTES
  it('is fetched on its own only near the end, ahead of the download, while it runs', () => {
    expect(servesTailUpstream(total - 100, total, 0, 'fetching')).toBe(true)
    expect(servesTailUpstream(total - TAIL_BYTES - 1, total, 0, 'fetching')).toBe(false)
    expect(servesTailUpstream(total - 100, total, total, 'fetching')).toBe(false)
    expect(servesTailUpstream(total - 100, total, 0, 'ready')).toBe(false)
    expect(servesTailUpstream(10, 0, 0, 'fetching')).toBe(false)
  })

  it('takes only an upstream reply of exactly the range asked for', () => {
    expect(upstreamRangeMatches('bytes 90-99/100', 90, 99, 100)).toBe(true)
    expect(upstreamRangeMatches('bytes 90-99/*', 90, 99, 100)).toBe(true)
    expect(upstreamRangeMatches('bytes 0-99/100', 90, 99, 100)).toBe(false)
    expect(upstreamRangeMatches('bytes 90-99/200', 90, 99, 100)).toBe(false)
    expect(upstreamRangeMatches(null, 90, 99, 100)).toBe(false)
  })
})
