import { act, render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { AchievementHealth, GameLaunchStatus } from '../../src/shared/types'

// After a play session, a tracked game whose achievements are not being saved
// gets one toast per reason (useGameSession's tracking nudge).

const { sessionStatus, health, toast } = vi.hoisted(() => ({
  sessionStatus: vi.fn(),
  health: vi.fn(),
  toast: vi.fn()
}))

vi.mock('../../src/renderer/src/lib/api', () => ({
  api: {
    games: { sessionStatus: () => sessionStatus() },
    achievements: { health: (id: number) => health(id) }
  }
}))
vi.mock('../../src/renderer/src/lib/toast', () => ({ toast: (...a: unknown[]) => toast(...a) }))

import { useGameSession } from '../../src/renderer/src/lib/useGameSession'

function Probe() {
  useGameSession()
  return null
}

const ended = (id: string): GameLaunchStatus => ({
  id,
  state: 'ended',
  mediaId: 9,
  mediaType: 'game',
  title: 'Persona 3 Reload',
  startedAt: '2026-12-02 15:22:57',
  elapsedSec: 500,
  durationSec: 500,
  discarded: false,
  progressDelta: 0,
  message: null,
  shotsPending: false,
  screenshotCount: 0
})

const verdict = (over: Partial<AchievementHealth>): Partial<AchievementHealth> => ({
  state: 'cannot-record',
  reason: 'list-missing',
  headline: 'Achievements are being thrown away',
  provider: 'steam',
  ...over
})

async function playSession(id: string): Promise<void> {
  sessionStatus.mockResolvedValue(ended(id))
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const view = render(
    <QueryClientProvider client={client}>
      <Probe />
    </QueryClientProvider>
  )
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0)
  })
  await act(async () => {
    await vi.advanceTimersByTimeAsync(20_000)
  })
  view.unmount()
}

describe('after-session tracking nudge', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    localStorage.clear()
    toast.mockClear()
  })
  afterEach(() => vi.useRealTimers())

  it('warns once per reason, linking to the tracking check', async () => {
    health.mockResolvedValue(verdict({}))
    await playSession('s1')
    const nudges = () => toast.mock.calls.filter((c) => c[1] === 'warning')
    expect(nudges()).toHaveLength(1)
    expect(nudges()[0][0]).toBe('Persona 3 Reload: Achievements are being thrown away')
    expect(nudges()[0][2]).toEqual({ label: 'Open tracking check', route: '/games/9?tab=achievements' })

    await playSession('s2')
    expect(nudges()).toHaveLength(1)
  })

  it('stays quiet when saving works or the game is not tracked, and re-arms after a healthy check', async () => {
    health.mockResolvedValue(verdict({ state: 'confirmed', reason: 'saving' }))
    await playSession('s3')
    health.mockResolvedValue(verdict({ state: 'untracked', reason: 'not-tracked', provider: null }))
    await playSession('s4')
    expect(toast.mock.calls.filter((c) => c[1] === 'warning')).toHaveLength(0)

    localStorage.setItem('achievements.nudge.9', 'list-missing')
    health.mockResolvedValue(verdict({ state: 'unproven', reason: 'waiting' }))
    await playSession('s5')
    expect(localStorage.getItem('achievements.nudge.9')).toBeNull()
  })
})
