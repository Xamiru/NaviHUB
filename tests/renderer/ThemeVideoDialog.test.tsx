import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ThemeVideo, ThemeVideoJob } from '@shared/types'
import { api } from '@/lib/api'
import ThemeVideoDialog from '@/components/ThemeVideoDialog'
import { expectNoAxeViolations } from './accessibility'

const m = vi.hoisted(() => ({ toggle: vi.fn(), claim: vi.fn(), musicPlaying: true }))
vi.mock('@/lib/api', () => ({
  api: {
    themes: {
      videos: vi.fn(),
      fetchVideos: vi.fn(),
      saveVideo: vi.fn(),
      removeSavedVideo: vi.fn(),
      streamVideo: vi.fn(),
      stopVideoStream: vi.fn(),
      videoJob: vi.fn()
    }
  }
}))
vi.mock('@/lib/player', () => ({
  usePlayerControls: () => ({ isPlaying: m.musicPlaying, toggle: m.toggle, claimMediaSession: m.claim })
}))

const v = (id: number, over: Partial<ThemeVideo> = {}): ThemeVideo => ({
  id, url: `https://v.animethemes.moe/${id}.webm`, version: 1, episodes: '1-12', spoiler: false, nsfw: false,
  resolution: 1080, creditless: false, subbed: false, lyrics: false, uncensored: false, overlap: null,
  source: 'BD', size: 30_000_000, filePath: null, ...over
})

const targets = [
  { themeId: 1, slug: 'OP1', title: 'Tank!', anime: 'Cowboy Bebop' },
  { themeId: 2, slug: 'ED1', title: 'The Real Folk Blues', anime: 'Cowboy Bebop' }
]
const onClose = vi.fn()

function Host(): JSX.Element {
  const [id, setId] = useState(1)
  return <ThemeVideoDialog targets={targets} themeId={id} onSelect={setId} onClose={onClose} />
}
function open() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <Host />
    </QueryClientProvider>
  )
}
const player = (): HTMLVideoElement => document.querySelector('video')!

let rows: ThemeVideo[]
beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined)
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined)
  localStorage.clear()
  m.musicPlaying = true
  rows = [v(10), v(11, { creditless: true })]
  vi.mocked(api.themes.videos).mockImplementation(async () => rows)
  vi.mocked(api.themes.fetchVideos).mockResolvedValue([v(20)])
  vi.mocked(api.themes.videoJob).mockResolvedValue(idle)
  vi.mocked(api.themes.streamVideo).mockResolvedValue({ ...idle, state: 'fetching' })
  vi.mocked(api.themes.stopVideoStream).mockResolvedValue(undefined)
})
const idle: ThemeVideoJob = { state: 'idle', written: 0, total: 0, keep: false, error: null }
const stream = (id: number): string => `navimg://themestream/${id}`
afterEach(() => vi.clearAllMocks())

describe('ThemeVideoDialog', () => {
  it('fetches nothing and plays nothing on open, and leaves the music alone', async () => {
    const { unmount } = open()
    await screen.findByRole('combobox', { name: 'Version' })
    expect(screen.getByRole('dialog', { name: 'OP1 · Tank!' })).toBeTruthy()
    expect(document.querySelector('video')).toBeNull()
    expect(screen.getByText(/Nothing is fetched until you press Stream or Download/)).toBeTruthy()
    expect(api.themes.fetchVideos).not.toHaveBeenCalled()
    expect(api.themes.streamVideo).not.toHaveBeenCalled()
    expect(api.themes.saveVideo).not.toHaveBeenCalled()
    expect(m.toggle).not.toHaveBeenCalled()
    await expectNoAxeViolations(screen.getByRole('dialog'))
    unmount()
    expect(m.claim).toHaveBeenLastCalledWith(null)
  })

  it('streams the credit-free version on Stream, and pauses the music when it plays', async () => {
    const user = userEvent.setup()
    open()
    await user.click(await screen.findByRole('button', { name: 'Stream' }))
    expect(api.themes.streamVideo).toHaveBeenCalledWith(11)
    await waitFor(() => expect(player().src).toBe(stream(11)))
    fireEvent.play(player())
    expect(m.toggle).toHaveBeenCalledTimes(1)
  })

  it('does not start paused music', async () => {
    const user = userEvent.setup()
    m.musicPlaying = false
    open()
    await user.click(await screen.findByRole('button', { name: 'Stream' }))
    await waitFor(() => expect(player()).toBeTruthy())
    fireEvent.play(player())
    expect(m.toggle).not.toHaveBeenCalled()
  })

  it('changes version without fetching, and stops the stream it leaves', async () => {
    const user = userEvent.setup()
    open()
    await user.click(await screen.findByRole('button', { name: 'Stream' }))
    await waitFor(() => expect(player().src).toBe(stream(11)))
    await user.click(screen.getByRole('checkbox', { name: 'Prefer credit-free' }))
    expect(localStorage.getItem('themeVideo.creditless')).toBe('false')
    expect(document.querySelector('video')).toBeNull()
    expect(api.themes.stopVideoStream).toHaveBeenCalledWith(11)
    await user.selectOptions(screen.getByRole('combobox', { name: 'Version' }), '11')
    expect(document.querySelector('video')).toBeNull()
    expect(api.themes.streamVideo).toHaveBeenCalledTimes(1)
  })

  it('stops an unkept stream when the dialog closes', async () => {
    const user = userEvent.setup()
    const { unmount } = open()
    await user.click(await screen.findByRole('button', { name: 'Stream' }))
    await waitFor(() => expect(player()).toBeTruthy())
    unmount()
    expect(api.themes.stopVideoStream).toHaveBeenCalledWith(11)
  })

  it('looks the videos up only when asked', async () => {
    const user = userEvent.setup()
    rows = []
    open()
    expect(await screen.findByText('No videos are known for this song yet.')).toBeTruthy()
    expect(api.themes.fetchVideos).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Look up videos' }))
    expect(api.themes.fetchVideos).toHaveBeenCalledWith(1)
    await screen.findByRole('combobox', { name: 'Version' })
    expect(document.querySelector('video')).toBeNull()
  })

  it('reports a lookup that fails', async () => {
    const user = userEvent.setup()
    rows = []
    vi.mocked(api.themes.fetchVideos).mockRejectedValueOnce(new Error('AnimeThemes request failed (503)'))
    open()
    await user.click(await screen.findByRole('button', { name: 'Look up videos' }))
    expect(await screen.findByText(/503/)).toBeTruthy()
  })

  it('keeps a stream on Download without restarting it, then plays the copy next time', async () => {
    const user = userEvent.setup()
    open()
    await user.click(await screen.findByRole('button', { name: 'Stream' }))
    await waitFor(() => expect(player().src).toBe(stream(11)))
    const before = player()
    vi.mocked(api.themes.saveVideo).mockImplementation(async () => {
      rows = [rows[0], v(11, { creditless: true, filePath: 'audio/theme-videos/Tank [11].webm' })]
      return rows[1]
    })
    await user.click(screen.getByRole('button', { name: 'Download' }))
    expect(await screen.findByText('Downloaded.')).toBeTruthy()
    expect(api.themes.saveVideo).toHaveBeenCalledWith(11)
    expect(player()).toBe(before)
    expect(player().src).toBe(stream(11))

    await user.selectOptions(screen.getByRole('combobox', { name: 'Version' }), '10')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Version' }), '11')
    expect(player().src).toBe('navimg://audio/theme-videos/Tank%20%5B11%5D.webm')
  })

  it('downloads without streaming, and has the copy ready without playing it', async () => {
    const user = userEvent.setup()
    open()
    vi.mocked(api.themes.saveVideo).mockImplementation(async () => {
      rows = [rows[0], v(11, { creditless: true, filePath: 'audio/theme-videos/a.webm' })]
      return rows[1]
    })
    await user.click(await screen.findByRole('button', { name: 'Download' }))
    await screen.findByText('Downloaded.')
    expect(api.themes.streamVideo).not.toHaveBeenCalled()
    await waitFor(() => expect(player().src).toBe('navimg://audio/theme-videos/a.webm'))
    expect(player().autoplay).toBe(false)
  })

  it('plays a saved copy from disk on open', async () => {
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    expect(player().src).toBe('navimg://audio/theme-videos/a.webm')
    expect(api.themes.streamVideo).not.toHaveBeenCalled()
  })

  it('lets go of the file before deleting the saved copy, then waits for a press', async () => {
    const user = userEvent.setup()
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    vi.mocked(api.themes.removeSavedVideo).mockImplementation(async () => {
      expect(document.querySelector('video[src]')).toBeNull()
      rows = [v(11)]
    })
    await user.click(screen.getByRole('button', { name: 'Remove saved copy' }))
    await screen.findByRole('button', { name: 'Download' })
    expect(document.querySelector('video')).toBeNull()
    expect(api.themes.streamVideo).not.toHaveBeenCalled()
  })

  it('reports a stream that stops, and streams again only on a press', async () => {
    const user = userEvent.setup()
    open()
    await user.click(await screen.findByRole('button', { name: 'Stream' }))
    await waitFor(() => expect(player()).toBeTruthy())
    fireEvent.error(player())
    expect(await screen.findByText(/The stream stopped/)).toBeTruthy()
    expect(document.querySelector('video')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Stream' }))
    expect(api.themes.streamVideo).toHaveBeenCalledTimes(2)
  })

  it('waits for a press when a saved copy has gone missing', async () => {
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    // Deleted outside the app since the list was read: main now reports no copy.
    rows = [v(11)]
    fireEvent.error(player())
    await screen.findByRole('button', { name: 'Stream' })
    expect(document.querySelector('video')).toBeNull()
    expect(screen.queryByText(/could not be played/)).toBeNull()
    expect(api.themes.streamVideo).not.toHaveBeenCalled()
  })

  it('says so when the saved copy itself will not play, at the remembered volume', async () => {
    localStorage.setItem('video.playerPrefs', JSON.stringify({ volume: 0.2, muted: true }))
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    expect(player().volume).toBeCloseTo(0.2)
    expect(player().muted).toBe(true)
    fireEvent.error(player())
    expect(await screen.findByText('The saved copy could not be played.')).toBeTruthy()
  })

  it('closes on Escape, but leaves fullscreen first', async () => {
    const user = userEvent.setup()
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('combobox', { name: 'Version' })
    const exit = vi.fn(async () => undefined)
    Object.defineProperty(document, 'exitFullscreen', { value: exit, configurable: true })
    Object.defineProperty(document, 'fullscreenElement', { value: player(), configurable: true })
    await user.keyboard('{Escape}')
    expect(exit).toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
    Object.defineProperty(document, 'fullscreenElement', { value: null, configurable: true })
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('walks the songs with Previous and Next', async () => {
    const user = userEvent.setup()
    open()
    expect(screen.getByRole('button', { name: 'Previous video' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Next video' }))
    expect(screen.getByRole('dialog', { name: 'ED1 · The Real Folk Blues' })).toBeTruthy()
    await waitFor(() => expect(api.themes.videos).toHaveBeenLastCalledWith(2))
    expect(screen.getByRole('button', { name: 'Next video' })).toBeDisabled()
  })
})
