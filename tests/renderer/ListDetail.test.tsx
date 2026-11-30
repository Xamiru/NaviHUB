import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ListDetailPage from '../../src/renderer/src/pages/ListDetailPage'
import { expectNoAxeViolations } from './accessibility'
import type { ListDetail, ListEntry, MediaSummary, MediaType } from '../../src/shared/types'

function media(id: number, title: string, mediaType: MediaType, extra: Partial<MediaSummary> = {}): MediaSummary {
  return {
    id,
    mediaType,
    title,
    titleOriginal: null,
    synopsis: null,
    coverPath: `media/${id}.jpg`,
    releaseDate: null,
    totalUnits: null,
    status: null,
    score: null,
    progress: 0,
    rewatchCount: 0,
    favorite: false,
    metadata: null,
    createdAt: '',
    updatedAt: '',
    ...extra
  }
}

function mediaEntry(itemId: number, m: MediaSummary, note: string | null = null): ListEntry {
  return {
    itemId,
    sortOrder: itemId,
    note,
    entityId: m.id,
    name: m.title,
    subtitle: m.mediaType,
    imagePath: m.coverPath,
    mediaType: m.mediaType,
    media: m,
    appearsIn: null
  }
}

const base = { description: 'My favourites', createdAt: '', updatedAt: '' }
const lists: Record<number, ListDetail> = {
  1: {
    ...base,
    id: 1,
    title: 'Best of everything',
    kind: 'media',
    ranked: true,
    items: [
      mediaEntry(
        11,
        media(101, 'Alpha Anime', 'anime', {
          releaseDate: '2001-04-01',
          status: 'Completed',
          score: 9,
          metadata: { averageScore: 84 }
        }),
        'The one that started it'
      ),
      mediaEntry(12, media(102, 'Beta Game', 'game', { status: 'Playing', score: 7 })),
      mediaEntry(13, media(103, 'Gamma Anime', 'anime', { synopsis: 'A quiet story.' })),
      mediaEntry(14, media(104, 'Delta Game', 'game'))
    ]
  },
  2: {
    ...base,
    id: 2,
    title: 'Favourite characters',
    kind: 'character',
    ranked: false,
    items: [
      {
        itemId: 21,
        sortOrder: 0,
        note: null,
        entityId: 201,
        name: 'Hero',
        subtitle: null,
        imagePath: null,
        mediaType: null,
        media: null,
        appearsIn: { id: 101, title: 'Alpha Anime', mediaType: 'anime' }
      }
    ]
  },
  3: { ...base, id: 3, title: 'Fresh list', kind: 'media', ranked: false, items: [] }
}

const reorder = vi.fn(async () => undefined)
vi.mock('../../src/renderer/src/lib/api', () => ({
  api: {
    lists: {
      get: async (id: number) => lists[id] ?? null,
      reorder: (...args: unknown[]) => reorder(...(args as [])),
      addItem: async (listId: number, entityId: number) => {
        const l = lists[listId]
        l.items = [...l.items, mediaEntry(90 + l.items.length, media(entityId, 'Picked Title', 'anime'))]
        return 1
      },
      removeItem: async () => undefined,
      updateItem: async () => undefined,
      remove: async () => undefined
    },
    settings: { all: async () => ({}) },
    search: {
      global: async () => ({
        media: [{ id: 501, title: 'Picked Title', coverPath: null, mediaType: 'anime' }],
        people: [],
        characters: [],
        companies: []
      })
    }
  }
}))

function renderList(id: number) {
  return render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter initialEntries={[`/lists/${id}`]}>
        <Routes>
          <Route path="/lists/:id" element={<ListDetailPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

beforeEach(() => {
  localStorage.clear()
  reorder.mockClear()
})

describe('ListDetailPage', () => {
  it('opens a ranked list as a showcase, with editing behind Arrange', async () => {
    const user = userEvent.setup()
    const { container } = renderList(1)
    expect(await screen.findByRole('heading', { level: 1, name: 'Best of everything' })).toBeInTheDocument()

    // View mode: no handles, note boxes or picker.
    expect(screen.queryByRole('button', { name: 'Move item' })).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'Note' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Add to list' })).not.toBeInTheDocument()

    // Ranked lists open in Detailed: the podium, the note as text, the stats.
    const podium = screen.getByRole('list', { name: 'Top three' })
    expect(within(podium).getByText('Alpha Anime')).toBeInTheDocument()
    expect(within(podium).getAllByText('Rank', { exact: false })).toHaveLength(3)
    expect(screen.getByText('The one that started it')).toBeInTheDocument()
    expect(screen.getByText('1/4')).toBeInTheDocument()
    expect(screen.getByText('completed · 25%')).toBeInTheDocument()
    expect(screen.getByText('★ 8')).toBeInTheDocument()
    await expectNoAxeViolations(container)

    await user.click(screen.getByRole('button', { name: 'Arrange' }))
    expect(screen.getAllByRole('button', { name: 'Move item' })).toHaveLength(4)
    expect(screen.getAllByRole('textbox', { name: 'Note' })).toHaveLength(4)
    await expectNoAxeViolations(container)

    // Typing a position moves the row through the shared reorder.
    const pos = screen.getByRole('textbox', { name: 'Position of Delta Game' })
    await user.clear(pos)
    await user.type(pos, '1{Enter}')
    await waitFor(() => expect(reorder).toHaveBeenCalledWith(1, [14, 11, 12, 13]))

    // Page state is per history entry, and every test's MemoryRouter entry
    // shares one key — leave arrange mode so the next test starts in view mode.
    await user.click(screen.getByRole('button', { name: 'Done' }))
  })

  it('remembers the chosen view across lists and filters by type without renumbering', async () => {
    const user = userEvent.setup()
    const { container, unmount } = renderList(1)
    await screen.findByRole('heading', { level: 1, name: 'Best of everything' })

    await user.click(screen.getByRole('button', { name: 'Compact' }))
    const table = screen.getByRole('table')
    expect(within(table).getAllByRole('row')).toHaveLength(5)
    await expectNoAxeViolations(container)

    await user.click(screen.getByRole('button', { name: 'Game' }))
    const rows = within(screen.getByRole('table')).getAllByRole('row').slice(1)
    // Beta Game and Delta Game keep their full-list ranks, 2 and 4.
    expect(rows.map((r) => within(r).getAllByRole('cell')[0].textContent)).toEqual(['2', '4'])
    expect(screen.getByText('0/2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Grid' }))
    expect(screen.getByRole('link', { name: /Beta Game/ })).toBeInTheDocument()
    await expectNoAxeViolations(container)
    unmount()

    renderList(2)
    await screen.findByRole('heading', { level: 1, name: 'Favourite characters' })
    expect(screen.getByRole('button', { name: 'Grid' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('shows where a character comes from', async () => {
    renderList(2)
    await screen.findByRole('heading', { level: 1, name: 'Favourite characters' })
    await userEvent.setup().click(screen.getByRole('button', { name: 'Detailed' }))
    expect(screen.getByRole('link', { name: 'Alpha Anime' })).toHaveAttribute('href', '/anime/101')
    expect(screen.getByText('from', { exact: false })).toBeInTheDocument()
  })

  it('opens an empty list with the Add panel showing', async () => {
    const { container } = renderList(3)
    await screen.findByRole('heading', { level: 1, name: 'Fresh list' })
    expect(screen.getByRole('region', { name: 'Add to list' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Arrange' })).not.toBeInTheDocument()
    await expectNoAxeViolations(container)
  })

  it('keeps the Add panel open after the first add to an empty list', async () => {
    const user = userEvent.setup()
    renderList(3)
    await screen.findByRole('heading', { level: 1, name: 'Fresh list' })
    await user.type(screen.getByRole('combobox'), 'Pick')
    await user.click(await screen.findByRole('option', { name: /Picked Title/ }))
    expect(await screen.findByRole('link', { name: /Picked Title/ })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Add to list' })).toBeInTheDocument()
  })
})
