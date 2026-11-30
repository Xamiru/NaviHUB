import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import QuizThemeVideo, { syncedVideoTime } from '@/components/quiz/QuizThemeVideo'
import { expectNoAxeViolations } from './accessibility'

const p = vi.hoisted(() => ({ track: null as { id: string } | null, isPlaying: false, time: 0 }))
vi.mock('@/lib/player', () => ({
  usePlayerControls: () => ({ track: p.track, isPlaying: p.isPlaying, getCurrentTime: () => p.time })
}))

let play: ReturnType<typeof vi.spyOn>
let pause: ReturnType<typeof vi.spyOn>
beforeEach(() => {
  vi.useFakeTimers()
  p.track = null
  p.isPlaying = false
  p.time = 0
  play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(async () => undefined)
  pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined)
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

// A fresh element each time: React skips a re-render of the identical one.
const element = (): JSX.Element => (
  <QuizThemeVideo
    path="audio/theme-videos/Tank [10].webm"
    trackId="quiz-1"
    label="Video of OP1 · Tank!, Cowboy Bebop"
    fallback={<p>cover</p>}
  />
)
const show = (): ReturnType<typeof render> => render(element())
const video = (): HTMLVideoElement => screen.getByLabelText('Video of OP1 · Tank!, Cowboy Bebop')

describe('QuizThemeVideo', () => {
  it('is a silent saved copy, never a stream', async () => {
    const { container } = show()
    expect(video().src).toBe('navimg://audio/theme-videos/Tank%20%5B10%5D.webm')
    expect(video().muted).toBe(true)
    vi.useRealTimers()
    await expectNoAxeViolations(container, { preload: false })
  })

  it('plays in step with its song and holds its frame while another track plays', () => {
    p.track = { id: 'quiz-1' }
    p.isPlaying = true
    p.time = 42
    const view = show()
    expect(video().currentTime).toBe(42)
    expect(play).toHaveBeenCalled()

    // Drift past the margin is corrected on the next check; small drift is left.
    p.time = 42.2
    act(() => vi.advanceTimersByTime(500))
    expect(video().currentTime).toBe(42)
    p.time = 50
    act(() => vi.advanceTimersByTime(500))
    expect(video().currentTime).toBe(50)

    pause.mockClear()
    p.track = { id: 'quiz-2' }
    view.rerender(element())
    expect(pause).toHaveBeenCalled()
    // No longer following: drift is left alone.
    p.time = 80
    act(() => vi.advanceTimersByTime(1000))
    expect(video().currentTime).toBe(50)
  })

  it('gives way to the fallback when the file will not play', () => {
    show()
    fireEvent.error(video())
    expect(screen.queryByLabelText(/Video of/)).toBeNull()
    expect(screen.getByText('cover')).toBeTruthy()
  })

  it('never seeks past the end of a shorter cut', () => {
    expect(syncedVideoTime(95, 90)).toBe(90)
    expect(syncedVideoTime(-1, 90)).toBe(0)
    expect(syncedVideoTime(12, Number.NaN)).toBe(12)
  })
})
