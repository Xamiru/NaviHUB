import { memo, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import PageStatus from '../components/PageStatus'
import FavoriteButton from '../components/FavoriteButton'
import { api } from '../lib/api'
import { qk } from '../lib/queryKeys'
import { usePersistedState } from '../lib/navState'
import { useIncrementalList } from '../lib/hooks'
import {
  FOOTBALL_COMPETITIONS,
  footballSeasonKeyFromRoute,
  formatFootballScore
} from '@shared/football'
import { footballTeamColors } from '@shared/footballIdentity'
import type { FootballMatchSummary } from '@shared/types'
import { FootballFlag, FootballHero, FootballStars, FootballTeamMark, footballClubMatchPath, footballClubSeasonPath } from '../components/football/FootballCommon'

type Filter = 'all' | 'unwatched'

const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const WEEKDAY = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'UTC' })

/** The club's result in a finished match, from its own side. */
function outcome(match: FootballMatchSummary, teamId: number): 'W' | 'D' | 'L' | null {
  // Extra time decides a cup tie: sources keep the 90-minute score apart from it.
  const home = match.homeExtraTime ?? match.homeScore
  const away = match.awayExtraTime ?? match.awayScore
  if (home == null || away == null) return null
  const own = match.home.id === teamId ? home : away
  const other = match.home.id === teamId ? away : home
  if (own !== other) return own > other ? 'W' : 'L'
  // A level score settled on penalties still counts as a draw in the record; the score shows the shoot-out.
  return 'D'
}

const OUTCOME_CLASS = {
  W: 'bg-signal-affirmative/20 text-signal-affirmative',
  D: 'bg-surface-raised text-ink-secondary',
  L: 'bg-signal-anomaly/20 text-signal-anomaly'
} as const

const ClubSeasonRow = memo(function ClubSeasonRow({
  match,
  number,
  teamId,
  hasFootage,
  isNext,
  onToggleWatched
}: {
  match: FootballMatchSummary
  number: number
  teamId: number
  hasFootage: boolean
  isNext: boolean
  onToggleWatched: (match: FootballMatchSummary) => void
}) {
  const home = match.home.id === teamId
  const opponent = home ? match.away : match.home
  const result = outcome(match, teamId)
  const date = new Date(`${match.matchDate}T12:00:00Z`)
  const valid = !Number.isNaN(date.getTime())
  return (
    <li className={`grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-line-subtle px-1 py-2.5 last:border-0 sm:px-3 ${isNext ? 'bg-signal-link/10' : ''}`}>
      <span className="text-right text-xs tabular-nums text-ink-muted">{number}</span>
      <Link to={footballClubMatchPath(match.id, teamId)} className="group grid min-w-0 grid-cols-[4.5rem_auto_1.5rem_minmax(0,1fr)_auto] items-center gap-3">
        <span className="tabular-nums">
          <span className="block text-sm text-ink">{valid ? DATE.format(date) : match.matchDate}</span>
          <span className="block text-xs text-ink-muted">{valid ? WEEKDAY.format(date) : ''}</span>
        </span>
        <FootballFlag competitionKey={match.competitionKey} />
        <span className="text-center text-xs font-semibold text-ink-muted" title={home ? 'Home' : 'Away'}>{home ? 'H' : 'A'}</span>
        <span className="flex min-w-0 items-center gap-2">
          <FootballTeamMark team={opponent} size="xs" />
          <span className="truncate font-medium text-ink group-hover:text-signal-link">{opponent.name}</span>
          {match.stageName && <span className="hidden truncate text-xs text-ink-muted md:inline">{match.stageName}</span>}
        </span>
        <span className="flex items-center gap-2">
          <span className="rounded bg-surface-raised px-2 py-0.5 text-sm font-semibold tabular-nums text-ink">{formatFootballScore(match)}</span>
          {result && <span className={`w-6 rounded text-center text-xs font-bold ${OUTCOME_CLASS[result]}`}>{result}</span>}
        </span>
      </Link>
      <span className="flex items-center justify-end gap-3">
        {match.rating != null && <FootballStars rating={match.rating} className="hidden text-xs sm:inline-flex" />}
        <span className={`text-xs ${hasFootage ? 'text-signal-link' : 'text-ink-muted/60'}`} title={hasFootage ? 'Full match attached' : 'No full match attached'}>
          {hasFootage ? 'Full match' : 'No footage'}
        </span>
        <button
          type="button"
          className={`flex h-7 w-7 items-center justify-center rounded-full border text-sm ${match.watchedAt ? 'border-signal-affirmative bg-signal-affirmative/15 text-signal-affirmative' : 'border-line-strong text-ink-muted hover:text-ink'}`}
          aria-pressed={!!match.watchedAt}
          aria-label={`${match.watchedAt ? 'Watched' : 'Not watched'}: ${match.home.name} vs ${match.away.name}`}
          title={match.watchedAt ? 'Watched. Press to clear.' : 'Mark watched'}
          onClick={() => onToggleWatched(match)}
        >
          {match.watchedAt ? '✓' : '○'}
        </button>
      </span>
    </li>
  )
})

export default function FootballClubSeasonPage() {
  const params = useParams()
  const teamId = Number(params.id)
  const seasonKey = footballSeasonKeyFromRoute(params.key ?? '')
  const qc = useQueryClient()
  const [filter, setFilter] = usePersistedState<Filter>('footballClubSeasonFilter', 'all')
  const { data, isLoading, isError } = useQuery({
    queryKey: qk.football.clubSeason(teamId, seasonKey),
    queryFn: () => api.football.clubSeason(teamId, seasonKey),
    enabled: Number.isInteger(teamId) && teamId > 0 && !!seasonKey
  })
  const shown = (data?.matches ?? []).filter((match) => filter === 'all' || !match.watchedAt)
  const list = useIncrementalList(shown, 96, `${teamId}:${seasonKey}:${filter}`)
  // Stable across renders so the memoized rows skip re-rendering on a refetch.
  const toggleWatched = useCallback(async (match: FootballMatchSummary) => {
    await api.football.updateJournal(match.id, { watchedAt: match.watchedAt ? null : new Date().toISOString() })
    await qc.invalidateQueries({ queryKey: qk.football.all })
  }, [qc])

  if (isLoading) return <PageStatus>Opening the season...</PageStatus>
  if (isError) return <PageStatus>Could not load this season.</PageStatus>
  if (!data) return <PageStatus>Club not found.</PageStatus>

  const team = data.team
  const numbers = new Map(data.matches.map((match, index) => [match.id, index + 1]))
  const footage = new Set(data.fullMatchIds)
  const seasonIndex = data.seasons.indexOf(seasonKey)
  const previous = seasonIndex > 0 ? data.seasons[seasonIndex - 1] : null
  const next = seasonIndex >= 0 && seasonIndex < data.seasons.length - 1 ? data.seasons[seasonIndex + 1] : null
  const total = data.matches.length
  const played = data.playedCount
  const percent = played ? Math.round((data.watchedCount / played) * 100) : 0
  const colors = footballTeamColors(team.name, team.colors)
  const competitionNames = data.competitionKeys
    .map((key) => FOOTBALL_COMPETITIONS.find((item) => item.key === key)?.name ?? key)
    .join(', ')
  // An English league season with no rows for a cup that was running then: the cup is
  // missing from the archive, not unplayed. engsoccerdata covers the cups to 2018/19 and
  // openfootball/england from 2019/20, both installed by Match history.
  const startYear = Number(seasonKey.slice(0, 4))
  const missingCups = data.competitionKeys.includes('premier-league')
    ? (['fa-cup', 'league-cup'] as const).filter((key) =>
        !data.competitionKeys.includes(key) &&
        startYear >= (FOOTBALL_COMPETITIONS.find((item) => item.key === key)?.startYear ?? 0))
    : []
  const shownUnwatched = data.matches.filter((match) => !match.watchedAt).length

  async function refresh() {
    await qc.invalidateQueries({ queryKey: qk.football.all })
  }
  async function follow() {
    await api.football.setFavorite('team', teamId, !team.favorite)
    await refresh()
  }
  const seasonLink = (key: string) => footballClubSeasonPath(teamId, key)

  return (
    <div>
      <FootballHero
        tint={`linear-gradient(90deg, ${colors.primary}33, transparent 70%)`}
        back={{ to: `/football/team/${teamId}`, label: team.name }}
      >
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <FootballTeamMark team={team} size="lg" />
          <div className="flex items-center gap-1">
            {previous
              ? <Link to={seasonLink(previous)} className="btn-ghost px-2" aria-label={`Previous season, ${previous}`}>‹</Link>
              : <span className="btn-ghost px-2 opacity-40" aria-hidden="true">‹</span>}
            <h1 className="px-2 text-3xl font-semibold tracking-tight text-ink">
              {team.name} <span className="tabular-nums">{seasonKey}</span>
            </h1>
            {next
              ? <Link to={seasonLink(next)} className="btn-ghost px-2" aria-label={`Next season, ${next}`}>›</Link>
              : <span className="btn-ghost px-2 opacity-40" aria-hidden="true">›</span>}
          </div>
          <span className="ml-auto flex flex-wrap items-center gap-2">
            <FavoriteButton active={team.favorite} onClick={follow} variant="pill" activeText="Following" inactiveText="Follow" activeLabel={`Stop following ${team.name}`} inactiveLabel={`Follow ${team.name}`} />
            {data.nextUnwatchedId != null && (
              <Link to={footballClubMatchPath(data.nextUnwatchedId, teamId)} className="btn-primary">
                Next unwatched: match {numbers.get(data.nextUnwatchedId)}
              </Link>
            )}
          </span>
        </div>
        <div className="mt-5 max-w-xl">
          <div className="flex justify-between text-xs text-ink-secondary">
            <span>{data.watchedCount} of {played} matches watched{played < total ? ` (${total - played} not played yet)` : ''}</span>
            <span className="tabular-nums">{percent}%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-raised" role="progressbar" aria-label="Season watched" aria-valuemin={0} aria-valuemax={played} aria-valuenow={data.watchedCount}>
            <div className="h-full rounded-full bg-signal-affirmative" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </FootballHero>

      <div className="mx-auto max-w-[1100px] px-6 py-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2" role="group" aria-label="Show matches">
            {(['all', 'unwatched'] as const).map((value) => (
              <button key={value} type="button" className={filter === value ? 'pill pill-active' : 'pill'} aria-pressed={filter === value} onClick={() => setFilter(value)}>
                {value === 'all' ? `All ${total}` : `Unwatched ${shownUnwatched}`}
              </button>
            ))}
          </div>
          {competitionNames && <p className="text-xs text-ink-muted">Competitions in the archive: {competitionNames}</p>}
        </div>
        {missingCups.length > 0 && (
          <p className="mb-3 text-xs text-ink-muted">
            {missingCups.map((key) => FOOTBALL_COMPETITIONS.find((item) => item.key === key)?.name).join(' and ')} matches are not in the archive for this season.{' '}
            An archive installed before the cups were added gets them from Continue setup on the Football setup page; a season
            openfootball has not published yet stays without them.
          </p>
        )}
        {shown.length ? (
          <ol className="card px-2">
            {list.visible.map((match) => (
              <ClubSeasonRow
                key={match.id}
                match={match}
                number={numbers.get(match.id) ?? 0}
                teamId={teamId}
                hasFootage={footage.has(match.id)}
                isNext={match.id === data.nextUnwatchedId}
                onToggleWatched={toggleWatched}
              />
            ))}
          </ol>
        ) : (
          <p className="border-y border-line-subtle py-5 text-sm text-ink-muted">
            {total ? 'Every match of this season is watched.' : 'No matches of this club are stored for this season.'}
          </p>
        )}
        <div ref={list.sentinelRef} />
      </div>
    </div>
  )
}
