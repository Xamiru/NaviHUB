import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ThemeSongEntry, ThemeSongFilter } from '@shared/types'

const { list } = vi.hoisted(() => ({ list: vi.fn() }))

vi.mock('@/lib/api', () => ({
  api: {
    settings: { all: async () => ({}) },
    tags: { list: async () => [] },
    media: { facets: async () => null },
    themes: {
      list: (filter: ThemeSongFilter) => list(filter),
      counts: async () => ({
        total: 3,
        playable: 3,
        favorites: 0,
        savedVideos: 2,
        savedVideoBytes: 52_428_800
      }),
      setFavorite: vi.fn()
    }
  }
}))
vi.mock('@/lib/player', () => ({
  usePlayerControls: () => ({ playQueue: vi.fn(), toggle: vi.fn(), claimMediaSession: vi.fn() }),
  usePlayer: () => ({ current: null, isPlaying: false })
}))

import ThemeSongsPage from '@/pages/ThemeSongsPage'

const song = (themeId: number, title: string, videoSaved: boolean): ThemeSongEntry => ({
  themeId,
  slug: 'OP1',
  type: 'OP',
  title,
  audioUrl: 'https://x/a.ogg',
  audioPath: null,
  favorite: false,
  videoSaved,
  mediaId: 1,
  animeTitle: 'Cowboy Bebop',
  coverPath: null,
  status: null,
  artists: []
})

function open() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <ThemeSongsPage />
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('Saved videos on the Songs page', () => {
  beforeEach(() => {
    list.mockReset()
    list.mockImplementation(async (filter: ThemeSongFilter) =>
      filter.videoSavedOnly
        ? [song(1, 'Tank!', true)]
        : [song(1, 'Tank!', true), song(2, 'Real Folk Blues', false)]
    )
  })

  it('counts the saved videos and their size in the header', async () => {
    open()
    expect(await screen.findByText(/2 saved videos · 50(\.0)? MiB/)).toBeInTheDocument()
  })

  it('marks the songs whose video is saved', async () => {
    open()
    expect(
      await screen.findByRole('button', { name: 'Watch the saved video of Tank!' })
    ).toHaveTextContent('Saved')
    expect(
      screen.getByRole('button', { name: 'Watch the video of Real Folk Blues' })
    ).not.toHaveTextContent('Saved')
  })

  it('narrows to songs with a saved video, and clears from its chip', async () => {
    const user = userEvent.setup()
    open()
    await screen.findByText('Real Folk Blues')
    await user.click(screen.getByRole('button', { name: /Saved videos/ }))
    await waitFor(() => expect(screen.queryByText('Real Folk Blues')).not.toBeInTheDocument())
    expect(list).toHaveBeenLastCalledWith(expect.objectContaining({ videoSavedOnly: true }))
    expect(screen.getByRole('button', { name: /Saved videos/, pressed: true })).toBeInTheDocument()
    const chips = screen.getByRole('button', { name: 'Clear all' }).parentElement!
    await user.click(within(chips).getByRole('button', { name: /Saved videos/ }))
    expect(await screen.findByText('Real Folk Blues')).toBeInTheDocument()
  })
})
