import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import FootballMatchPage from '@/pages/FootballMatchPage'
import FootballClubSeasonPage from '@/pages/FootballClubSeasonPage'
import type {
  FootballClubSeason,
  FootballMatchDetail,
  FootballMatchSummary,
  FootballMedia,
  FootballTeamSummary
} from '@shared/types'
import { expectNoAxeViolations } from './accessibility'

const apiMock = vi.hoisted(() => ({
  football: {
    match: vi.fn(),
    clubSeason: vi.fn(),
    updateJournal: vi.fn(async () => undefined),
    saveJournal: vi.fn(async () => undefined),
    setFavorite: vi.fn(async () => undefined),
    saveMedia: vi.fn(async () => ({})),
    pickMediaFile: vi.fn(async () => null),
    openExternalLink: vi.fn(async () => undefined),
    competitionLogos: vi.fn(async () => ({}))
  },
  video: { openExternal: vi.fn() },
  lists: { all: vi.fn(async () => []), addItem: vi.fn(), removeItem: vi.fn() }
}))

vi.mock('@/lib/api', () => ({ api: apiMock }))

const club = (id: number, name: string, favorite = false): FootballTeamSummary => ({
  id, name, shortName: null, country: 'England', isNational: false, imagePath: null,
  colors: { primary: '#da291c', secondary: '#ffffff' }, favorite
})
const united = club(1, 'Manchester United', true)
const bolton = club(2, 'Bolton Wanderers')
const arsenal = club(3, 'Arsenal')

function summary(id: number, home: FootballTeamSummary, away: FootballTeamSummary, date: string, extra: Partial<FootballMatchSummary> = {}): FootballMatchSummary {
  return {
    id, seasonId: 10, competitionId: 1, competitionKey: 'premier-league', competitionName: 'Premier League',
    seasonLabel: '2003/04', seasonKey: '2003/04', stageId: null, stageName: null, home, away, kickoffAt: null,
    matchDate: date, round: null, status: 'finished', homeScore: 1, awayScore: 0, homeExtraTime: null,
    awayExtraTime: null, homePenalties: null, awayPenalties: null, favorite: false, watchedAt: null,
    rating: null, eventCoverage: 'not_supplied', conflicted: false, ...extra
  }
}

function detail(extra: Partial<FootballMatchDetail> = {}): FootballMatchDetail {
  return {
    ...summary(102, arsenal, united, '2003-09-21', { homeScore: 0, awayScore: 0 }),
    homeHalftime: null, awayHalftime: null, aggregateHome: null, aggregateAway: null, awarded: false,
    venue: null, city: null, attendance: null, referee: null, homeFormation: null, awayFormation: null,
    homeManager: null, awayManager: null, lineupCoverage: 'not_supplied', lineups: [], events: [],
    note: 'Saved note', media: [], externalLinks: [], sources: [], tableBefore: null, ...extra
  }
}

const season: FootballClubSeason = {
  team: united,
  seasonKey: '2003/04',
  matches: [
    summary(101, united, bolton, '2003-08-16', { watchedAt: '2026-12-01T20:00:00.000Z', rating: 4 }),
    summary(102, arsenal, united, '2003-09-21', { homeScore: 0, awayScore: 0 }),
    summary(103, united, arsenal, '2004-03-28')
  ],
  playedCount: 3,
  watchedCount: 1,
  nextUnwatchedId: 102,
  fullMatchIds: [102],
  seasons: ['2002/03', '2003/04', '2004/05'],
  competitionKeys: ['premier-league']
}

function renderAt(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/football/match/:id" element={<FootballMatchPage />} />
          <Route path="/football/team/:id/season/:key" element={<FootballClubSeasonPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  apiMock.football.clubSeason.mockResolvedValue(season)
})

describe('Football match watch loop', () => {
  it('keeps an unsaved note when the match is favourited and refetched', async () => {
    let current = detail()
    apiMock.football.match.mockImplementation(async () => current)
    apiMock.football.setFavorite.mockImplementation(async () => {
      current = { ...current, favorite: true }
    })
    const user = userEvent.setup()
    renderAt('/football/match/102')
    const note = await screen.findByRole('textbox', { name: 'Note' })
    expect((note as HTMLTextAreaElement).value).toBe('Saved note')
    await user.clear(note)
    await user.type(note, 'Draft in progress')
    await user.click(screen.getByRole('button', { name: 'Add to favorites' }))
    await waitFor(() => expect(screen.getByRole('button', { name: 'Remove from favorites' })).toBeTruthy())
    expect((screen.getByRole('textbox', { name: 'Note' }) as HTMLTextAreaElement).value).toBe('Draft in progress')
  })

  it('marks watched in one press without touching the rating or note', async () => {
    apiMock.football.match.mockResolvedValue(detail())
    const user = userEvent.setup()
    renderAt('/football/match/102?club=1')
    await user.click(await screen.findByRole('button', { name: 'Mark watched' }))
    expect(apiMock.football.updateJournal).toHaveBeenCalledWith(102, { watchedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/) })
    expect(apiMock.football.saveJournal).not.toHaveBeenCalled()
  })

  it('attaches a pasted full-match link to this match in place', async () => {
    apiMock.football.match.mockResolvedValue(detail())
    const user = userEvent.setup()
    renderAt('/football/match/102')
    await user.click(await screen.findByRole('button', { name: 'Add full match' }))
    const form = screen.getByRole('form', { name: 'Add full match' })
    await user.type(within(form).getByLabelText('Link to the full match'), 'https://footballia.eu/matches/arsenal-manchester-united')
    await user.click(within(form).getByRole('button', { name: 'Save' }))
    expect(apiMock.football.saveMedia).toHaveBeenCalledWith({
      title: 'Arsenal v Manchester United, 21 Sept 2003',
      kind: 'fullMatch',
      localPath: null,
      url: 'https://footballia.eu/matches/arsenal-manchester-united',
      note: null,
      links: [{ entityKind: 'match', entityId: 102 }]
    })
  })

  it('names the site of attached footage and steps through the club season', async () => {
    const media: FootballMedia = {
      id: 7, title: 'Full match', kind: 'fullMatch', localPath: null, url: 'https://footballia.eu/matches/x',
      note: null, links: [], createdAt: '', updatedAt: ''
    }
    apiMock.football.match.mockResolvedValue(detail({ media: [media] }))
    const user = userEvent.setup()
    const { container } = renderAt('/football/match/102?club=1')
    await user.click(await screen.findByRole('button', { name: 'Watch on Footballia' }))
    expect(apiMock.football.openExternalLink).toHaveBeenCalledWith('website', 'https://footballia.eu/matches/x')
    expect((await screen.findByRole('link', { name: 'Previous match' })).getAttribute('href')).toBe('/football/match/101?club=1')
    expect(screen.getByRole('link', { name: 'Next match' }).getAttribute('href')).toBe('/football/match/103?club=1')
    expect(screen.getByText('Match 2 of 3')).toBeTruthy()
    await expectNoAxeViolations(container)
  })

  it('saves an unsaved note before Next leaves the match', async () => {
    apiMock.football.match.mockResolvedValue(detail())
    const user = userEvent.setup()
    renderAt('/football/match/102?club=1')
    const note = await screen.findByRole('textbox', { name: 'Note' })
    await user.clear(note)
    await user.type(note, 'Scholes ran the midfield')
    await user.click(await screen.findByRole('link', { name: 'Next match' }))
    expect(apiMock.football.updateJournal).toHaveBeenCalledWith(102, { note: 'Scholes ran the midfield' })
    await waitFor(() => expect(apiMock.football.match).toHaveBeenCalledWith(103))
  })

  it('shows a penalty shoot-out even when no other events are stored', async () => {
    apiMock.football.match.mockResolvedValue(detail({
      eventCoverage: 'partial',
      events: [{
        id: 1, type: 'shootout', teamId: 3, person: null, relatedPerson: null, minute: null, extraMinute: null,
        detail: 'Scored', ownGoal: false, penalty: false, scoreHome: null, scoreAway: null, sortOrder: 1
      } as FootballMatchDetail['events'][number]]
    }))
    renderAt('/football/match/102')
    expect(await screen.findByText('Penalty shoot-out')).toBeTruthy()
  })

  it('shows a short name a source could not match, and a 0-0 as goalless whatever the coverage', async () => {
    const event = (id: number, type: string, minute: number, extra: Partial<FootballMatchDetail['events'][number]>) => ({
      id, type, teamId: 1, person: null, relatedPerson: null, minute, extraMinute: null, detail: null, ownGoal: false,
      penalty: false, scoreHome: null, scoreAway: null, sortOrder: id, source: 'schochastics', personName: null,
      relatedPersonName: null, ...extra
    })
    apiMock.football.match.mockResolvedValue(detail({
      homeScore: 1, awayScore: 0,
      events: [
        event(1, 'goal', 30, { personName: null, person: { id: 5, name: 'Ryan Giggs', role: 'player', nationality: null, imagePath: null, favorite: false, enrichmentState: 'not_requested', quizPack: false } }),
        event(2, 'card', 40, { detail: 'Yellow card', personName: 'Neville G.' }),
        event(3, 'substitution', 60, { personName: 'Butt N.', relatedPersonName: 'Fletcher D.' })
      ]
    }))
    const first = renderAt('/football/match/102')
    expect(await screen.findByText('Neville G.')).toBeTruthy()
    expect(screen.getByText('Fletcher D.')).toBeTruthy()
    expect(screen.getByText(/Off Butt N\./)).toBeTruthy()
    first.unmount()

    apiMock.football.match.mockResolvedValue(detail({ eventCoverage: 'not_supplied' }))
    renderAt('/football/match/102')
    expect(await screen.findByText('Goalless. No goals to show.')).toBeTruthy()
  })
})

describe('Football club season', () => {
  it('lists the season in order with watched marks, a next-unwatched jump and a filter', async () => {
    const user = userEvent.setup()
    const { container } = renderAt('/football/team/1/season/2003-04')
    expect(await screen.findByRole('heading', { name: /Manchester United 2003\/04/ })).toBeTruthy()
    expect(apiMock.football.clubSeason).toHaveBeenCalledWith(1, '2003/04')
    expect(screen.getByText('1 of 3 matches watched')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Next unwatched: match 2' }).getAttribute('href')).toBe('/football/match/102?club=1')
    expect(screen.getByRole('link', { name: 'Previous season, 2002/03' }).getAttribute('href')).toBe('/football/team/1/season/2002-03')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    await expectNoAxeViolations(container)

    await user.click(screen.getByRole('button', { name: 'Unwatched 2' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: 'Not watched: Arsenal vs Manchester United' }))
    expect(apiMock.football.updateJournal).toHaveBeenCalledWith(102, { watchedAt: expect.any(String) })
  })
})
