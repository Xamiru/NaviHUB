import { normalizeFootballName } from '@shared/football'
import type { FootballCompetitionKey } from '@shared/types'
import { footballSeasonKey, parseCsv } from './sources'
import type { LinkableGame } from './linkGames'

// Scorers, cards and substitutions for archive matches from schochastics/football-data
// (ODC-By). The data is name-only: no player or club ids. Everything here is pure; the
// writer in sync.ts links games to archive matches and decides what may be written.

export const MATCH_DETAIL_BASE = 'https://raw.githubusercontent.com/schochastics/football-data/master/data'

/** Goal files (`goals_time`), one per competition. */
export const GOAL_FILES: ReadonlyArray<{ file: string; competitionKey: FootballCompetitionKey }> = [
  { file: 'eng-premier-league.csv', competitionKey: 'premier-league' },
  { file: 'esp-primera-division.csv', competitionKey: 'la-liga' },
  { file: 'ita-serie-a.csv', competitionKey: 'serie-a' },
  { file: 'bundesliga.csv', competitionKey: 'bundesliga' },
  { file: 'eng-fa-cup.csv', competitionKey: 'fa-cup' },
  { file: 'eng-league-cup.csv', competitionKey: 'league-cup' },
  { file: 'champions-league.csv', competitionKey: 'champions-league' },
  { file: 'europa-league.csv', competitionKey: 'europa-league' }
]

/** Incident files (`goals_time2`) per league; Transfermarkt covers 2012/13 onward. */
export const INCIDENT_LEAGUES: ReadonlyArray<{ prefix: string; competitionKey: FootballCompetitionKey }> = [
  { prefix: 'england_premier-league', competitionKey: 'premier-league' },
  { prefix: 'spanien_la-liga', competitionKey: 'la-liga' },
  { prefix: 'italien_serie-a', competitionKey: 'serie-a' },
  { prefix: 'deutschland_bundesliga', competitionKey: 'bundesliga' }
]
export const INCIDENT_FIRST_SEASON = 2000
export const INCIDENT_LAST_SEASON = 2011

export function incidentFiles(): Array<{ file: string; competitionKey: FootballCompetitionKey }> {
  const files: Array<{ file: string; competitionKey: FootballCompetitionKey }> = []
  for (const league of INCIDENT_LEAGUES) {
    for (let year = INCIDENT_FIRST_SEASON; year <= INCIDENT_LAST_SEASON; year++) {
      files.push({ file: `${league.prefix}-${year}-${year + 1}.json`, competitionKey: league.competitionKey })
    }
  }
  return files
}

export type DetailSide = 'home' | 'away'

export interface DetailGame extends LinkableGame {
  /** The source's own label for extra time or penalties ("n.V.", "i.E."), if any. */
  decided: 'normal' | 'extraTime' | 'penalties'
}

export interface DetailGoal {
  /** Player as the source writes them; the club they scored for is `side`. */
  player: string
  side: DetailSide
  minute: number | null
  extraMinute: number | null
}

export interface GoalGame extends DetailGame {
  goals: DetailGoal[]
}

export type DetailIncidentKind = 'yellow' | 'red' | 'secondYellow' | 'substitution' | 'ownGoal'

export interface DetailIncident {
  kind: DetailIncidentKind
  side: DetailSide
  minute: number | null
  extraMinute: number | null
  /** The booked player, the player off, or the own-goal scorer. */
  player: string | null
  /** The player on, for substitutions. */
  playerIn: string | null
}

export interface IncidentGame extends DetailGame {
  incidents: DetailIncident[]
}

/** "90+4", "90+4'", "45" or "" as a minute and stoppage minute. */
export function parseDetailMinute(value: string | null | undefined): { minute: number | null; extraMinute: number | null } {
  const match = String(value ?? '').match(/(\d+)\s*(?:\+\s*(\d+))?/)
  return {
    minute: match ? Number(match[1]) : null,
    extraMinute: match?.[2] ? Number(match[2]) : null
  }
}

const GAME_LABEL = /^(.*?) vs\. (.*?) (\d+):(\d+)\s*(n\.V\.|i\.E\.|Wert\.)?/s

/** "Home vs. Away 3:2 n.V. (Hinspiel 1:1)" into its parts; null when it does not parse. */
export function parseGameLabel(label: string): {
  home: string
  away: string
  homeGoals: number
  awayGoals: number
  decided: DetailGame['decided'] | 'awarded'
} | null {
  const match = label.trim().match(GAME_LABEL)
  if (!match) return null
  const suffix = match[5]
  return {
    home: match[1].trim(),
    away: match[2].trim(),
    homeGoals: Number(match[3]),
    awayGoals: Number(match[4]),
    decided: suffix === 'n.V.' ? 'extraTime' : suffix === 'i.E.' ? 'penalties' : suffix === 'Wert.' ? 'awarded' : 'normal'
  }
}

/**
 * `goals_time` CSV: one row per goal (scorer, credited team, minute, running score,
 * game label, date, season). Games without goals are absent; an awarded game is skipped.
 * The running score decides the side, so a club spelled differently in a row still lands.
 */
export function parseGoalsTimeCsv(text: string, competitionKey: FootballCompetitionKey): GoalGame[] {
  const rows = parseCsv(text)
  if (rows.length < 2) return []
  const headers = rows[0].map((header) => header.toLocaleLowerCase('en'))
  const col = (name: string): number => {
    const index = headers.indexOf(name)
    if (index < 0) throw new Error(`goals_time header missing: ${name}`)
    return index
  }
  const playerCol = col('scoring_player')
  const teamCol = col('scoring_team')
  const timeCol = col('time')
  const ghCol = col('gh')
  const gaCol = col('ga')
  const gameCol = col('game')
  const dateCol = col('date')
  const seasonCol = col('season')
  const games = new Map<string, GoalGame & { lastHome: number; lastAway: number }>()
  for (const row of rows.slice(1)) {
    const label = parseGameLabel(row[gameCol] ?? '')
    const date = row[dateCol]
    const season = row[seasonCol]
    if (!label || label.decided === 'awarded' || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? '') || !season) continue
    const seasonKey = footballSeasonKey(season, competitionKey)
    const gameId = `${competitionKey}|${seasonKey}|${date}|${label.home}|${label.away}`
    let game = games.get(gameId)
    if (!game) {
      game = {
        gameId,
        competitionKey,
        seasonKey,
        date,
        homeClubId: label.home,
        awayClubId: label.away,
        homeName: label.home,
        awayName: label.away,
        homeGoals: label.homeGoals,
        awayGoals: label.awayGoals,
        decided: label.decided,
        goals: [],
        lastHome: 0,
        lastAway: 0
      }
      games.set(gameId, game)
    }
    const home = Number(row[ghCol])
    const away = Number(row[gaCol])
    const team = (row[teamCol] ?? '').trim()
    let side: DetailSide
    if (Number.isFinite(home) && home > game.lastHome) side = 'home'
    else if (Number.isFinite(away) && away > game.lastAway) side = 'away'
    else side = team === game.homeName ? 'home' : 'away'
    if (Number.isFinite(home)) game.lastHome = Math.max(game.lastHome, home)
    if (Number.isFinite(away)) game.lastAway = Math.max(game.lastAway, away)
    const player = (row[playerCol] ?? '').trim()
    if (!player) continue
    game.goals.push({ player, side, ...parseDetailMinute(row[timeCol]) })
  }
  return [...games.values()].map(({ lastHome: _home, lastAway: _away, ...game }) => game)
}

const INCIDENT_KINDS: Record<string, DetailIncidentKind> = {
  'yellow card': 'yellow',
  'red card': 'red',
  'yellow/red card': 'secondYellow',
  'yellow-red card': 'secondYellow',
  'second yellow card': 'secondYellow',
  substitution: 'substitution',
  'own goal': 'ownGoal'
}

function slugName(slug: string): string {
  return slug.replace(/-/g, ' ').trim()
}

/**
 * `goals_time2` JSON for one league season: each match with its incidents. Kept are
 * cards, substitutions (including the rare split Out/In pair) and explicit own goals; its
 * goal list is about 7% short and is never used.
 */
export function parseGoalsTime2Json(text: string, competitionKey: FootballCompetitionKey, seasonKey: string): IncidentGame[] {
  const raw = JSON.parse(text) as unknown
  if (!Array.isArray(raw)) throw new Error('goals_time2 file is not a match list')
  const out: IncidentGame[] = []
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const item = entry as Record<string, unknown>
    const home = typeof item.home === 'string' ? item.home : ''
    const away = typeof item.away === 'string' ? item.away : ''
    const date = typeof item.date === 'string' ? item.date : ''
    if (!home || !away || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue
    // A missing score must not read as 0-0: it would link to some other goalless match.
    const score = (value: unknown): number | null =>
      value == null || value === '' || !Number.isFinite(Number(value)) ? null : Number(value)
    const homeGoals = score(item.GH)
    const awayGoals = score(item.GA)
    const block = item.incident && typeof item.incident === 'object' ? (item.incident as Record<string, unknown>).incidents : null
    const list = Array.isArray(block) ? block as Array<Record<string, unknown>> : []
    const incidents: DetailIncident[] = []
    let pendingOut: { side: DetailSide; minute: string; player: string } | null = null
    for (const incident of list) {
      const type = String(incident.incident_type ?? '').trim().toLocaleLowerCase('en')
      const side: DetailSide = incident.team === 'away' ? 'away' : 'home'
      const minuteText = String(incident.minute ?? '')
      if (type === 'substitution - out') {
        pendingOut = { side, minute: minuteText, player: String(incident.player_name ?? '').trim() }
        continue
      }
      if (type === 'substitution - in') {
        if (pendingOut && pendingOut.side === side && pendingOut.minute === minuteText) {
          incidents.push({ kind: 'substitution', side, ...parseDetailMinute(minuteText), player: pendingOut.player || null, playerIn: String(incident.player_name ?? '').trim() || null })
        }
        pendingOut = null
        continue
      }
      const kind = INCIDENT_KINDS[type]
      if (!kind) continue
      if (kind === 'substitution') {
        incidents.push({
          kind,
          side,
          ...parseDetailMinute(minuteText),
          player: String(incident.player_out ?? '').trim() || null,
          playerIn: String(incident.player_in ?? '').trim() || null
        })
      } else {
        incidents.push({ kind, side, ...parseDetailMinute(minuteText), player: String(incident.player_name ?? '').trim() || null, playerIn: null })
      }
    }
    out.push({
      gameId: `${competitionKey}|${seasonKey}|${date}|${home}|${away}`,
      competitionKey,
      seasonKey,
      date,
      homeClubId: home,
      awayClubId: away,
      homeName: slugName(home),
      awayName: slugName(away),
      homeGoals,
      awayGoals,
      decided: 'normal',
      incidents
    })
  }
  return out
}

/**
 * "van Nistelrooy R." or "Solskjaer O. G." as a surname and first initial; null for a
 * full name ("Titus Bramble").
 */
export function parseShortName(value: string): { surname: string; initial: string } | null {
  const match = value.trim().match(/^(.+?)\s+([\p{L}])\.(?:\s*[\p{L}]\.)*$/u)
  if (!match) return null
  const surname = normalizeFootballName(match[1])
  const initial = normalizeFootballName(match[2])
  return surname && initial ? { surname, initial } : null
}

// ---- identity ----

const DAY = 86_400_000
/** A player's spells at two clubs join when the gap between them is at most this long. */
export const CHAIN_GAP_DAYS = 5 * 365
/**
 * Within one club, a silence longer than this starts a new person: the app's identity
 * repair treats same-name appearances for one team within 15 years as one career.
 */
export const SAME_CLUB_SPLIT_DAYS = 15 * 365
/** Two spells may overlap by this much and still be one player (a January move, a loan return). */
export const CHAIN_OVERLAP_DAYS = 60
/** How far around a goal the own-goal hint looks for the player's other goals. */
const OWN_GOAL_HINT_DAYS = 400

export interface LinkedGoal {
  /** Unique per goal, e.g. `${gameId}#${index}`. */
  goalKey: string
  player: string
  /** The archive team the goal is credited to (the side that benefited). */
  teamId: number
  /** The archive team on the other side. */
  opponentId: number
  date: string
}

export interface ScorerPerson {
  key: string
  /** The most frequent spelling. */
  name: string
  normalized: string
  spells: Array<{ teamId: number; first: string; last: string }>
}

export interface ScorerIdentities {
  /** goalKey to person key. */
  personByGoal: Map<string, string>
  people: Map<string, ScorerPerson>
  /** The club the player actually belonged to, when the goal was credited to the other side. */
  clubByGoal: Map<string, number>
}

function days(date: string): number {
  return Date.parse(`${date}T00:00:00Z`) / DAY
}

/**
 * Groups name-only goals into people. A goal credited to the side that benefited, by a
 * player whose nearby goals are all for the other side, is counted at the club he played
 * for (most such goals are own goals; at 82% precision this places a goal on the right
 * person but is never shown as an own goal). Each name's goals form per-club spells
 * (split by silences over the chain gap); spells join into one person when they follow
 * on (no overlap beyond 60 days, at most 5 years apart) and the name has two or more
 * words. A one-word name never joins across clubs. Keys are stable for the same data:
 * `normalized name|first club id|first season start year`.
 */
export function resolveScorerIdentities(goals: LinkedGoal[]): ScorerIdentities {
  const byName = new Map<string, LinkedGoal[]>()
  for (const goal of goals) {
    const normalized = normalizeFootballName(goal.player)
    if (!normalized) continue
    const list = byName.get(normalized) ?? []
    list.push(goal)
    byName.set(normalized, list)
  }
  const personByGoal = new Map<string, string>()
  const clubByGoal = new Map<string, number>()
  const people = new Map<string, ScorerPerson>()
  for (const [normalized, list] of byName) {
    const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date) || a.goalKey.localeCompare(b.goalKey))
    // Where each goal belongs: the credited club, unless the hint says the other side.
    const club = new Map<string, number>()
    for (const goal of sorted) {
      const at = days(goal.date)
      let forCredited = 0
      let forOpponent = 0
      for (const other of sorted) {
        if (other === goal || Math.abs(days(other.date) - at) > OWN_GOAL_HINT_DAYS) continue
        if (other.teamId === goal.teamId) forCredited++
        else if (other.teamId === goal.opponentId) forOpponent++
      }
      const teamId = forCredited === 0 && forOpponent > 0 ? goal.opponentId : goal.teamId
      club.set(goal.goalKey, teamId)
      if (teamId !== goal.teamId) clubByGoal.set(goal.goalKey, teamId)
    }
    // Spells: per club, split by silences longer than a career.
    interface Spell { teamId: number; first: string; last: string; goals: LinkedGoal[] }
    const spells: Spell[] = []
    const open = new Map<number, Spell>()
    for (const goal of sorted) {
      const teamId = club.get(goal.goalKey)!
      const current = open.get(teamId)
      if (current && days(goal.date) - days(current.last) <= SAME_CLUB_SPLIT_DAYS) {
        current.last = goal.date
        current.goals.push(goal)
      } else {
        const spell = { teamId, first: goal.date, last: goal.date, goals: [goal] }
        spells.push(spell)
        open.set(teamId, spell)
      }
    }
    spells.sort((a, b) => a.first.localeCompare(b.first) || a.teamId - b.teamId)
    // People: chain consecutive spells at different clubs.
    const multiWord = normalized.split(' ').length >= 2
    const groups: Spell[][] = []
    const groupEnd = (group: Spell[]): number => Math.max(...group.map((item) => days(item.last)))
    for (const spell of spells) {
      const start = days(spell.first)
      // The group whose latest spell ended most recently before this one, if it follows on.
      const joinable = multiWord
        ? groups
            .filter((group) => {
              const end = groupEnd(group)
              return end - start <= CHAIN_OVERLAP_DAYS && start - end <= CHAIN_GAP_DAYS &&
                group.every((item) => item.teamId !== spell.teamId)
            })
            .sort((a, b) => groupEnd(b) - groupEnd(a))[0]
        : undefined
      if (joinable) joinable.push(spell)
      else groups.push([spell])
    }
    for (const group of groups) {
      const first = group[0]
      const key = `${normalized}|${first.teamId}|${first.first.slice(0, 4)}`
      const spellings = new Map<string, number>()
      for (const spell of group) {
        for (const goal of spell.goals) {
          personByGoal.set(goal.goalKey, key)
          spellings.set(goal.player, (spellings.get(goal.player) ?? 0) + 1)
        }
      }
      const name = [...spellings].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0]
      people.set(key, {
        key,
        name,
        normalized,
        spells: group.map((spell) => ({ teamId: spell.teamId, first: spell.first, last: spell.last }))
      })
    }
  }
  return { personByGoal, people, clubByGoal }
}

/** Every person by club, built once for the card and substitution lookups. */
export function peopleByClub(identities: ScorerIdentities): Map<number, ScorerPerson[]> {
  const index = new Map<number, ScorerPerson[]>()
  for (const person of identities.people.values()) {
    for (const teamId of new Set(person.spells.map((spell) => spell.teamId))) {
      const list = index.get(teamId) ?? []
      list.push(person)
      index.set(teamId, list)
    }
  }
  return index
}

/** People with a spell at this club around this date (a season either side). */
export function clubPeopleAround(index: Map<number, ScorerPerson[]>, teamId: number, date: string): ScorerPerson[] {
  const at = days(date)
  return (index.get(teamId) ?? []).filter((person) =>
    person.spells.some((spell) => spell.teamId === teamId && days(spell.first) - 365 <= at && at <= days(spell.last) + 365))
}

/**
 * The person a card or substitution name refers to, from the club's scorers around that
 * date: a full name must match exactly, a short name ("van Nistelrooy R.") must match one
 * person by surname and initial. Anything else is null and is shown as text.
 */
export function resolveIncidentName(name: string, candidates: ScorerPerson[]): string | null {
  const short = parseShortName(name)
  if (!short) {
    const normalized = normalizeFootballName(name)
    const exact = candidates.filter((person) => person.normalized === normalized)
    return exact.length === 1 ? exact[0].key : null
  }
  const matches = candidates.filter((person) => {
    const words = person.normalized.split(' ')
    return words.length >= 2 &&
      person.normalized.endsWith(` ${short.surname}`) &&
      words[0].startsWith(short.initial)
  })
  return matches.length === 1 ? matches[0].key : null
}
