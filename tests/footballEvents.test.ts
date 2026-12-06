import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'

let db: Database.Database

vi.mock('../src/main/db/connection', () => ({ getSqlite: () => db }))
vi.mock('../src/main/files', () => ({
  footballRootDir: () => '/tmp/navihub-football-test',
  absoluteMediaPath: (value: string) => value,
  downloadImage: vi.fn(async () => null),
  cachedDownload: vi.fn(() => null)
}))

import * as football from '../src/main/repos/footballRepo'
import { applyMatchDetail } from '../src/main/football/matchDetailWrite'
import {
  peopleByClub,
  clubPeopleAround,
  resolveIncidentName,
  resolveScorerIdentities,
  type GoalGame,
  type IncidentGame,
  type LinkedGoal
} from '../src/main/football/matchDetail'

const goal = (goalKey: string, player: string, teamId: number, opponentId: number, date: string): LinkedGoal =>
  ({ goalKey, player, teamId, opponentId, date })

describe('scorer identity', () => {
  it('joins consecutive spells at different clubs and keeps overlapping namesakes apart', () => {
    const ids = resolveScorerIdentities([
      goal('a1', 'Ruud van Nistelrooy', 1, 9, '2002-01-01'),
      goal('a2', 'Ruud van Nistelrooy', 1, 9, '2006-04-01'),
      goal('a3', 'Ruud van Nistelrooy', 2, 9, '2006-10-01'),
      // Two players with one name at two clubs in the same seasons.
      goal('b1', 'David Silva', 3, 9, '2005-01-01'),
      goal('b2', 'David Silva', 4, 9, '2005-02-01'),
      goal('b3', 'David Silva', 3, 9, '2006-01-01'),
      goal('b4', 'David Silva', 4, 9, '2006-02-01'),
      // A one-word name never joins across clubs.
      goal('c1', 'Ronaldo', 5, 9, '2001-01-01'),
      goal('c2', 'Ronaldo', 6, 9, '2003-01-01')
    ])
    expect(ids.personByGoal.get('a1')).toBe(ids.personByGoal.get('a3'))
    expect(ids.personByGoal.get('b1')).not.toBe(ids.personByGoal.get('b2'))
    expect(ids.personByGoal.get('b1')).toBe(ids.personByGoal.get('b3'))
    expect(ids.personByGoal.get('c1')).not.toBe(ids.personByGoal.get('c2'))
    expect(ids.people.get(ids.personByGoal.get('a1')!)!.spells.map((spell) => spell.teamId)).toEqual([1, 2])
  })

  it('places a goal credited to the other side on the scorer\'s own club', () => {
    const ids = resolveScorerIdentities([
      goal('h1', 'Chris Hargreaves', 7, 8, '2003-11-01'),
      goal('h2', 'Chris Hargreaves', 7, 8, '2004-03-01'),
      // Credited to United (8) at Northampton (7): an own goal.
      goal('og', 'Chris Hargreaves', 8, 7, '2004-01-25')
    ])
    expect(ids.clubByGoal.get('og')).toBe(7)
    expect(ids.personByGoal.get('og')).toBe(ids.personByGoal.get('h1'))
    expect([...ids.people.values()].filter((person) => person.normalized === 'chris hargreaves')).toHaveLength(1)
  })

  it('resolves a short name only to one matching scorer of that club', () => {
    const ids = resolveScorerIdentities([
      goal('r', 'Ruud van Nistelrooy', 1, 9, '2003-09-01'),
      goal('g1', 'Gary Neville', 1, 9, '2003-09-02'),
      goal('g2', 'Phil Neville', 1, 9, '2003-09-03')
    ])
    const around = clubPeopleAround(peopleByClub(ids), 1, '2003-10-01')
    expect(resolveIncidentName('van Nistelrooy R.', around)).toBe(ids.personByGoal.get('r'))
    expect(resolveIncidentName('Neville G.', around)).toBe(ids.personByGoal.get('g1'))
    expect(resolveIncidentName('Neville P.', around)).toBe(ids.personByGoal.get('g2'))
    expect(resolveIncidentName('Keane R.', around)).toBeNull()
    expect(resolveIncidentName('Ruud van Nistelrooy', around)).toBe(ids.personByGoal.get('r'))
    expect(clubPeopleAround(peopleByClub(ids), 2, '2003-10-01')).toEqual([])
  })
})

// United (1) v Bolton (2) and Arsenal (3) in the league; a League Cup tie at Leeds (4)
// the archive holds as the 90-minute 1-1.
function seed(): void {
  football.ensureCompetitionCatalog()
  const id = (key: string) => (db.prepare(`SELECT id FROM football_competition WHERE key=?`).get(key) as { id: number }).id
  db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (10,?,'2003/04','2003/04')`).run(id('premier-league'))
  db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (11,?,'2003/04','2003/04')`).run(id('league-cup'))
  db.exec(`
    INSERT INTO football_team (id,name) VALUES (1,'Manchester United'),(2,'Bolton Wanderers'),(3,'Arsenal'),(4,'Leeds United');
    INSERT INTO football_match (id,title,season_id,home_team_id,away_team_id,match_date,status,home_score,away_score) VALUES
      (101,'United v Bolton',10,1,2,'2003-08-16','finished',4,0),
      (102,'Arsenal v United',10,3,1,'2003-09-21','finished',0,0),
      (103,'Bolton v Arsenal',10,2,3,'2003-10-04','finished',1,1),
      (104,'United v Arsenal',10,1,3,'2004-03-28','finished',1,1),
      (105,'Leeds v Bolton',10,4,2,'2003-11-01','finished',2,0),
      (201,'Leeds v United',11,4,1,'2003-10-28','finished',1,1);
  `)
}

const g = (gameId: string, date: string, home: string, away: string, hg: number, ag: number, goals: GoalGame['goals'], decided: GoalGame['decided'] = 'normal', competitionKey: GoalGame['competitionKey'] = 'premier-league'): GoalGame => ({
  gameId, competitionKey, seasonKey: '2003/04', date, homeClubId: home, awayClubId: away, homeName: home, awayName: away, homeGoals: hg, awayGoals: ag, decided, goals
})
const scored = (player: string, side: 'home' | 'away', minute: number) => ({ player, side, minute, extraMinute: null })

function games(): GoalGame[] {
  return [
    g('m1', '2003-08-16', 'Manchester United', 'Bolton Wanderers', 4, 0, [
      scored('Ryan Giggs', 'home', 35), scored('Ruud van Nistelrooy', 'home', 52), scored('Cristiano Ronaldo', 'home', 74), scored('Ruud van Nistelrooy', 'home', 88)
    ]),
    g('m3', '2003-10-04', 'Bolton Wanderers', 'Arsenal FC', 1, 1, [scored('Kevin Nolan', 'home', 20), scored('Thierry Henry', 'away', 60)]),
    // The source wrongly lists three United goals in a 1-1: the count gate keeps it out.
    g('m4', '2004-03-28', 'Manchester United', 'Arsenal FC', 1, 1, [
      scored('Louis Saha', 'home', 86), scored('Thierry Henry', 'away', 50), scored('Ruud van Nistelrooy', 'home', 30)
    ]),
    g('m5', '2003-11-01', 'Leeds United', 'Bolton Wanderers', 2, 0, [scored('Mark Viduka', 'home', 10), scored('Mark Viduka', 'home', 70)]),
    g('lc', '2003-10-28', 'Leeds United', 'Manchester United', 2, 3, [
      scored('Roque Junior', 'home', 49), scored('David Bellion', 'away', 78), scored('Diego Forlan', 'away', 108),
      scored('Roque Junior', 'home', 114), scored('Eric Djemba-Djemba', 'away', 117)
    ], 'extraTime', 'league-cup')
  ]
}

const incident = (kind: IncidentGame['incidents'][number]['kind'], side: 'home' | 'away', minute: number, player: string | null, playerIn: string | null = null) =>
  ({ kind, side, minute, extraMinute: null, player, playerIn })

function incidents(): IncidentGame[] {
  return [{
    gameId: 'i1', competitionKey: 'premier-league', seasonKey: '2003/04', date: '2003-08-16',
    homeClubId: 'manchester-united', awayClubId: 'bolton-wanderers', homeName: 'manchester united', awayName: 'bolton wanderers',
    homeGoals: 4, awayGoals: 0, decided: 'normal',
    incidents: [
      incident('yellow', 'away', 40, 'Nolan K.'),
      incident('substitution', 'home', 60, 'Giggs R.', 'Neville G.'),
      incident('red', 'home', 89, 'Keane R.')
    ]
  }, {
    gameId: 'i3', competitionKey: 'premier-league', seasonKey: '2003/04', date: '2003-10-04',
    homeClubId: 'bolton-wanderers', awayClubId: 'fc-arsenal', homeName: 'bolton wanderers', awayName: 'fc arsenal',
    homeGoals: 1, awayGoals: 1, decided: 'normal', incidents: [incident('yellow', 'home', 10, 'Nolan K.')]
  }]
}

const noYield = async (): Promise<void> => {}

beforeEach(() => {
  db = createTestDb()
  seed()
})

describe('match detail overlay', () => {
  it('writes agreeing goals, fills an extra-time result, and leaves a disagreeing match alone', async () => {
    const result = await applyMatchDetail(games(), incidents(), noYield)
    // m1, m3, m5 and the extra-time League Cup tie; m4 fails the count gate.
    expect(result.matchesWithGoals).toBe(4)
    const united = football.getMatch(101)!
    expect(united.eventCoverage).toBe('complete')
    expect(united.events.filter((event) => event.type === 'goal').map((event) => [event.person?.name, event.minute, event.teamId])).toEqual([
      ['Ryan Giggs', 35, 1], ['Ruud van Nistelrooy', 52, 1], ['Cristiano Ronaldo', 74, 1], ['Ruud van Nistelrooy', 88, 1]
    ])
    expect(football.getMatch(104)!.events).toEqual([])
    const leeds = football.getMatch(201)!
    expect([leeds.homeScore, leeds.awayScore, leeds.homeExtraTime, leeds.awayExtraTime]).toEqual([1, 1, 2, 3])
    expect(leeds.events.filter((event) => event.type === 'goal')).toHaveLength(5)
    expect(united.sources.map((source) => source.source)).toContain('schochastics')
    expect(db.prepare(`SELECT COUNT(*) AS n FROM football_conflict`).get()).toEqual({ n: 0 })
  })

  it('links cards and substitutions to known scorers and keeps unknown short names as text', async () => {
    await applyMatchDetail(games(), incidents(), noYield)
    const events = football.getMatch(101)!.events.filter((event) => event.type !== 'goal')
    expect(events.map((event) => [event.type, event.detail, event.person?.name ?? event.personName, event.relatedPerson?.name ?? event.relatedPersonName])).toEqual([
      ['card', 'Yellow card', 'Kevin Nolan', null],
      ['substitution', null, 'Ryan Giggs', 'Neville G.'],
      ['card', 'Red card', 'Keane R.', null]
    ])
    expect(events[2].person).toBeNull()
    expect(db.prepare(`SELECT COUNT(*) AS n FROM football_person WHERE name LIKE '%.'`).get()).toEqual({ n: 0 })
  })

  it('never touches another source\'s goals or incidents, and a re-run replaces only its own rows', async () => {
    db.exec(`
      INSERT INTO football_person (id,name,role) VALUES (900,'Kevin Nolan','player');
      INSERT INTO football_alias (entity_kind,entity_id,source,alias,normalized,external_id) VALUES ('person',900,'transfermarkt','Kevin Nolan','kevin nolan','tm1');
      INSERT INTO football_event (match_id,team_id,person_id,type,minute,sort_order) VALUES (103,2,900,'goal',21,0),(103,3,NULL,'goal',61,1),(103,2,900,'card',30,1000);
      UPDATE football_match SET event_coverage='complete' WHERE id=103;
      INSERT INTO football_person (id,name,role) VALUES (901,'Ryan Giggs','player');
      INSERT INTO football_alias (entity_kind,entity_id,source,alias,normalized,external_id) VALUES ('person',901,'transfermarkt','Ryan Giggs','ryan giggs','tm2');
      INSERT INTO football_lineup (match_id,team_id,person_id,role,starter) VALUES (102,1,901,'player',1);
    `)
    await applyMatchDetail(games(), incidents(), noYield)
    await applyMatchDetail(games(), incidents(), noYield)
    const bolton = football.getMatch(103)!
    expect(bolton.events.map((event) => [event.type, event.minute, event.source])).toEqual([
      ['goal', 21, null], ['goal', 61, null], ['card', 30, null]
    ])
    expect(db.prepare(`SELECT COUNT(*) AS n FROM football_event WHERE match_id=101`).get()).toEqual({ n: 7 })
    // A scorer joins the person another source already has at that club (here a Transfermarkt lineup).
    expect(football.getMatch(101)!.events.find((event) => event.type === 'goal')?.person?.id).toBe(901)
    // Nolan's only goal sits on a match this overlay leaves to another source, so his
    // booking at United stays the short name.
    const booking = football.getMatch(101)!.events.find((event) => event.type === 'card' && event.teamId === 2)!
    expect([booking.person, booking.personName]).toEqual([null, 'Nolan K.'])
  })

  it('marks an own goal only from an explicit incident and puts it on the scorer\'s club', async () => {
    const own = games()
    own[0].goals[0] = scored('Kevin Nolan', 'home', 35)
    const marks = incidents()
    marks[0].incidents.push(incident('ownGoal', 'home', 35, 'Kevin Nolan'))
    await applyMatchDetail(own, marks, noYield)
    const first = football.getMatch(101)!.events.find((event) => event.type === 'goal')!
    expect([first.ownGoal, first.detail, first.teamId, first.person?.name]).toEqual([true, 'Own goal', 1, 'Kevin Nolan'])
    const nolans = db.prepare(`SELECT COUNT(*) AS n FROM football_person WHERE name='Kevin Nolan'`).get()
    expect(nolans).toEqual({ n: 1 })
  })

  it('removes its earlier goals from a match whose score changed, and skips a conflicted match', async () => {
    await applyMatchDetail(games(), incidents(), noYield)
    expect(football.getMatch(101)!.eventCoverage).toBe('complete')
    // A History rerun corrected United v Bolton to 3-0 and quarantined Bolton v Arsenal.
    db.exec(`UPDATE football_match SET home_score=3 WHERE id=101; UPDATE football_match SET conflicted=1 WHERE id=103`)
    const result = await applyMatchDetail(games(), incidents(), noYield)
    expect(result.goalsRemoved).toBeGreaterThanOrEqual(1)
    const united = football.getMatch(101)!
    expect(united.events.filter((event) => event.type === 'goal')).toEqual([])
    expect(united.eventCoverage).toBe('not_supplied')
    expect(football.getMatch(103)!.events).toEqual([])
    // A competition whose file did not load this time keeps what it had.
    await applyMatchDetail(games().filter((game) => game.competitionKey !== 'league-cup'), [], noYield)
    expect(football.getMatch(201)!.events.filter((event) => event.type === 'goal')).toHaveLength(5)
  })

  it('keeps its own person when more archive data moves a scorer\'s first-goal key', async () => {
    await applyMatchDetail(games(), incidents(), noYield)
    const before = db.prepare(`SELECT id FROM football_person WHERE name='Ruud van Nistelrooy'`).all() as Array<{ id: number }>
    expect(before).toHaveLength(1)
    // A later History run adds an earlier United match, so his key's first year moves to 2002.
    db.exec(`INSERT INTO football_match (id,title,season_id,home_team_id,away_team_id,match_date,status,home_score,away_score) VALUES
      (106,'United v Bolton',10,1,2,'2002-12-01','finished',1,0)`)
    const more = [g('m0', '2002-12-01', 'Manchester United', 'Bolton Wanderers', 1, 0, [scored('Ruud van Nistelrooy', 'home', 12)]), ...games()]
    await applyMatchDetail(more, incidents(), noYield)
    expect(db.prepare(`SELECT id FROM football_person WHERE name='Ruud van Nistelrooy'`).all()).toEqual(before)
    const scorers = db.prepare(`SELECT DISTINCT person_id AS id FROM football_event WHERE type='goal' AND match_id IN (101,106)
      AND person_id IN (SELECT id FROM football_person WHERE name='Ruud van Nistelrooy')`).all()
    expect(scorers).toEqual(before)
    const refs = db.prepare(`SELECT external_id FROM football_source_ref WHERE entity_kind='person' AND entity_id=?`).all(before[0].id)
    expect(refs).toEqual([{ external_id: expect.stringContaining('|2002') }])
  })

  it('finds a person joined from another source again on every run instead of copying them', async () => {
    db.exec(`
      INSERT INTO football_person (id,name,role) VALUES (901,'Ryan Giggs','player');
      INSERT INTO football_alias (entity_kind,entity_id,source,alias,normalized,external_id) VALUES ('person',901,'transfermarkt','Ryan Giggs','ryan giggs','tm2');
      INSERT INTO football_lineup (match_id,team_id,person_id,role,starter) VALUES (102,1,901,'player',1);
    `)
    await applyMatchDetail(games(), incidents(), noYield)
    await applyMatchDetail(games(), incidents(), noYield)
    expect(db.prepare(`SELECT COUNT(*) AS n FROM football_person WHERE name='Ryan Giggs'`).get()).toEqual({ n: 1 })
  })
})
