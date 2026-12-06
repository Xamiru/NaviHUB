import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AchievementSetupDialog from '@/components/AchievementSetupDialog'
import { TrophyRow } from '@/components/TrophyDisplay'
import AchievementNameDialog from '@/components/AchievementNameDialog'
import GoldbergWizardDialog from '@/components/GoldbergWizardDialog'
import AchievementsSection from '@/components/AchievementsSection'
import AchievementsPage from '@/pages/AchievementsPage'
import ConfirmHost from '@/components/ConfirmHost'
import { api } from '@/lib/api'
import type {
  AchievementHealth,
  AchievementListPayload,
  AchievementRow,
  AchievementsOverview,
  AchievementUnlockEvent,
  GoldbergState,
  MediaDetail
} from '@shared/types'
import { expectNoAxeViolations } from './accessibility'

vi.mock('@/lib/api', () => ({
  api: {
    achievements: {
      raConsoles: vi.fn(async () => [{ id: '1', name: 'SNES' }]),
      raSearch: vi.fn(async () => []),
      setupRa: vi.fn(),
      setupSteam: vi.fn(),
      resolveSteam: vi.fn(async () => []),
      swapNames: vi.fn(async () => {}),
      goldbergState: vi.fn(),
      goldbergInstall: vi.fn(),
      goldbergRestore: vi.fn(),
      generateGoldberg: vi.fn(async () => null),
      list: vi.fn(),
      overview: vi.fn(),
      recent: vi.fn(async () => []),
      testPopup: vi.fn(async () => {}),
      health: vi.fn(),
      importEmu: vi.fn(),
      openGameFolder: vi.fn(async () => {}),
      createGroups: vi.fn(async () => [1]),
      renameGroup: vi.fn(async () => {}),
      deleteGroup: vi.fn(async () => {})
    },
    app: { openExternal: vi.fn(async () => {}) }
  }
}))

function renderWithQuery(ui: React.ReactNode) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  })
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>)
}

describe('achievement setup', () => {
  it('names the RetroAchievements search controls and passes an accessibility scan', async () => {
    const { container } = renderWithQuery(
      <AchievementSetupDialog
        mediaId={1}
        provider="ra"
        onClose={vi.fn()}
        onDone={vi.fn()}
      />
    )

    await userEvent.setup().click(screen.getByRole('button', { name: 'Load systems' }))
    expect(await screen.findByRole('combobox', { name: 'System' })).toBeInTheDocument()
    expect(await screen.findByRole('option', { name: 'SNES' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Game title' })).toBeDisabled()
    expect(screen.getByRole('textbox', { name: 'Or enter a RetroAchievements game id' }))
      .toBeInTheDocument()
    await expectNoAxeViolations(container)
  })
})

describe('achievement row actions', () => {
  it('keeps the manual toggle rendered at narrow widths', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(
      <ul>
        <TrophyRow
          busy={false}
          onToggle={onToggle}
          achievement={{
            id: 1,
            apiName: 'FIRST',
            name: 'First unlock',
            description: 'Finish the tutorial',
            hidden: false,
            iconPath: null,
            iconGrayPath: null,
            points: null,
            globalPct: 50,
            rarity: 'common',
            unlockedAt: null,
            unlockSource: null,
            nameStatus: 'ok',
            progress: null,
            groupId: null
          }}
        />
      </ul>
    )

    const button = screen.getByRole('button', { name: 'Mark earned' })
    expect(button).not.toHaveClass('hidden')
    await user.click(button)
    expect(onToggle).toHaveBeenCalledWith(true)
  })
})

function row(over: Partial<AchievementRow>): AchievementRow {
  return {
    id: 1,
    apiName: 'trophy_011',
    name: 'Pizza Chef',
    description: 'Discover the truth about the Pizza Chef.',
    hidden: false,
    iconPath: null,
    iconGrayPath: null,
    points: null,
    globalPct: 42.5,
    rarity: 'common',
    unlockedAt: null,
    unlockSource: null,
    nameStatus: 'ok',
    progress: null,
    groupId: null,
    ...over
  }
}

describe('achievement row corrections', () => {
  it('shows the emulator counter on a locked achievement only', () => {
    const { rerender } = render(
      <ul>
        <TrophyRow
          busy={false}
          onToggle={vi.fn()}
          achievement={row({ name: 'Heavy Lifter', progress: { current: 820, max: 2000 } })}
        />
      </ul>
    )
    const bar = screen.getByRole('progressbar', { name: 'Heavy Lifter progress' })
    expect(bar).toHaveAttribute('aria-valuenow', '820')
    expect(screen.getByText(/820\s\/\s2,000/)).toBeInTheDocument()
    rerender(
      <ul>
        <TrophyRow
          busy={false}
          onToggle={vi.fn()}
          achievement={row({
            name: 'Heavy Lifter',
            unlockedAt: '2026-09-29 10:00:00',
            unlockSource: 'manual',
            progress: { current: 820, max: 2000 }
          })}
        />
      </ul>
    )
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
    expect(screen.getByText(/marked by hand/)).toBeInTheDocument()
  })

  it('renders a named checkbox while picking several to mark earned', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <ul>
        <TrophyRow
          busy={false}
          onToggle={vi.fn()}
          selection={{ selected: false, onChange }}
          achievement={row({})}
        />
      </ul>
    )
    await user.click(screen.getByRole('checkbox', { name: 'Select Pizza Chef' }))
    expect(onChange).toHaveBeenCalledWith(true)
  })
})

describe('achievement name dialog', () => {
  it('swaps with the closest-percentage neighbour by default', async () => {
    const user = userEvent.setup()
    const onDone = vi.fn()
    const rows = [
      row({ id: 1, apiName: 'trophy_011', name: 'Pizza Chef', globalPct: 42.5 }),
      row({ id: 2, apiName: 'trophy_a', name: 'Far away', globalPct: 90 }),
      row({ id: 3, apiName: 'trophy_043', name: 'Keep Lou Safe', globalPct: 42.4 })
    ]
    const { container } = render(
      <AchievementNameDialog achievements={rows} onClose={vi.fn()} onDone={onDone} />
    )
    expect(screen.getByRole('dialog', { name: 'Fix an achievement name' })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /Swap its name with/ })).toHaveValue('3')
    await user.click(screen.getByRole('button', { name: 'Swap names' }))
    expect(api.achievements.swapNames).toHaveBeenCalledWith(1, 3)
    expect(onDone).toHaveBeenCalled()
    await expectNoAxeViolations(container)
  })
})

function goldberg(over: Partial<GoldbergState>): GoldbergState {
  return {
    gameDir: 'C:\\Games\\DS2',
    dllName: 'steam_api64.dll',
    emulator: 'goldberg',
    settingsDir: 'C:\\Games\\DS2\\steam_settings',
    list: 'missing',
    missing: 55,
    total: 55,
    canRestore: false,
    ...over
  }
}

describe('one-click Goldberg setup', () => {
  it('writes the list in one click when the game already runs Goldberg', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.goldbergState).mockResolvedValue(goldberg({}))
    vi.mocked(api.achievements.goldbergInstall).mockResolvedValue(
      goldberg({ list: 'complete', missing: 0, canRestore: true })
    )
    const { container } = renderWithQuery(<GoldbergWizardDialog mediaId={7} onClose={vi.fn()} />)
    await user.click(await screen.findByRole('button', { name: 'Write the achievement list' }))
    expect(api.achievements.goldbergInstall).toHaveBeenCalledWith(7)
    expect(await screen.findByRole('button', { name: 'Restore the original list' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Rewrite the list' })).toBeInTheDocument()
    await expectNoAxeViolations(container)
  })

  it('warns against replacing the DLL, with manual steps only behind a disclosure, when the crack is not Goldberg', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.goldbergState).mockResolvedValue(goldberg({ emulator: 'other' }))
    renderWithQuery(<GoldbergWizardDialog mediaId={7} onClose={vi.fn()} />)
    expect(await screen.findByText(/stops launching when that file is replaced/)).toBeInTheDocument()
    const steps = screen.getByText(/Only for a game with no protection/)
    expect(steps.closest('details')).not.toHaveAttribute('open')
    await user.click(steps)
    expect(screen.getByText('release/regular/x64')).toBeVisible()
    expect(screen.queryByRole('button', { name: /Write the achievement list|Choose/ })).not.toBeInTheDocument()
  })

  it('restores the original list only after confirming', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.goldbergState).mockResolvedValue(
      goldberg({ list: 'complete', missing: 0, canRestore: true })
    )
    vi.mocked(api.achievements.goldbergRestore).mockResolvedValue(goldberg({}))
    renderWithQuery(
      <>
        <GoldbergWizardDialog mediaId={7} onClose={vi.fn()} />
        <ConfirmHost />
      </>
    )
    await user.click(await screen.findByRole('button', { name: 'Restore the original list' }))
    expect(api.achievements.goldbergRestore).not.toHaveBeenCalled()
    await user.click(await screen.findByRole('button', { name: 'Restore original' }))
    expect(api.achievements.goldbergRestore).toHaveBeenCalledWith(7)
  })

  it('explains when there is no Steam DLL to work with', async () => {
    vi.mocked(api.achievements.goldbergState).mockResolvedValue(
      goldberg({ emulator: 'none', gameDir: null, dllName: null })
    )
    renderWithQuery(<GoldbergWizardDialog mediaId={7} onClose={vi.fn()} />)
    expect(await screen.findByText(/there is no list to write/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Write the achievement list/ })).not.toBeInTheDocument()
  })
})

function renderRouted(ui: React.ReactNode) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>
  )
}

describe('hidden achievement text', () => {
  it('stays hidden until asked for, and says so when there is nothing to show', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <ul>
        <TrophyRow
          busy={false}
          onToggle={vi.fn()}
          achievement={row({ name: 'Welcome Back', hidden: true, description: 'Arrived in Kamurocho.' })}
        />
      </ul>
    )
    expect(screen.queryByText('Arrived in Kamurocho.')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Show description/ }))
    expect(screen.getByText('Arrived in Kamurocho.')).toBeInTheDocument()

    rerender(
      <ul>
        <TrophyRow
          busy={false}
          onToggle={vi.fn()}
          achievement={row({ id: 2, name: 'Unknown', hidden: true, description: null })}
        />
      </ul>
    )
    expect(screen.queryByRole('button', { name: /Show description/ })).not.toBeInTheDocument()
  })

  it('words rarity as a share of players and leaves the provider to the header', () => {
    render(
      <ul>
        <TrophyRow busy={false} onToggle={vi.fn()} achievement={row({ globalPct: 4.2, rarity: 'rare' })} />
      </ul>
    )
    expect(screen.getByText('4.2% of players')).toBeInTheDocument()
    expect(screen.queryByText(/Steam/)).not.toBeInTheDocument()
  })
})

describe('achievements tab', () => {
  function payload(over: Partial<AchievementListPayload['tracking']> = {}): AchievementListPayload {
    return {
      eligible: true,
      tracking: { provider: 'steam', providerGameId: '1388590', schemaFetchedAt: '2026-10-03 12:00:00', schemaSource: 'community', ...over },
      summary: { unlocked: 1, total: 3, points: null },
      achievements: [
        row({ id: 1, name: 'Pizza Chef', unlockedAt: '2026-10-01 10:00:00', unlockSource: 'emu' }),
        row({ id: 2, name: 'Keep Lou Safe', description: 'Protect Lou.' }),
        row({ id: 3, name: 'Secret', hidden: true, description: null })
      ],
      groups: [],
      groupSuggestions: []
    }
  }
  const media = { id: 1, title: 'Yakuza 6' } as MediaDetail
  beforeEach(() => {
    vi.mocked(api.achievements.health).mockResolvedValue(health({}))
  })

  it('names the list source and asks for a re-fetch when names were rank-paired', async () => {
    vi.mocked(api.achievements.list).mockResolvedValue(payload())
    const { container } = renderRouted(<AchievementsSection m={media} />)
    expect(await screen.findByText(/Steam community page, names matched by rank/)).toBeInTheDocument()
    expect(screen.getByText(/Re-fetch the list to replace it/)).toBeInTheDocument()
    await expectNoAxeViolations(container)
  })

  it('says nothing more when the list is exact', async () => {
    vi.mocked(api.achievements.list).mockResolvedValue(payload({ schemaSource: 'public-api' }))
    renderRouted(<AchievementsSection m={media} />)
    expect(await screen.findByText(/exact list from Steam/)).toBeInTheDocument()
    expect(screen.queryByText(/Re-fetch the list to replace it/)).not.toBeInTheDocument()
  })

  it('searches the set and offers the hidden filter only when there are hidden rows', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(payload({ schemaSource: 'public-api' }))
    renderRouted(<AchievementsSection m={media} />)
    expect(await screen.findByRole('button', { name: /Hidden 1/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /In progress/ })).not.toBeInTheDocument()

    await user.type(screen.getByRole('searchbox', { name: 'Search achievements' }), 'lou')
    expect(screen.getByText('Keep Lou Safe')).toBeInTheDocument()
    expect(screen.queryByText('Pizza Chef')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Search achievements' }))
    await user.type(screen.getByRole('searchbox', { name: 'Search achievements' }), 'nothing like it')
    expect(screen.getByText(/No achievements match/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Show all achievements' }))
    expect(screen.getByText('Pizza Chef')).toBeInTheDocument()
  })
})

function health(over: Partial<AchievementHealth>): AchievementHealth {
  return {
    state: 'confirmed',
    reason: 'saving',
    headline: 'Achievements are being saved',
    detail: 'NaviHUB reads the GSE save file.',
    steps: [],
    primary: null,
    actions: ['readSaves', 'markSeveral', 'openFolder'],
    provider: 'steam',
    providerGameId: '2161700',
    total: 3,
    earned: 1,
    exeDir: 'D:\\Persona 3 Reload\\P3R\\Binaries\\Win64',
    gameDir: 'D:\\Persona 3 Reload\\P3R\\Binaries\\Win64',
    folderFiles: [],
    cracks: [],
    emulator: null,
    saveFiles: [],
    lastSession: null,
    lastUnlockAt: null,
    suggestion: null,
    report: 'NaviHUB achievement check: Persona 3 Reload',
    ...over
  }
}

describe('tracking check', () => {
  const media = { id: 1, title: 'Persona 3 Reload' } as MediaDetail
  const tracked: AchievementListPayload = {
    eligible: true,
    tracking: { provider: 'steam', providerGameId: '2161700', schemaFetchedAt: '2026-12-02 12:00:00', schemaSource: 'public-api' },
    summary: { unlocked: 0, total: 2, points: null },
    achievements: [row({ id: 1, name: 'First' }), row({ id: 2, name: 'Second' })],
    groups: [],
    groupSuggestions: []
  }
  beforeEach(() => {
    vi.mocked(api.achievements.health).mockResolvedValue(health({}))
  })

  it('opens by itself when the release saves nothing, with the steps and the report', async () => {
    const user = userEvent.setup()
    // user-event installs its own clipboard stub; spy on it.
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')
    vi.mocked(api.achievements.list).mockResolvedValue(tracked)
    vi.mocked(api.achievements.health).mockResolvedValue(
      health({
        state: 'cannot-record',
        reason: 'no-steam-emulator',
        headline: 'This release does not save achievements',
        detail: 'voices38 is in the game folder.',
        steps: ['Add a Steam emulator yourself.'],
        primary: 'emulatorReleases',
        actions: ['emulatorReleases', 'openFolder', 'markSeveral'],
        cracks: [{ id: 'voices38', label: 'voices38', platform: 'none', readable: false, file: 'D:\\x\\voices38.dll', note: 'Saves no achievements.' }]
      })
    )
    const { container } = renderRouted(<AchievementsSection m={media} />)
    const panel = await screen.findByRole('region', { name: 'This release does not save achievements' })
    expect(within(panel).getByText('Add a Steam emulator yourself.')).toBeInTheDocument()
    await user.click(within(panel).getByRole('button', { name: 'Open gbe_fork releases' }))
    expect(api.app.openExternal).toHaveBeenCalledWith(expect.stringContaining('gbe_fork'))
    await user.click(within(panel).getByRole('button', { name: 'Copy report' }))
    expect(writeText).toHaveBeenCalledWith('NaviHUB achievement check: Persona 3 Reload')
    expect(screen.getByRole('button', { name: /This release does not save achievements/ })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    await expectNoAxeViolations(container)
  })

  it('stays closed when saving works, and opens from the status line', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(tracked)
    vi.mocked(api.achievements.health).mockResolvedValue(health({}))
    renderRouted(<AchievementsSection m={media} />)
    const status = await screen.findByRole('button', { name: /Achievements are being saved/ })
    expect(screen.queryByRole('region', { name: 'Achievements are being saved' })).not.toBeInTheDocument()
    await user.click(status)
    expect(screen.getByRole('region', { name: 'Achievements are being saved' })).toBeInTheDocument()
  })

  it('writes a missing list in one click', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(tracked)
    vi.mocked(api.achievements.health).mockResolvedValue(
      health({
        state: 'cannot-record',
        reason: 'list-missing',
        headline: 'Achievements are being thrown away',
        primary: 'writeList',
        actions: ['writeList', 'markSeveral', 'openFolder'],
        emulator: goldberg({ list: 'missing' })
      })
    )
    vi.mocked(api.achievements.goldbergInstall).mockResolvedValue(goldberg({ list: 'complete', missing: 0 }))
    renderRouted(<AchievementsSection m={media} />)
    await user.click(await screen.findByRole('button', { name: 'Write the achievement list' }))
    expect(api.achievements.goldbergInstall).toHaveBeenCalledWith(1)
  })

  it('offers name fixing only for rank-paired lists', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(tracked)
    renderRouted(<AchievementsSection m={media} />)
    await user.click(await screen.findByRole('button', { name: 'More' }))
    expect(screen.getByRole('menuitem', { name: 'Change linked game' })).toBeInTheDocument()
    expect(screen.queryByRole('menuitem', { name: 'Fix achievement names' })).not.toBeInTheDocument()
  })

  it('suggests the app id found in the game folder when setting up', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue({ ...tracked, tracking: null })
    vi.mocked(api.achievements.health).mockResolvedValue(
      health({
        state: 'untracked',
        reason: 'not-tracked',
        headline: 'Not tracked yet',
        detail: 'Pick the game’s Steam entry to get its achievement list.',
        primary: 'setup',
        actions: ['setup'],
        provider: null,
        providerGameId: null,
        suggestion: { provider: 'steam', gameId: '2161700', why: 'From steam_appid.txt' }
      })
    )
    renderRouted(<AchievementsSection m={media} />)
    expect(await screen.findByText(/Found app id 2161700/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Track with Steam' }))
    expect(screen.getByRole('textbox', { name: 'Or enter a Steam app id' })).toHaveValue('2161700')
  })
})

describe('DLC sections', () => {
  const media = { id: 5, title: 'The Witcher 3' } as MediaDetail
  const base = [
    row({ id: 1, apiName: 'SHRIEKER', name: 'Shrieker', unlockedAt: '2026-10-01 10:00:00', unlockSource: 'emu' }),
    row({ id: 2, apiName: 'WOODLAND_SPIRIT', name: 'Woodland Spirit' })
  ]
  const ep1 = [
    row({ id: 3, apiName: 'EP1_1', name: "I'm Not Kissing That" }),
    row({ id: 4, apiName: 'EP1_2', name: 'Let the Good Times Roll!' })
  ]
  const tracked = (over: Partial<AchievementListPayload>): AchievementListPayload => ({
    eligible: true,
    tracking: { provider: 'steam', providerGameId: '292030', schemaFetchedAt: '2026-12-03 10:00:00', schemaSource: 'public-api' },
    summary: { unlocked: 1, total: 4, points: null },
    achievements: [...base, ...ep1],
    groups: [],
    groupSuggestions: [],
    ...over
  })
  beforeEach(() => {
    localStorage.clear()
    vi.mocked(api.achievements.health).mockResolvedValue(health({}))
  })

  it('offers the suggested run for naming and creates the section', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(
      tracked({
        groupSuggestions: [{ key: 'EP1', achievementIds: [3, 4], sample: ["I'm Not Kissing That", 'Let the Good Times Roll!'] }]
      })
    )
    const { container } = renderRouted(<AchievementsSection m={media} />)
    const card = await screen.findByRole('region', { name: 'These look like DLC achievements' })
    await user.type(within(card).getByRole('textbox', { name: /2 achievements starting with EP1_/ }), 'Hearts of Stone')
    await user.click(within(card).getByRole('button', { name: 'Create section' }))
    expect(api.achievements.createGroups).toHaveBeenCalledWith(5, [
      { name: 'Hearts of Stone', achievementIds: [3, 4] }
    ])
    await expectNoAxeViolations(container)
  })

  it('remembers Not DLC for the same suggestion', async () => {
    const user = userEvent.setup()
    const payload = tracked({ groupSuggestions: [{ key: 'EP1', achievementIds: [3, 4], sample: ['x'] }] })
    vi.mocked(api.achievements.list).mockResolvedValue(payload)
    const { unmount } = renderRouted(<AchievementsSection m={media} />)
    await user.click(await screen.findByRole('button', { name: 'Not DLC' }))
    expect(screen.queryByRole('region', { name: 'These look like DLC achievements' })).not.toBeInTheDocument()
    unmount()
    renderRouted(<AchievementsSection m={media} />)
    await screen.findByText('Shrieker')
    expect(screen.queryByRole('region', { name: 'These look like DLC achievements' })).not.toBeInTheDocument()
  })

  it('shows the base game and each DLC as sections with their own progress, and ungroups after confirming', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(
      tracked({
        achievements: [...base, ...ep1.map((a) => ({ ...a, groupId: 7 }))],
        groups: [{ id: 7, name: 'Hearts of Stone', total: 2, unlocked: 0 }]
      })
    )
    renderRouted(
      <>
        <AchievementsSection m={media} />
        <ConfirmHost />
      </>
    )
    const dlc = await screen.findByRole('region', { name: 'Hearts of Stone' })
    expect(within(dlc).getByText("I'm Not Kissing That")).toBeInTheDocument()
    expect(within(dlc).getByText('0 / 2')).toBeInTheDocument()
    const baseSection = screen.getByRole('region', { name: 'Base game' })
    expect(within(baseSection).getByText('1 / 2')).toBeInTheDocument()
    expect(within(baseSection).queryByText("I'm Not Kissing That")).not.toBeInTheDocument()

    await user.click(within(dlc).getByRole('button', { name: 'Ungroup Hearts of Stone' }))
    expect(api.achievements.deleteGroup).not.toHaveBeenCalled()
    await user.click(await screen.findByRole('button', { name: 'Ungroup' }))
    expect(api.achievements.deleteGroup).toHaveBeenCalledWith(7)
  })

  it('starts each pick empty, so ticks made to group are never marked earned', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(tracked({}))
    renderRouted(<AchievementsSection m={media} />)
    await user.click(await screen.findByRole('button', { name: 'More' }))
    await user.click(screen.getByRole('menuitem', { name: 'Group as DLC…' }))
    await user.click(screen.getByRole('checkbox', { name: "Select I'm Not Kissing That" }))
    await user.click(screen.getByRole('button', { name: 'More' }))
    await user.click(screen.getByRole('menuitem', { name: 'Mark several earned' }))
    const picker = screen.getByRole('region', { name: 'Mark several earned' })
    expect(within(picker).getByText('0 selected.')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: "Select I'm Not Kissing That" })).not.toBeChecked()
  })

  it('does not offer the suggestion again after the last section is ungrouped', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(
      tracked({
        achievements: [...base, ...ep1.map((a) => ({ ...a, groupId: 7 }))],
        groups: [{ id: 7, name: 'Hearts of Stone', total: 2, unlocked: 0 }]
      })
    )
    const view = renderRouted(
      <>
        <AchievementsSection m={media} />
        <ConfirmHost />
      </>
    )
    await user.click(await screen.findByRole('button', { name: 'Ungroup Hearts of Stone' }))
    await user.click(await screen.findByRole('button', { name: 'Ungroup' }))
    expect(api.achievements.deleteGroup).toHaveBeenCalledWith(7)
    view.unmount()
    vi.mocked(api.achievements.list).mockResolvedValue(
      tracked({ groupSuggestions: [{ key: 'EP1', achievementIds: [3, 4], sample: ['x'] }] })
    )
    renderRouted(<AchievementsSection m={media} />)
    await screen.findByText('Shrieker')
    expect(screen.queryByRole('region', { name: 'These look like DLC achievements' })).not.toBeInTheDocument()
  })

  it('keeps the section named while it is being renamed', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(
      tracked({
        achievements: [...base, ...ep1.map((a) => ({ ...a, groupId: 7 }))],
        groups: [{ id: 7, name: 'Hearts of Stone', total: 2, unlocked: 0 }]
      })
    )
    renderRouted(<AchievementsSection m={media} />)
    await user.click(await screen.findByRole('button', { name: 'Rename Hearts of Stone' }))
    expect(screen.getByRole('region', { name: 'Hearts of Stone' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.getByRole('button', { name: 'Rename Hearts of Stone' })).toHaveFocus()
  })

  it('groups a hand-picked selection under a typed name', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.list).mockResolvedValue(tracked({}))
    renderRouted(<AchievementsSection m={media} />)
    await user.click(await screen.findByRole('button', { name: 'More' }))
    await user.click(screen.getByRole('menuitem', { name: 'Group as DLC…' }))
    const picker = screen.getByRole('region', { name: 'Group as DLC' })
    await user.click(screen.getByRole('checkbox', { name: "Select I'm Not Kissing That" }))
    // Earned achievements can be grouped too.
    expect(screen.getByRole('checkbox', { name: 'Select Shrieker' })).toBeEnabled()
    await user.type(within(picker).getByRole('textbox', { name: 'DLC name' }), 'Hearts of Stone')
    await user.click(within(picker).getByRole('button', { name: 'Group 1' }))
    expect(api.achievements.createGroups).toHaveBeenCalledWith(5, [
      { name: 'Hearts of Stone', achievementIds: [3] }
    ])
  })
})

describe('achievement archive', () => {
  function unlock(over: Partial<AchievementUnlockEvent>): AchievementUnlockEvent {
    return {
      seq: 0,
      achievementId: 1,
      mediaId: 1,
      mediaTitle: 'Yakuza 6',
      mediaType: 'game',
      name: 'Welcome Back',
      description: null,
      iconPath: null,
      rarity: 'ultra-rare',
      globalPct: 1.4,
      points: null,
      unlockedAt: '2026-10-01 10:00:00',
      ...over
    }
  }
  const overview: AchievementsOverview = {
    recent: [unlock({}), unlock({ achievementId: 2, name: 'Second' }), unlock({ achievementId: 3, name: 'Third' })],
    rarest: [unlock({})],
    games: [
      { mediaId: 1, title: 'Alpha', mediaType: 'game', coverPath: null, provider: 'steam', unlocked: 10, total: 10, lastUnlockedAt: '2026-01-01 10:00:00' },
      { mediaId: 2, title: 'Beta', mediaType: 'game', coverPath: null, provider: 'steam', unlocked: 1, total: 100, lastUnlockedAt: '2026-10-01 10:00:00' }
    ],
    totals: { unlocked: 11, total: 110, games: 2 }
  }

  it('averages completion per game, counts perfect sets and sorts by last unlock', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.overview).mockResolvedValue(overview)
    const { container } = renderRouted(<AchievementsPage />)
    // (100% + 1%) / 2, not 11 / 110.
    expect(await screen.findByRole('img', { name: '51% average completion' })).toBeInTheDocument()
    expect(screen.getByText('Perfect games').previousSibling).toHaveTextContent('1')
    expect(screen.getByText('1.4% of players')).toBeInTheDocument()

    const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles()).toEqual(expect.arrayContaining(['Alpha', 'Beta']))
    expect(titles().indexOf('Alpha')).toBeLessThan(titles().indexOf('Beta'))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Sort' }), 'recent')
    expect(titles().indexOf('Beta')).toBeLessThan(titles().indexOf('Alpha'))
    await expectNoAxeViolations(container)
  })

  it('opens the full unlock history on request', async () => {
    const user = userEvent.setup()
    vi.mocked(api.achievements.overview).mockResolvedValue(overview)
    vi.mocked(api.achievements.recent).mockResolvedValue(overview.recent)
    renderRouted(<AchievementsPage />)
    await user.click(await screen.findByRole('button', { name: 'Show full history' }))
    expect(api.achievements.recent).toHaveBeenCalledWith(5000)
    const history = await screen.findByText(/3 unlocks/)
    expect(within(history.closest('div')!).getAllByRole('listitem')).toHaveLength(3)
  })
})
