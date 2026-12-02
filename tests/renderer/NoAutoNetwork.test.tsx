import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AchievementSetupDialog from '@/components/AchievementSetupDialog'
import SpotifyEntityDownloadDialog from '@/components/SpotifyEntityDownloadDialog'
import FranchisePage from '@/pages/FranchisePage'
import FranchisesPage from '@/pages/FranchisesPage'
import { FRANCHISES, franchiseArtUrls, franchiseCfg } from '@shared/franchises'

// Nothing reaches the network until the user presses a button.

const m = vi.hoisted(() => ({
  resolveSteam: vi.fn(),
  raConsoles: vi.fn(),
  raSearch: vi.fn(),
  heroMap: vi.fn(),
  ensureHeroes: vi.fn(),
  artMap: vi.fn(),
  ensureArt: vi.fn(),
  artStatus: vi.fn(),
  entityState: vi.fn(),
  findCandidates: vi.fn(),
  startInspection: vi.fn()
}))

vi.mock('@/lib/api', () => ({
  api: {
    achievements: {
      resolveSteam: m.resolveSteam,
      raConsoles: m.raConsoles,
      raSearch: m.raSearch,
      setupSteam: vi.fn(),
      setupRa: vi.fn()
    },
    franchise: {
      heroMap: m.heroMap,
      ensureHeroes: m.ensureHeroes,
      artMap: m.artMap,
      ensureArt: m.ensureArt,
      artStatus: m.artStatus
    },
    media: { list: async () => [] },
    settings: { all: async () => ({}), secretStorage: async () => ({}), set: vi.fn() },
    files: { pickImage: async () => null },
    music: {
      spotifyDetect: async () => ({ ok: true }),
      spotifyEntityState: m.entityState,
      spotifyInspectionStatus: async () => ({ running: false }),
      spotifyDownloadQueue: async () => [],
      downloadStatus: async () => null,
      spotifyFindEntityCandidates: m.findCandidates,
      spotifyStartEntityInspection: m.startInspection,
      spotifyCancelInspection: vi.fn()
    }
  }
}))
vi.mock('@/components/music/FranchiseMusic', () => ({ default: () => null }))

function renderWithQuery(ui: React.ReactNode, path = '/') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
    </QueryClientProvider>
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  m.artStatus.mockResolvedValue({ running: false, franchiseId: null, done: 0, total: 0 })
})

describe('Steam picker', () => {
  it('shows only the local link on open and searches Steam when Search Steam is pressed', async () => {
    const user = userEvent.setup()
    m.resolveSteam.mockImplementation(async (_id: number, localOnly?: boolean) =>
      localOnly
        ? [{ appid: '440', name: 'Local Game', coverUrl: null, exact: true }]
        : [
            { appid: '440', name: 'Local Game', coverUrl: null, exact: true },
            { appid: '570', name: 'Found Game', coverUrl: null, exact: false }
          ]
    )
    renderWithQuery(
      <AchievementSetupDialog mediaId={1} provider="steam" onClose={vi.fn()} onDone={vi.fn()} />
    )
    expect(await screen.findByText('Local Game')).toBeInTheDocument()
    expect(m.resolveSteam).toHaveBeenCalledTimes(1)
    expect(m.resolveSteam).toHaveBeenCalledWith(1, true)

    await user.click(screen.getByRole('button', { name: 'Search Steam' }))
    expect(await screen.findByText('Found Game')).toBeInTheDocument()
    expect(m.resolveSteam).toHaveBeenCalledWith(1)
  })
})

describe('RetroAchievements picker', () => {
  it('requests nothing until Load systems and Search are pressed', async () => {
    const user = userEvent.setup()
    m.raConsoles.mockResolvedValue([{ id: '3', name: 'SNES' }])
    m.raSearch.mockResolvedValue([])
    renderWithQuery(
      <AchievementSetupDialog mediaId={1} provider="ra" onClose={vi.fn()} onDone={vi.fn()} />
    )
    expect(m.raConsoles).not.toHaveBeenCalled()
    expect(m.raSearch).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Load systems' }))
    await user.selectOptions(await screen.findByRole('combobox', { name: 'System' }), '3')
    await user.type(screen.getByRole('textbox', { name: 'Game title' }), 'earthbound')
    // Typing alone never searches, even after the debounce window.
    await new Promise((resolve) => setTimeout(resolve, 600))
    expect(m.raSearch).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Search' }))
    await waitFor(() => expect(m.raSearch).toHaveBeenCalledWith('earthbound', '3'))
  })

  it('searches on Enter in the title field', async () => {
    const user = userEvent.setup()
    m.raConsoles.mockResolvedValue([{ id: '3', name: 'SNES' }])
    m.raSearch.mockResolvedValue([])
    renderWithQuery(
      <AchievementSetupDialog mediaId={1} provider="ra" onClose={vi.fn()} onDone={vi.fn()} />
    )
    await user.click(screen.getByRole('button', { name: 'Load systems' }))
    await user.selectOptions(await screen.findByRole('combobox', { name: 'System' }), '3')
    await user.type(screen.getByRole('textbox', { name: 'Game title' }), 'mother{Enter}')
    await waitFor(() => expect(m.raSearch).toHaveBeenCalledWith('mother', '3'))
  })
})

describe('Spotify entity download dialog', () => {
  it('waits for Find sources when no catalogue is saved', async () => {
    const user = userEvent.setup()
    m.entityState.mockResolvedValue({ state: 'empty', inspection: null, jobId: null, error: null })
    m.findCandidates.mockResolvedValue([])
    m.startInspection.mockRejectedValue(new Error('stop here'))
    renderWithQuery(
      <SpotifyEntityDownloadDialog kind="album" entityId={4} savedUrl={null} onClose={vi.fn()} />
    )
    const button = await screen.findByRole('button', { name: 'Find sources' })
    expect(m.findCandidates).not.toHaveBeenCalled()
    expect(m.startInspection).not.toHaveBeenCalled()

    await user.click(button)
    await waitFor(() => expect(m.findCandidates).toHaveBeenCalledTimes(1))
  })
})

describe('franchise artwork', () => {
  const cfg = franchiseCfg('mother')!
  const remote = cfg.heroUrl

  it('index page shows no remote hero and downloads only after the button', async () => {
    const user = userEvent.setup()
    m.heroMap.mockResolvedValue(Object.fromEntries(FRANCHISES.map((f) => [f.id, null])))
    m.ensureHeroes.mockResolvedValue({ started: false })
    const { container } = renderWithQuery(<FranchisesPage />)
    const button = await screen.findByRole('button', { name: 'Download artwork' })
    expect(m.ensureHeroes).not.toHaveBeenCalled()
    expect(container.querySelectorAll('img[src^="http"]')).toHaveLength(0)

    await user.click(button)
    expect(m.ensureHeroes).toHaveBeenCalledTimes(1)
  })

  it('index page offers no button once every hero is cached', async () => {
    m.heroMap.mockResolvedValue(Object.fromEntries(FRANCHISES.map((f) => [f.id, 'media/dl-x.jpg'])))
    renderWithQuery(<FranchisesPage />)
    await waitFor(() => expect(m.heroMap).toHaveBeenCalled())
    await screen.findAllByRole('link')
    expect(screen.queryByRole('button', { name: 'Download artwork' })).toBeNull()
    expect(m.ensureHeroes).not.toHaveBeenCalled()
  })

  it('detail page renders no remote art and downloads only after the button', async () => {
    const user = userEvent.setup()
    m.artMap.mockResolvedValue(Object.fromEntries(franchiseArtUrls(cfg).map((u) => [u, null])))
    m.ensureArt.mockResolvedValue({ started: false })
    const { container } = renderWithQuery(
      <Routes>
        <Route path="/franchises/:id" element={<FranchisePage />} />
      </Routes>,
      '/franchises/mother'
    )
    const button = await screen.findByRole('button', { name: 'Download artwork' })
    expect(m.ensureArt).not.toHaveBeenCalled()
    expect(container.querySelector(`img[src="${remote}"]`)).toBeNull()
    expect(container.querySelectorAll('img[src^="http"]')).toHaveLength(0)

    await user.click(button)
    expect(m.ensureArt).toHaveBeenCalledWith('mother')
  })
})
