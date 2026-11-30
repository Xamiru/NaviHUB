import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ThemeVideo } from '@shared/types'
import { api } from '@/lib/api'
import ThemeVideoDialog from '@/components/ThemeVideoDialog'
import { expectNoAxeViolations } from './accessibility'

const m = vi.hoisted(() => ({ toggle: vi.fn(), claim: vi.fn(), musicPlaying: true }))
vi.mock('@/lib/api', () => ({
  api: {
    themes: { videos: vi.fn(), fetchVideos: vi.fn(), saveVideo: vi.fn(), removeSavedVideo: vi.fn() }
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
})
afterEach(() => vi.clearAllMocks())

describe('ThemeVideoDialog', () => {
  it('pauses the music, streams the credit-free version and releases the media keys', async () => {
    const { unmount } = open()
    await screen.findByRole('combobox', { name: 'Version' })
    expect(screen.getByRole('dialog', { name: 'OP1 · Tank!' })).toBeTruthy()
    expect(player().src).toBe('https://v.animethemes.moe/11.webm')
    expect(m.toggle).toHaveBeenCalledTimes(1)
    expect(api.themes.fetchVideos).not.toHaveBeenCalled()
    await expectNoAxeViolations(screen.getByRole('dialog'), { preload: false }) // jsdom never finishes a media preload
    unmount()
    expect(m.claim).toHaveBeenLastCalledWith(null)
  })

  it('does not start paused music', async () => {
    m.musicPlaying = false
    open()
    await screen.findByRole('combobox', { name: 'Version' })
    expect(m.toggle).not.toHaveBeenCalled()
  })

  it('remembers the credits preference and switches version', async () => {
    const user = userEvent.setup()
    open()
    await user.click(await screen.findByRole('checkbox', { name: 'Prefer credit-free' }))
    expect(player().src).toContain('/10.webm')
    expect(localStorage.getItem('themeVideo.creditless')).toBe('false')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Version' }), '11')
    expect(player().src).toContain('/11.webm')
  })

  it('looks the videos up when the song has none yet', async () => {
    rows = []
    open()
    await screen.findByRole('combobox', { name: 'Version' })
    expect(api.themes.fetchVideos).toHaveBeenCalledWith(1)
    expect(player().src).toContain('/20.webm')
  })

  it('says when there is no video, and offers a retry when the lookup fails', async () => {
    const user = userEvent.setup()
    rows = []
    vi.mocked(api.themes.fetchVideos).mockRejectedValueOnce(new Error('AnimeThemes request failed (503)'))
    open()
    expect(await screen.findByText(/503/)).toBeTruthy()
    vi.mocked(api.themes.fetchVideos).mockResolvedValue([])
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('AnimeThemes has no video for this song.')).toBeTruthy()
  })

  it('saves without restarting playback, then plays the copy next time', async () => {
    const user = userEvent.setup()
    open()
    await screen.findByRole('combobox', { name: 'Version' })
    const before = player()
    vi.mocked(api.themes.saveVideo).mockImplementation(async () => {
      rows = [rows[0], v(11, { creditless: true, filePath: 'audio/theme-videos/Tank [11].webm' })]
      return rows[1]
    })
    await user.click(screen.getByRole('button', { name: 'Save for offline' }))
    expect(await screen.findByText('Saved for offline.')).toBeTruthy()
    expect(api.themes.saveVideo).toHaveBeenCalledWith(11)
    expect(player()).toBe(before)
    expect(player().src).toContain('https://v.animethemes.moe/11.webm')

    await user.selectOptions(screen.getByRole('combobox', { name: 'Version' }), '10')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Version' }), '11')
    expect(player().src).toBe('navimg://audio/theme-videos/Tank%20%5B11%5D.webm')
  })

  it('lets go of the file before deleting the saved copy', async () => {
    const user = userEvent.setup()
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    vi.mocked(api.themes.removeSavedVideo).mockImplementation(async () => {
      expect(document.querySelector('video[src]')).toBeNull()
      rows = [v(11)]
    })
    await user.click(screen.getByRole('button', { name: 'Remove saved copy' }))
    await screen.findByRole('button', { name: 'Save for offline' })
    await waitFor(() => expect(player().src).toBe('https://v.animethemes.moe/11.webm'))
  })

  it('reports a stream that fails', async () => {
    const user = userEvent.setup()
    open()
    await screen.findByRole('combobox', { name: 'Version' })
    fireEvent.error(player())
    expect(screen.getByText(/could not be streamed/)).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    await waitFor(() => expect(player()?.src).toContain('/11.webm'))
  })

  it('retries from the saved copy when one exists by then, at the remembered volume', async () => {
    const user = userEvent.setup()
    localStorage.setItem('video.playerPrefs', JSON.stringify({ volume: 0.2, muted: true }))
    open()
    await screen.findByRole('combobox', { name: 'Version' })
    expect(player().volume).toBeCloseTo(0.2)
    vi.mocked(api.themes.saveVideo).mockImplementation(async () => {
      rows = [rows[0], v(11, { creditless: true, filePath: 'audio/theme-videos/a.webm' })]
      return rows[1]
    })
    await user.click(screen.getByRole('button', { name: 'Save for offline' }))
    await screen.findByText('Saved for offline.')
    fireEvent.error(player())
    // The stream failed, not the copy.
    expect(screen.getByText(/could not be streamed/)).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    await waitFor(() => expect(player().src).toBe('navimg://audio/theme-videos/a.webm'))
    expect(player().volume).toBeCloseTo(0.2)
    expect(player().muted).toBe(true)
  })

  it('streams after an unplayable saved copy is removed', async () => {
    const user = userEvent.setup()
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    fireEvent.error(player())
    expect(await screen.findByText('The saved copy could not be played.')).toBeTruthy()
    vi.mocked(api.themes.removeSavedVideo).mockImplementation(async () => {
      rows = [v(11)]
    })
    await user.click(screen.getByRole('button', { name: 'Remove saved copy' }))
    await waitFor(() => expect(player()?.src).toBe('https://v.animethemes.moe/11.webm'))
  })

  it('streams when a saved copy has gone missing, and reports one that is broken', async () => {
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    // Deleted outside the app since the list was read: main now reports no copy.
    rows = [v(11)]
    fireEvent.error(player())
    await waitFor(() => expect(player()?.src).toBe('https://v.animethemes.moe/11.webm'))
    expect(screen.queryByText(/could not be played/)).toBeNull()
  })

  it('moves on to another version when the failing one left the list', async () => {
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    rows = [v(12)]
    fireEvent.error(player())
    await waitFor(() => expect(player()?.src).toBe('https://v.animethemes.moe/12.webm'))
    expect(screen.queryByText(/could not be played/)).toBeNull()
  })

  it('says so when the saved copy itself will not play', async () => {
    rows = [v(11, { filePath: 'audio/theme-videos/a.webm' })]
    open()
    await screen.findByRole('button', { name: 'Remove saved copy' })
    fireEvent.error(player())
    expect(await screen.findByText('The saved copy could not be played.')).toBeTruthy()
  })

  it('closes on Escape, but leaves fullscreen first', async () => {
    const user = userEvent.setup()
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
