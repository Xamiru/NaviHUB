import { getSqlite } from '../db/connection'
import * as repo from '../repos/footballRepo'
import type { FootballCompetitionKey } from '@shared/types'
import { linkByTeams, linkNamedGames, type ArchiveMatch } from './linkGames'
import { archiveMatches } from './transfermarkt'
import {
  clubPeopleAround,
  peopleByClub,
  resolveIncidentName,
  resolveScorerIdentities,
  type DetailIncident,
  type GoalGame,
  type IncidentGame,
  type LinkedGoal,
  type ScorerIdentities,
  type ScorerPerson
} from './matchDetail'
import { normalizeFootballName } from '@shared/football'

// Writes the name-only match-detail overlay (schochastics/football-data) onto archive
// matches. It never touches another source's events: goals go only to matches with no
// goal events from elsewhere, and only when their count per team equals the archive
// score; cards and substitutions only to matches with none from elsewhere. Its own rows
// carry football_event.source = 'schochastics' and are the only rows it deletes.

export const MATCH_DETAIL_SOURCE = 'schochastics'
const SOURCE_URL = 'https://github.com/schochastics/football-data'

export interface MatchDetailResult {
  goalGames: number
  goalGamesLinked: number
  matchesWithGoals: number
  goals: number
  people: number
  incidentGames: number
  incidentGamesLinked: number
  matchesWithIncidents: number
  incidents: number
  namesUnresolved: number
  /** Matches whose earlier overlay goals were removed because they no longer square. */
  goalsRemoved: number
}

interface MatchFacts {
  id: number
  date: string
  home: number
  away: number
  homeScore: number | null
  awayScore: number | null
  homeExtra: number | null
  awayExtra: number | null
  conflicted: number
  foreignGoals: number
  foreignIncidents: number
}

interface PlannedGoal {
  player: string
  /** The team the goal counted for. */
  teamId: number
  opponentId: number
  minute: number | null
  extraMinute: number | null
  ownGoal: boolean
  goalKey: string
}

interface PlannedMatch {
  facts: MatchFacts
  competitionKey: FootballCompetitionKey
  seasonKey: string
  goals: PlannedGoal[]
  /** The extra-time result to fill when the archive has only the 90-minute score. */
  fillExtra: [number, number] | null
}

function matchFacts(matchId: number): MatchFacts | null {
  return (repo.cachedStatement(`
    SELECT m.id, m.match_date AS date, m.home_team_id AS home, m.away_team_id AS away,
      m.home_score AS homeScore, m.away_score AS awayScore,
      m.home_extra_time AS homeExtra, m.away_extra_time AS awayExtra, m.conflicted,
      (SELECT COUNT(*) FROM football_event e WHERE e.match_id=m.id AND e.type='goal'
        AND (e.source IS NULL OR e.source<>'${MATCH_DETAIL_SOURCE}')) AS foreignGoals,
      (SELECT COUNT(*) FROM football_event e WHERE e.match_id=m.id AND e.type IN ('card','substitution')
        AND (e.source IS NULL OR e.source<>'${MATCH_DETAIL_SOURCE}')) AS foreignIncidents
    FROM football_match m WHERE m.id=?
  `).get(matchId) as MatchFacts | undefined) ?? null
}

function minuteOf(value: { minute: number | null; extraMinute: number | null }): number {
  return (value.minute ?? 0) + (value.extraMinute ?? 0) / 100
}

function groupBy<T>(items: T[], key: (item: T) => string): Map<string, T[]> {
  const out = new Map<string, T[]>()
  for (const item of items) {
    const list = out.get(key(item)) ?? []
    list.push(item)
    out.set(key(item), list)
  }
  return out
}

/**
 * Links each competition's games to archive matches: first by score (learning clubs),
 * then, for a game the source settled in extra time, by the two clubs alone (the archive
 * may hold only the 90-minute score).
 */
async function linkGames<T extends GoalGame | IncidentGame>(
  games: T[],
  archive: (competitionKey: FootballCompetitionKey, seasonKey: string) => ArchiveMatch[],
  between: (message: string) => Promise<void>
): Promise<Array<{ game: T; matchId: number; swapped: boolean }>> {
  const out: Array<{ game: T; matchId: number; swapped: boolean }> = []
  // One provider spells a club the same way in every file, so clubs learned in one
  // competition place another competition's extra-time games too.
  const clubs = new Map<string, number>()
  const pending: T[] = []
  const used = new Set<number>()
  for (const [competitionKey, list] of groupBy(games, (game) => game.competitionKey)) {
    // Each competition links in one go; yield between them so main stays responsive.
    await between(`Linking ${competitionKey}`)
    const { matchByGame, teamByClub, swapped } = linkNamedGames(list, archive, { allowReversed: true })
    for (const [club, teamId] of teamByClub) clubs.set(club, teamId)
    for (const game of list) {
      const matchId = matchByGame.get(game.gameId)
      if (matchId != null) {
        used.add(matchId)
        out.push({ game, matchId, swapped: swapped.has(game.gameId) })
      } else if (game.decided === 'extraTime') pending.push(game)
    }
  }
  const pools = new Map<string, ArchiveMatch[]>()
  for (const game of pending) {
    const poolKey = `${game.competitionKey}|${game.seasonKey}`
    if (!pools.has(poolKey)) pools.set(poolKey, archive(game.competitionKey, game.seasonKey))
    const byTeams = linkByTeams(game, clubs, pools.get(poolKey)!, used)
    if (!byTeams) continue
    used.add(byTeams.matchId)
    out.push({ game, matchId: byTeams.matchId, swapped: byTeams.swapped })
  }
  return out
}

/** Goals per team, or null when the source's goals cannot be squared with the archive score. */
function planGoals(game: GoalGame, facts: MatchFacts, swapped: boolean): { goals: PlannedGoal[]; fillExtra: [number, number] | null } | null {
  if (facts.conflicted || facts.foreignGoals > 0) return null
  if (facts.homeScore == null || facts.awayScore == null) return null
  const goals: PlannedGoal[] = game.goals.map((goal, index) => {
    const home = (goal.side === 'home') !== swapped
    return {
      player: goal.player,
      teamId: home ? facts.home : facts.away,
      opponentId: home ? facts.away : facts.home,
      minute: goal.minute,
      extraMinute: goal.extraMinute,
      ownGoal: false,
      goalKey: `${game.gameId}#${index}`
    }
  })
  const count = (list: PlannedGoal[], teamId: number) => list.filter((goal) => goal.teamId === teamId).length
  const targetHome = facts.homeExtra ?? facts.homeScore
  const targetAway = facts.awayExtra ?? facts.awayScore
  if (count(goals, facts.home) === targetHome && count(goals, facts.away) === targetAway) return { goals, fillExtra: null }
  // The archive has the 90-minute score of a game the source settled in extra time.
  if (game.decided === 'extraTime' && facts.homeExtra == null && facts.awayExtra == null) {
    const regular = goals.filter((goal) => (goal.minute ?? 0) <= 90)
    if (count(regular, facts.home) === facts.homeScore && count(regular, facts.away) === facts.awayScore) {
      return { goals, fillExtra: [count(goals, facts.home), count(goals, facts.away)] }
    }
  }
  return null
}

function incidentDetail(incident: DetailIncident): { type: 'card' | 'substitution'; detail: string | null } {
  if (incident.kind === 'substitution') return { type: 'substitution', detail: null }
  if (incident.kind === 'red') return { type: 'card', detail: 'Red card' }
  if (incident.kind === 'secondYellow') return { type: 'card', detail: 'Second yellow' }
  return { type: 'card', detail: 'Yellow card' }
}

/**
 * Attaches scorers (all eight competitions) and cards and substitutions (four leagues,
 * 2000/01-2011/12) to archive matches. `between` runs between competition seasons, so the
 * caller can report progress, yield and honour pause or cancel; each season commits alone.
 */
export async function applyMatchDetail(
  goalGames: GoalGame[],
  incidentGames: IncidentGame[],
  between: (message: string, done: number, total: number) => Promise<void>,
  archive: (competitionKey: FootballCompetitionKey, seasonKey: string) => ArchiveMatch[] = archiveMatches
): Promise<MatchDetailResult> {
  const db = getSqlite()
  const result: MatchDetailResult = {
    goalGames: goalGames.length,
    goalGamesLinked: 0,
    matchesWithGoals: 0,
    goals: 0,
    people: 0,
    incidentGames: incidentGames.length,
    incidentGamesLinked: 0,
    matchesWithIncidents: 0,
    incidents: 0,
    namesUnresolved: 0,
    goalsRemoved: 0
  }

  // Goals: link, then keep only what squares with the archive.
  const planned = new Map<number, PlannedMatch>()
  const linkedGoals = await linkGames(goalGames, archive, (message) => between(message, 0, 0))
  result.goalGamesLinked = linkedGoals.length
  for (const [index, { game, matchId, swapped }] of linkedGoals.entries()) {
    if (index % 2000 === 1999) await between('Checking scores', 0, 0)
    const facts = matchFacts(matchId)
    if (!facts) continue
    const plan = planGoals(game, facts, swapped)
    if (!plan) continue
    planned.set(matchId, { facts, competitionKey: game.competitionKey, seasonKey: game.seasonKey, ...plan })
  }

  // Cards, substitutions and the explicit own goals that mark goals above.
  const linkedIncidents = await linkGames(incidentGames, archive, (message) => between(message, 0, 0))
  result.incidentGamesLinked = linkedIncidents.length
  const incidentPlans: Array<{ facts: MatchFacts; game: IncidentGame; swapped: boolean }> = []
  for (const { game, matchId, swapped } of linkedIncidents) {
    const facts = matchFacts(matchId)
    if (!facts) continue
    const goals = planned.get(matchId)?.goals
    if (goals) {
      for (const incident of game.incidents.filter((item) => item.kind === 'ownGoal')) {
        const beneficiary = (incident.side === 'home') !== swapped ? facts.home : facts.away
        const goal = goals.find((item) => !item.ownGoal && item.teamId === beneficiary &&
          Math.abs(minuteOf(item) - minuteOf(incident)) <= 1.5)
        if (goal) goal.ownGoal = true
      }
    }
    if (!facts.conflicted && facts.foreignIncidents === 0 && game.incidents.some((item) => item.kind !== 'ownGoal')) {
      incidentPlans.push({ facts, game, swapped })
    }
  }

  // Identity over every goal at once; an own goal counts at the scorer's own club.
  const identityInput: LinkedGoal[] = []
  for (const match of planned.values()) {
    for (const goal of match.goals) {
      identityInput.push({
        goalKey: goal.goalKey,
        player: goal.player,
        teamId: goal.ownGoal ? goal.opponentId : goal.teamId,
        opponentId: goal.ownGoal ? goal.teamId : goal.opponentId,
        date: match.facts.date
      })
    }
  }
  // Identity is decided per name, so names go in batches with a yield between them.
  const byName = groupBy(identityInput, (goal) => normalizeFootballName(goal.player))
  const identities: ScorerIdentities = { personByGoal: new Map(), people: new Map(), clubByGoal: new Map() }
  const names = [...byName.values()]
  for (let start = 0; start < names.length; start += 1500) {
    await between('Matching scorers to players', 0, 0)
    const part = resolveScorerIdentities(names.slice(start, start + 1500).flat())
    for (const [key, value] of part.personByGoal) identities.personByGoal.set(key, value)
    for (const [key, value] of part.people) identities.people.set(key, value)
    for (const [key, value] of part.clubByGoal) identities.clubByGoal.set(key, value)
  }
  const clubIndex = peopleByClub(identities)

  const personIds = new Map<string, number>()
  const ownSourcePerson = (id: number): boolean => !!repo.cachedStatement(`
    SELECT 1 FROM football_source_ref WHERE entity_kind='person' AND entity_id=? AND source='${MATCH_DETAIL_SOURCE}'
  `).get(id)
  const ownSourceKey = (id: number): string | null => (repo.cachedStatement(`
    SELECT external_id FROM football_source_ref WHERE entity_kind='person' AND entity_id=? AND source='${MATCH_DETAIL_SOURCE}'
  `).get(id) as { external_id: string } | undefined)?.external_id ?? null
  const personFor = (person: ScorerPerson, teamId: number, date: string): number => {
    const known = personIds.get(person.key)
    if (known != null) return known
    const ref = repo.cachedStatement(`
      SELECT entity_id AS id FROM football_source_ref WHERE entity_kind='person' AND source='${MATCH_DETAIL_SOURCE}' AND external_id=?
    `).get(person.key) as { id: number } | undefined
    let id = ref?.id
    if (id == null) {
      // Join a person another source already has at this club (Transfermarkt, StatsBomb),
      // never one this source created: its own splits were decided by the identity pass.
      // A person another source owns is found again this way on every run, so only people
      // this source creates carry its source ref (and are excluded here).
      const nearby = repo.sameTeamPersonIds(person.normalized, teamId, date)
      const others = nearby.filter((candidate) => !ownSourcePerson(candidate))
      // A key is name|first club|first year, so more archive data can move it. A person this
      // source made under a key no current identity uses is this player's earlier self:
      // keep it and move its ref to the new key instead of leaving an orphan beside a copy.
      const stale = nearby.filter((candidate) => {
        const refKey = ownSourceKey(candidate)
        return refKey != null && !identities.people.has(refKey)
      })
      if (others.length === 1) id = others[0]
      else if (others.length === 0 && stale.length === 1) {
        id = stale[0]
        repo.cachedStatement(`
          UPDATE football_source_ref SET external_id=?, fetched_at=datetime('now')
          WHERE entity_kind='person' AND entity_id=? AND source='${MATCH_DETAIL_SOURCE}'
        `).run(person.key, id)
      } else {
        id = Number(repo.cachedStatement(`INSERT INTO football_person (name,role) VALUES (?,'player')`).run(person.name).lastInsertRowid)
        result.people++
        repo.cachedStatement(`
          INSERT INTO football_source_ref (entity_kind,entity_id,source,external_id,source_url,fetched_at)
          VALUES ('person',?,'${MATCH_DETAIL_SOURCE}',?,?,datetime('now'))
          ON CONFLICT(entity_kind,source,external_id) DO UPDATE SET entity_id=excluded.entity_id, fetched_at=excluded.fetched_at
        `).run(id, person.key, SOURCE_URL)
      }
      repo.cachedStatement(`
        INSERT OR IGNORE INTO football_alias (entity_kind,entity_id,source,alias,normalized,external_id)
        VALUES ('person',?,'${MATCH_DETAIL_SOURCE}',?,?,?)
      `).run(id, person.name, person.normalized, person.key)
    }
    personIds.set(person.key, id)
    return id
  }
  const goalPerson = (goal: PlannedGoal, date: string): number | null => {
    const key = identities.personByGoal.get(goal.goalKey)
    const person = key ? identities.people.get(key) : undefined
    if (!person) return null
    return personFor(person, goal.ownGoal ? goal.opponentId : identities.clubByGoal.get(goal.goalKey) ?? goal.teamId, date)
  }
  const namePerson = (name: string | null, teamId: number, date: string): { id: number | null; text: string | null } => {
    if (!name) return { id: null, text: null }
    const key = resolveIncidentName(name, clubPeopleAround(clubIndex, teamId, date))
    const person = key ? identities.people.get(key) : undefined
    if (!person) {
      result.namesUnresolved++
      return { id: null, text: name }
    }
    return { id: personFor(person, teamId, date), text: null }
  }

  const insertEvent = repo.cachedStatement(`
    INSERT INTO football_event (match_id,team_id,person_id,related_person_id,type,detail,minute,extra_minute,
      own_goal,penalty,sort_order,source,person_name,related_person_name)
    VALUES (?,?,?,?,?,?,?,?,?,0,?,'${MATCH_DETAIL_SOURCE}',?,?)
  `)
  const seasons = new Map<string, { competitionKey: FootballCompetitionKey; seasonKey: string; goals: PlannedMatch[]; incidents: typeof incidentPlans }>()
  const seasonFor = (competitionKey: FootballCompetitionKey, seasonKey: string) => {
    const key = `${competitionKey}|${seasonKey}`
    let entry = seasons.get(key)
    if (!entry) {
      entry = { competitionKey, seasonKey, goals: [], incidents: [] }
      seasons.set(key, entry)
    }
    return entry
  }
  for (const match of planned.values()) seasonFor(match.competitionKey, match.seasonKey).goals.push(match)
  for (const plan of incidentPlans) seasonFor(plan.game.competitionKey, plan.game.seasonKey).incidents.push(plan)

  const ordered = [...seasons.values()].sort((a, b) => a.seasonKey.localeCompare(b.seasonKey) || a.competitionKey.localeCompare(b.competitionKey))
  for (const [index, season] of ordered.entries()) {
    await between(`${season.competitionKey} ${season.seasonKey}`, index, ordered.length)
    db.transaction(() => {
      for (const match of season.goals) {
        const matchId = match.facts.id
        repo.cachedStatement(`DELETE FROM football_event WHERE match_id=? AND type='goal' AND source='${MATCH_DETAIL_SOURCE}'`).run(matchId)
        const goals = [...match.goals].sort((a, b) => minuteOf(a) - minuteOf(b))
        goals.forEach((goal, order) => {
          insertEvent.run(matchId, goal.teamId, goalPerson(goal, match.facts.date), null, 'goal',
            goal.ownGoal ? 'Own goal' : null, goal.minute, goal.extraMinute, goal.ownGoal ? 1 : 0, order, null, null)
        })
        result.goals += goals.length
        repo.cachedStatement(`UPDATE football_match SET event_coverage='complete' WHERE id=?`).run(matchId)
        if (match.fillExtra) {
          repo.cachedStatement(`
            UPDATE football_match SET home_extra_time=COALESCE(home_extra_time,?), away_extra_time=COALESCE(away_extra_time,?) WHERE id=?
          `).run(match.fillExtra[0], match.fillExtra[1], matchId)
        }
        repo.cachedStatement(`
          INSERT OR IGNORE INTO football_source_ref (entity_kind,entity_id,source,external_id,source_url,fetched_at)
          VALUES ('match',?,'${MATCH_DETAIL_SOURCE}',?,?,datetime('now'))
        `).run(matchId, `match:${matchId}`, SOURCE_URL)
        result.matchesWithGoals++
      }
      for (const { facts, game, swapped } of season.incidents) {
        repo.cachedStatement(`
          DELETE FROM football_event WHERE match_id=? AND type IN ('card','substitution') AND source='${MATCH_DETAIL_SOURCE}'
        `).run(facts.id)
        const incidents = game.incidents.filter((item) => item.kind !== 'ownGoal').sort((a, b) => minuteOf(a) - minuteOf(b))
        incidents.forEach((incident, order) => {
          const teamId = (incident.side === 'home') !== swapped ? facts.home : facts.away
          const { type, detail } = incidentDetail(incident)
          const off = namePerson(incident.player, teamId, facts.date)
          const on = type === 'substitution' ? namePerson(incident.playerIn, teamId, facts.date) : { id: null, text: null }
          insertEvent.run(facts.id, teamId, off.id, on.id, type, detail, incident.minute, incident.extraMinute, 0,
            1000 + order, off.text, on.text)
        })
        result.incidents += incidents.length
        result.matchesWithIncidents++
      }
      writeScorerCoverage(season.competitionKey, season.seasonKey)
    })()
  }

  // Detail this source wrote in an earlier run on a match it no longer places (a corrected
  // score, a changed link) is removed, so its goals always square with the archive. Only
  // competitions and seasons whose files loaded in this run are cleaned: a file that failed
  // to download leaves its earlier rows alone.
  await between('Removing outdated detail', ordered.length, ordered.length)
  const goalCompetitions = new Set(goalGames.map((game) => game.competitionKey))
  const incidentSeasons = new Set(incidentGames.map((game) => `${game.competitionKey}|${game.seasonKey}`))
  const incidentMatches = new Set(incidentPlans.map((plan) => plan.facts.id))
  const owned = db.prepare(`
    SELECT DISTINCT e.match_id AS matchId, e.type='goal' AS goal, c.key AS competitionKey, s.key AS seasonKey
    FROM football_event e JOIN football_match m ON m.id=e.match_id
    JOIN football_season s ON s.id=m.season_id JOIN football_competition c ON c.id=s.competition_id
    WHERE e.source='${MATCH_DETAIL_SOURCE}'
  `).all() as Array<{ matchId: number; goal: number; competitionKey: FootballCompetitionKey; seasonKey: string }>
  db.transaction(() => {
    for (const row of owned) {
      if (row.goal) {
        if (!goalCompetitions.has(row.competitionKey) || planned.has(row.matchId)) continue
        repo.cachedStatement(`DELETE FROM football_event WHERE match_id=? AND type='goal' AND source='${MATCH_DETAIL_SOURCE}'`).run(row.matchId)
        repo.cachedStatement(`
          UPDATE football_match SET event_coverage='not_supplied'
          WHERE id=? AND NOT EXISTS(SELECT 1 FROM football_event e WHERE e.match_id=football_match.id AND e.type='goal')
        `).run(row.matchId)
        result.goalsRemoved++
      } else {
        if (!incidentSeasons.has(`${row.competitionKey}|${row.seasonKey}`) || incidentMatches.has(row.matchId)) continue
        repo.cachedStatement(`
          DELETE FROM football_event WHERE match_id=? AND type IN ('card','substitution') AND source='${MATCH_DETAIL_SOURCE}'
        `).run(row.matchId)
      }
    }
  })()
  return result
}

/** Season scorer coverage for this source: complete when every scored archive match has scorers. */
function writeScorerCoverage(competitionKey: FootballCompetitionKey, seasonKey: string): void {
  const row = repo.cachedStatement(`
    SELECT c.id AS competitionId, s.id AS seasonId,
      SUM(CASE WHEN m.status='finished' AND (m.home_score>0 OR m.away_score>0) THEN 1 ELSE 0 END) AS expected,
      SUM(CASE WHEN m.status='finished' AND m.event_coverage='complete' AND (m.home_score>0 OR m.away_score>0) THEN 1 ELSE 0 END) AS covered
    FROM football_season s JOIN football_competition c ON c.id=s.competition_id
    JOIN football_match m ON m.season_id=s.id
    WHERE c.key=? AND s.key=?
    GROUP BY s.id
  `).get(competitionKey, seasonKey) as { competitionId: number; seasonId: number; expected: number; covered: number } | undefined
  if (!row) return
  repo.cachedStatement(`
    INSERT INTO football_coverage (competition_id,season_id,source,facet,state,item_count,expected_count,note,checked_at)
    VALUES (?,?,'${MATCH_DETAIL_SOURCE}','scorers',?,?,?,'schochastics/football-data (ODC-By)',datetime('now'))
    ON CONFLICT(competition_id,season_id,source,facet) DO UPDATE SET
      state=excluded.state,item_count=excluded.item_count,expected_count=excluded.expected_count,checked_at=excluded.checked_at
  `).run(row.competitionId, row.seasonId, row.covered >= row.expected ? 'complete' : 'partial', row.covered, row.expected)
}
