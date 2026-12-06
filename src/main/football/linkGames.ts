import { footballCoreName } from '@shared/football'
import type { FootballCompetitionKey } from '@shared/types'

// Links games from a source with no shared ids (Transfermarkt clubs, name-only datasets)
// to matches already in the archive. Pure: the archive pool is passed in.

export interface ArchiveMatch {
  id: number
  date: string
  homeTeamId: number
  awayTeamId: number
  homeName: string
  awayName: string
  homeScore: number | null
  awayScore: number | null
}

/** The fields linking needs from a source game; club ids are whatever the source keys clubs by. */
export interface LinkableGame {
  gameId: string
  competitionKey: FootballCompetitionKey
  seasonKey: string
  date: string
  homeClubId: string
  awayClubId: string
  homeName: string
  awayName: string
  homeGoals: number | null
  awayGoals: number | null
}

export function dayGap(a: string, b: string): number {
  return Math.abs(Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86_400_000
}

function dayNumber(date: string): number {
  return Math.round(Date.parse(`${date}T00:00:00Z`) / 86_400_000)
}

/** A season's archive matches by day, so a game looks up only the days around its own. */
class DayIndex {
  private readonly byDay = new Map<number, ArchiveMatch[]>()
  constructor(matches: ArchiveMatch[]) {
    for (const match of matches) {
      const day = dayNumber(match.date)
      const list = this.byDay.get(day) ?? []
      list.push(match)
      this.byDay.set(day, list)
    }
  }
  near(date: string, days: number): ArchiveMatch[] {
    const center = dayNumber(date)
    const out: ArchiveMatch[] = []
    for (let day = center - days; day <= center + days; day++) {
      const list = this.byDay.get(day)
      if (list) out.push(...list)
    }
    return out
  }
}

/**
 * Learns which archive team each source club is from games that line up on date and
 * score (a name match counts extra), then links each game to the archive match between
 * the two mapped teams within two days. Clubs never pinned stay unmapped, and one archive
 * team is claimed by at most one source club. With `allowReversed`, a match the archive
 * lists the other way round also links (reported in `swapped`); a caller that writes
 * home/away facts must handle that or leave it off.
 */
export function linkNamedGames(
  games: LinkableGame[],
  archive: (competitionKey: FootballCompetitionKey, seasonKey: string) => ArchiveMatch[],
  options: { allowReversed?: boolean } = {}
): { matchByGame: Map<string, number>; teamByClub: Map<string, number>; swapped: Set<string> } {
  const votes = new Map<string, Map<number, number>>()
  const vote = (clubId: string, teamId: number, weight: number) => {
    const byTeam = votes.get(clubId) ?? new Map<number, number>()
    byTeam.set(teamId, (byTeam.get(teamId) ?? 0) + weight)
    votes.set(clubId, byTeam)
  }
  const pools = new Map<string, DayIndex>()
  const pool = (game: LinkableGame): DayIndex => {
    const key = `${game.competitionKey}|${game.seasonKey}`
    let index = pools.get(key)
    if (!index) {
      index = new DayIndex(archive(game.competitionKey, game.seasonKey))
      pools.set(key, index)
    }
    return index
  }
  for (const game of games) {
    const candidates = pool(game).near(game.date, 1).filter((match) =>
      match.homeScore === game.homeGoals && match.awayScore === game.awayGoals
    )
    for (const match of candidates) {
      const homeName = footballCoreName(game.homeName, 'team') === footballCoreName(match.homeName, 'team') ? 4 : 0
      const awayName = footballCoreName(game.awayName, 'team') === footballCoreName(match.awayName, 'team') ? 4 : 0
      const weight = 1 / candidates.length
      vote(game.homeClubId, match.homeTeamId, weight + homeName)
      vote(game.awayClubId, match.awayTeamId, weight + awayName)
    }
  }
  const teamByClub = new Map<string, number>()
  const claimed = new Map<number, { clubId: string; score: number }>()
  for (const [clubId, byTeam] of votes) {
    const total = [...byTeam.values()].reduce((sum, value) => sum + value, 0)
    const [teamId, score] = [...byTeam].sort((a, b) => b[1] - a[1])[0]
    if (score < 2 || score / total < 0.6) continue
    const holder = claimed.get(teamId)
    if (holder && holder.score >= score) continue
    if (holder) teamByClub.delete(holder.clubId)
    claimed.set(teamId, { clubId, score })
    teamByClub.set(clubId, teamId)
  }
  const matchByGame = new Map<string, number>()
  const swapped = new Set<string>()
  const used = new Set<number>()
  for (const game of games) {
    const home = teamByClub.get(game.homeClubId)
    const away = teamByClub.get(game.awayClubId)
    if (home == null || away == null) continue
    const near = pool(game).near(game.date, 2).filter((match) => !used.has(match.id))
    const found = near.filter((match) => match.homeTeamId === home && match.awayTeamId === away)
    // A neutral-ground match (a cup semi-final or final) may be listed the other way round:
    // accepted only when the score agrees reversed.
    const reversed = found.length || !options.allowReversed ? [] : near.filter((match) =>
      match.homeTeamId === away && match.awayTeamId === home &&
      match.homeScore === game.awayGoals && match.awayScore === game.homeGoals)
    const pick = found.length === 1 ? found[0] : !found.length && reversed.length === 1 ? reversed[0] : null
    if (!pick) continue
    matchByGame.set(game.gameId, pick.id)
    if (pick !== found[0]) swapped.add(game.gameId)
    used.add(pick.id)
  }
  return { matchByGame, teamByClub, swapped }
}

/**
 * A game the score pass could not place because the sources disagree on how it was
 * settled (one has the 90-minute score, the other the extra-time result): the archive
 * match between the two mapped teams within two days, in either orientation.
 */
export function linkByTeams(
  game: LinkableGame,
  teamByClub: Map<string, number>,
  pool: ArchiveMatch[],
  used: Set<number>
): { matchId: number; swapped: boolean } | null {
  const home = teamByClub.get(game.homeClubId)
  const away = teamByClub.get(game.awayClubId)
  if (home == null || away == null) return null
  const near = pool.filter((match) => dayGap(match.date, game.date) <= 2 && !used.has(match.id))
  const same = near.filter((match) => match.homeTeamId === home && match.awayTeamId === away)
  const reversed = near.filter((match) => match.homeTeamId === away && match.awayTeamId === home)
  if (same.length === 1 && !reversed.length) return { matchId: same[0].id, swapped: false }
  if (reversed.length === 1 && !same.length) return { matchId: reversed[0].id, swapped: true }
  return null
}
