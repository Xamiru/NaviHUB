import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'

let db: Database.Database

vi.mock('../src/main/db/connection', () => ({ getSqlite: () => db }))
vi.mock('../src/main/files', () => ({
  footballRootDir: () => '/tmp/navihub-football-test',
  absoluteMediaPath: (value: string) => `/tmp/navihub-football-test/${value.replace(/^football\//, '')}`,
  downloadImage: vi.fn(async () => null),
  cachedDownload: vi.fn(() => null)
}))

import * as football from '../src/main/repos/footballRepo'
import { footballTableBefore } from '../src/shared/footballInsights'
import {
  footballFootageSource,
  footballFootageTitle,
  footballSeasonKeyFromRoute,
  footballSeasonRouteKey
} from '../src/shared/football'

// United 2003/04 across the league and the Champions League, plus one match of
// another season that must never leak into the 2003/04 list.
function seed(): void {
  football.ensureCompetitionCatalog()
  const id = (key: string) => (db.prepare(`SELECT id FROM football_competition WHERE key=?`).get(key) as { id: number }).id
  db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (10,?,'2003/04','2003/04')`).run(id('premier-league'))
  db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (11,?,'2003/04','2003/04')`).run(id('champions-league'))
  db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (12,?,'2004/05','2004/05')`).run(id('premier-league'))
  db.exec(`
    INSERT INTO football_team (id,name,country) VALUES
      (1,'Manchester United','England'),(2,'Bolton Wanderers','England'),(3,'Arsenal','England'),
      (4,'Panathinaikos','Greece'),(5,'Chelsea','England');
    INSERT INTO football_match (id,title,season_id,home_team_id,away_team_id,match_date,status,home_score,away_score) VALUES
      (101,'United vs Bolton',10,1,2,'2003-08-16','finished',4,0),
      (102,'Arsenal vs Chelsea',10,3,5,'2003-08-16','finished',2,1),
      (103,'United vs Panathinaikos',11,1,4,'2003-09-16','finished',5,0),
      (104,'Arsenal vs United',10,3,1,'2003-09-21','finished',0,0),
      (105,'Chelsea vs Bolton',10,5,2,'2003-09-21','finished',1,0),
      (106,'United vs Chelsea',10,1,5,'2003-11-30','finished',0,1),
      (201,'United vs Chelsea',12,1,5,'2004-08-15','finished',0,1);
  `)
}

beforeEach(() => {
  db = createTestDb()
  seed()
})

describe('club season', () => {
  it('lists one club across every competition of the season, oldest first', () => {
    const season = football.clubSeason(1, '2003/04')!
    expect(season.matches.map((match) => match.id)).toEqual([101, 103, 104, 106])
    expect(season.matches.every((match) => match.seasonKey === '2003/04')).toBe(true)
    expect(season.competitionKeys.sort()).toEqual(['champions-league', 'premier-league'])
    expect(season.seasons).toEqual(['2003/04', '2004/05'])
    expect(season.nextUnwatchedId).toBe(101)
    expect(football.clubSeason(999, '2003/04')).toBeNull()
  })

  it('tracks watched progress and full-match footage', () => {
    football.saveJournal(101, { watchedAt: '2026-12-01T20:00:00.000Z' })
    football.saveJournal(103, { watchedAt: '2026-12-02T20:00:00.000Z', rating: 4 })
    football.saveMedia({ title: 'Full match', kind: 'fullMatch', url: 'https://footballia.eu/matches/x', links: [{ entityKind: 'match', entityId: 104 }] })
    football.saveMedia({ title: 'Goals', kind: 'highlight', url: 'https://example.com/y', links: [{ entityKind: 'match', entityId: 106 }] })
    const season = football.clubSeason(1, '2003/04')!
    expect(season.watchedCount).toBe(2)
    expect(season.nextUnwatchedId).toBe(104)
    expect(season.fullMatchIds).toEqual([104])
  })

  it('offers Continue only for followed clubs with unwatched matches left', () => {
    football.saveJournal(101, { watchedAt: '2026-12-01T20:00:00.000Z' })
    expect(football.continueWatching()).toEqual([])
    football.setFavorite('team', 1, true)
    const [entry] = football.continueWatching()
    expect(entry).toMatchObject({ seasonKey: '2003/04', watched: 1, total: 4 })
    expect(entry.team.id).toBe(1)
    expect(entry.next.id).toBe(103)
    expect(football.overview().continueWatching).toHaveLength(1)
    for (const id of [103, 104, 106]) football.saveJournal(id, { watchedAt: '2026-12-03T20:00:00.000Z' })
    expect(football.continueWatching()).toEqual([])
  })

  it('counts only played matches toward progress and the next match', () => {
    db.exec(`INSERT INTO football_match (id,title,season_id,home_team_id,away_team_id,match_date,status) VALUES
      (107,'United vs Arsenal',10,1,3,'2004-05-15','scheduled'),
      (108,'United vs Bolton',10,1,2,'2004-05-20','cancelled')`)
    for (const id of [101, 103, 104, 106]) football.saveJournal(id, { watchedAt: '2026-12-01T20:00:00.000Z' })
    const season = football.clubSeason(1, '2003/04')!
    expect(season.matches).toHaveLength(6)
    expect([season.playedCount, season.watchedCount, season.nextUnwatchedId]).toEqual([4, 4, null])
    football.setFavorite('team', 1, true)
    expect(football.continueWatching()).toEqual([])
  })

  it('writes only the journal fields it is given', () => {
    football.saveJournal(101, { watchedAt: '2026-12-01T20:00:00.000Z', rating: 3, note: 'Keep me' })
    football.updateJournal(101, { watchedAt: null })
    expect(football.getMatch(101)).toMatchObject({ watchedAt: null, rating: 3, note: 'Keep me' })
    // A rating marks an unwatched match watched; the note stays.
    football.updateJournal(101, { rating: 4.5 })
    expect(football.getMatch(101)?.watchedAt).toEqual(expect.stringMatching(/^\d{4}-/))
    expect(football.getMatch(101)).toMatchObject({ rating: 4.5, note: 'Keep me' })
    expect(() => football.updateJournal(101, { rating: 4.25 })).toThrow(/half-star/)
    football.updateJournal(101, { watchedAt: null, rating: null, note: '' })
    expect(db.prepare(`SELECT COUNT(*) AS n FROM football_match_journal WHERE match_id=101`).get()).toEqual({ n: 0 })
    expect(() => football.updateJournal(999, { watchedAt: null })).toThrow(/not found/)
  })

  it('orders same-day matches by ascending id when oldest first', () => {
    expect(football.listMatches({ seasonId: 10, oldestFirst: true }).map((match) => match.id)).toEqual([101, 102, 104, 105, 106])
  })
})

describe('table before a match', () => {
  it('counts only results dated before the match day, from the league season', () => {
    const table = football.getMatch(104)!.tableBefore!
    // 2003-08-16 counts; the 2003-09-21 fixtures (including this one) do not.
    expect(table.matchesCounted).toBe(2)
    expect(table.pointsForWin).toBe(3)
    expect(table.rows.map((row) => [row.team.name, row.position, row.points])).toEqual([
      ['Manchester United', 1, 3],
      ['Arsenal', 2, 3],
      ['Chelsea', 3, 0],
      ['Bolton Wanderers', 4, 0]
    ])
    expect(table.rows[0].form).toEqual(['W'])
  })

  it('is absent for a cup competition', () => {
    expect(football.getMatch(103)!.tableBefore).toBeNull()
  })

  it('uses the points rule passed in and lists teams yet to play', () => {
    const { lines, matchesCounted } = footballTableBefore(
      [
        { id: 1, matchDate: '1979-08-18', homeTeamId: 1, awayTeamId: 2, homeScore: 2, awayScore: 0 },
        { id: 2, matchDate: '1979-08-25', homeTeamId: 2, awayTeamId: 1, homeScore: 1, awayScore: 1 },
        { id: 3, matchDate: '1979-09-01', homeTeamId: 1, awayTeamId: 3, homeScore: null, awayScore: null }
      ],
      '1979-09-01',
      2,
      [1, 2, 3]
    )
    expect(matchesCounted).toBe(2)
    expect(lines.map((line) => [line.teamId, line.points, line.played])).toEqual([[1, 3, 2], [2, 1, 2], [3, 0, 0]])
    expect(lines[0].form).toEqual(['W', 'D'])
  })
})

describe('footage and route helpers', () => {
  it('names the site a footage link opens', () => {
    expect(footballFootageSource('https://footballia.eu/matches/abc')).toBe('Footballia')
    expect(footballFootageSource('https://www.premierleague.com/match/6014')).toBe('Premier League')
    expect(footballFootageSource('https://www.manutd.com/en/mutv/detail/x')).toBe('MUTV')
    expect(footballFootageSource('https://videos.example.org/a')).toBe('videos.example.org')
    expect(footballFootageSource('not a url')).toBe('link')
  })

  it('titles footage with both clubs and the date', () => {
    expect(footballFootageTitle({ home: { name: 'Manchester United' }, away: { name: 'Bolton Wanderers' }, matchDate: '2003-08-16' }))
      .toBe('Manchester United v Bolton Wanderers, 16 Aug 2003')
  })

  it('round-trips a season key through a route segment', () => {
    expect(footballSeasonRouteKey('2003/04')).toBe('2003-04')
    expect(footballSeasonKeyFromRoute('2003-04')).toBe('2003/04')
    expect(footballSeasonKeyFromRoute('2006')).toBe('2006')
  })
})

describe('setup after the cups were added', () => {
  it('reports History as pending for an archive with the league but no cups', () => {
    db.prepare(`INSERT INTO settings (key,value) VALUES ('football.setup.history','2026-11-01T00:00:00.000Z')`).run()
    expect(football.setupState().history).toBeNull()
    const id = (key: string) => (db.prepare(`SELECT id FROM football_competition WHERE key=?`).get(key) as { id: number }).id
    // Season rows alone (the Wikipedia honours step creates them) do not count: matches do.
    db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (20,?,'2003/04','2003/04')`).run(id('fa-cup'))
    db.prepare(`INSERT INTO football_season (id,competition_id,key,label) VALUES (21,?,'2003/04','2003/04')`).run(id('league-cup'))
    expect(football.setupState().history).toBeNull()
    db.exec(`
      INSERT INTO football_match (title,season_id,home_team_id,away_team_id,match_date,status,home_score,away_score) VALUES
        ('Villa vs United',20,3,1,'2004-01-04','finished',1,2),
        ('Leeds vs United',21,2,1,'2003-10-28','finished',1,1);
    `)
    expect(football.setupState().history).toBe('2026-11-01T00:00:00.000Z')
  })
})
