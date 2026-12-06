import { describe, expect, it } from 'vitest'
import {
  assertBoundedArchive,
  attachInternationalScorers,
  buildFootballLedger,
  footballPointsForWin,
  isoDate,
  parseApiFootballEvents,
  parseApiFootballFixture,
  parseApiFootballLineups,
  parseEngsoccerCsv,
  engsoccerCupStage,
  engsoccerTeamIds,
  keepTopFlightTies,
  parseInternationalResultsCsv,
  parseInternationalScorersCsv,
  parseOpenFootballJson,
  parseOpenFootballTxt,
  parseStatsBombCompetitionSeasons,
  parseStatsBombEvents,
  parseStatsBombLineups,
  parseStatsBombMatches,
  parseWyscoutEvents,
  parseWyscoutPack
} from '../src/main/football/sources'
import {
  parseWikimediaHonours,
  wikimediaHonoursComplete,
  wikimediaPlainText
} from '../src/main/football/wikimedia'
import { FOOTBALL_WIKIMEDIA_MANIFEST } from '../src/shared/football'
import {
  escapeFootballLike,
  validateFootballExternalLink,
  validateFootballRelativePath
} from '../src/shared/football'

import {
  csvFields,
  linkTmGames,
  tmEventFromRow,
  tmGameFromRow,
  tmSeasonKey
} from '../src/main/football/transfermarkt'

describe('Football source adapters', () => {
  it('adapts heterogeneous engsoccer headers and filters England to tier one', () => {
    const rows = parseEngsoccerCsv({
      text: 'Season,Date,tier,home,visitor,hgoal,vgoal\n1992,15/08/1992,1,Arsenal,Norwich,2,4\n1992,15/08/1992,2,Bristol Rovers,Wigan,1,0\n',
      competitionKey: 'premier-league',
      sourceUrl: 'fixture.csv',
      fingerprint: 'abc',
      tierOneOnly: true
    })
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({
      date: '1992-08-15', seasonKey: '1992/93', homeScore: 2, awayScore: 4
    })
    expect(() => parseEngsoccerCsv({
      text: 'when,club_a,club_b\n1992,x,y\n',
      competitionKey: 'la-liga', sourceUrl: 'x', fingerprint: 'x'
    })).toThrow(/header missing/i)
  })

  it('parses OpenFootball JSON score variants and never treats absent scorers as nil goals', () => {
    const rows = parseOpenFootballJson({
      text: JSON.stringify({ rounds: [{ name: 'Final', matches: [{ date: '2024-06-01', team1: 'A', team2: 'B', score: { ft: [2, 1], pen: [5, 4] } }] }] }),
      competitionKey: 'champions-league', seasonKey: '2023/24', sourceUrl: 'x', fingerprint: 'r1'
    })
    expect(rows[0]).toMatchObject({ homeScore: 2, awayScore: 1, homePenalties: 5, awayPenalties: 4, goals: null })
  })

  it('keeps missing score values null while preserving an explicit nil-nil result', () => {
    const base = {
      match_id: 7,
      match_date: '2004-05-15',
      home_team: { home_team_id: 1, home_team_name: 'A' },
      away_team: { away_team_id: 2, away_team_name: 'B' }
    }
    const missing = parseStatsBombMatches({
      raw: [{ ...base, home_score: null, away_score: null }],
      competitionKey: 'premier-league', seasonKey: '2003/04', sourceUrl: 'x', fingerprint: 'x'
    })[0]
    const nilNil = parseStatsBombMatches({
      raw: [{ ...base, home_score: 0, away_score: 0 }],
      competitionKey: 'premier-league', seasonKey: '2003/04', sourceUrl: 'x', fingerprint: 'x'
    })[0]
    expect(missing).toMatchObject({ status: 'scheduled', homeScore: null, awayScore: null })
    expect(nilNil).toMatchObject({ status: 'finished', homeScore: 0, awayScore: 0 })

    const api = parseApiFootballFixture({
      fixture: { id: 8, date: '2026-05-30T19:00:00Z', status: { short: 'NS' } },
      league: { season: 2025, round: 'Final' },
      teams: { home: { id: 1, name: 'A' }, away: { id: 2, name: 'B' } },
      goals: { home: false, away: -1 },
      score: { halftime: { home: null, away: null } }
    }, 'champions-league')
    expect(api).toMatchObject({ homeScore: null, awayScore: null, homeHalfTime: null })
  })

  it('rejects impossible calendar dates and incomplete scorer sides', () => {
    expect(() => isoDate('2026-99-99')).toThrow(/invalid football match date/i)
    expect(() => isoDate('31/02/2026')).toThrow(/invalid football match date/i)
    expect(() => parseStatsBombMatches({
      raw: [{
        match_id: 9,
        match_date: '2026-02-30',
        home_team: { home_team_id: 1, home_team_name: 'A' },
        away_team: { away_team_id: 2, away_team_name: 'B' }
      }],
      competitionKey: 'premier-league', seasonKey: '2025/26', sourceUrl: 'x', fingerprint: 'x'
    })).toThrow(/invalid football match date/i)
    expect(() => parseApiFootballFixture({
      fixture: { id: 9, date: '2026-02-30T19:00:00Z', status: { short: 'NS' } },
      league: { season: 2025 },
      teams: { home: { id: 1, name: 'A' }, away: { id: 2, name: 'B' } }
    }, 'premier-league')).toThrow(/invalid football match date/i)
    const rows = parseOpenFootballJson({
      text: JSON.stringify({ matches: [{
        date: '2026-01-01', team1: 'A', team2: 'B', score: { ft: [1, 0] },
        goals1: [{ name: 'Scorer', minute: 1 }]
      }] }),
      competitionKey: 'premier-league', seasonKey: '2025/26', sourceUrl: 'x', fingerprint: 'x'
    })
    expect(rows[0].goals).toBeNull()
  })

  it('keeps engsoccer half-time, extra-time and shootout phases distinct', () => {
    const rows = parseEngsoccerCsv({
      text: 'Season,Date,round,home,visitor,FT,HT,aet,pens,hgoal,vgoal,tothgoal,totvgoal\n2015,28/05/2016,final,A,B,1-1,0-0,true,5-4,1,1,2,2\n',
      competitionKey: 'champions-league',
      sourceUrl: 'fixture.csv',
      fingerprint: 'phases'
    })
    expect(rows[0]).toMatchObject({
      seasonKey: '2015/16',
      stage: 'final',
      homeScore: 2,
      awayScore: 2,
      homeHalfTime: 0,
      awayHalfTime: 0,
      homeExtraTime: 2,
      awayExtraTime: 2,
      homePenalties: 5,
      awayPenalties: 4
    })
  })

  it('reads an after-extra-time score ending in 0 as extra time, and NA as none', () => {
    const rows = parseEngsoccerCsv({
      text: [
        'Season,Date,round,home,visitor,FT,HT,aet,pens,hgoal,vgoal,aethgoal,aetvgoal',
        '1990,10/10/1990,R1,A,B,0-0,0-0,1-0,NA,0,0,1,0',
        '1990,11/10/1990,R1,C,D,2-1,1-1,NA,NA,2,1,NA,NA'
      ].join('\n') + '\n',
      competitionKey: 'champions-league',
      sourceUrl: 'fixture.csv',
      fingerprint: 'aet-zero'
    })
    expect(rows.map((row) => [row.homeExtraTime, row.awayExtraTime])).toEqual([[1, 0], [null, null]])
  })

  it('parses the engsoccerdata FA Cup and League Cup files into bracket stages', () => {
    const fa = parseEngsoccerCsv({
      text: [
        'Date,Season,home,visitor,FT,hgoal,vgoal,round,tie,aet,pen,pens,hp,vp,Venue,attendance,nonmatch,notes,neutral',
        '2004-01-04,2003,Aston Villa,Manchester United,1-2,1,2,3,initial,NA,NA,NA,NA,NA,NA,NA,NA,NA,NA',
        '2004-04-03,2003,Manchester United,Arsenal,1-0,1,0,s,initial,NA,NA,NA,NA,NA,NA,"39,939",NA,NA,yes',
        '2004-05-22,2003,Manchester United,Millwall,3-0,3,0,f,initial,NA,NA,NA,NA,NA,NA,"71,350",NA,NA,yes',
        '2005-05-21,2004,Arsenal,Manchester United,0-0,0,0,f,initial,yes,yes,5-4 Arsenal,5,4,NA,NA,NA,NA,yes',
        '1990-01-06,1989,Barnet,Bye,0-0,0,0,1,initial,NA,NA,NA,NA,NA,NA,NA,Bye,NA,NA'
      ].join('\n'),
      competitionKey: 'fa-cup', sourceUrl: 'facup.csv', fingerprint: 'fa'
    })
    expect(fa).toHaveLength(4)
    expect(fa.map((row) => [row.seasonKey, row.stage])).toEqual([
      ['2003/04', 'Round 3'], ['2003/04', 'Semi-final'], ['2003/04', 'Final'], ['2004/05', 'Final']
    ])
    // Shoot-out counts come from the home/visitor columns, never the winner-first text.
    expect(fa[3]).toMatchObject({ homePenalties: 5, awayPenalties: 4 })

    const league = parseEngsoccerCsv({
      text: [
        'Date,Season,home,visitor,FT,hgoal,vgoal,round,tie,leg,aet,pens,Venue,attendance,northsouth',
        '2003-10-28,2003,Leeds United,Manchester United,1-1,1,1,3,initial,0,NA,NA,NA,37546,NA',
        '2017-08-22,2017,Brighton and Hove Albion,Barnet,1-0,1,0,2,initial,0,NA,NA,NA,NA,NA'
      ].join('\n'),
      competitionKey: 'league-cup', sourceUrl: 'leaguecup.csv', fingerprint: 'lc'
    })
    expect(league[0]).toMatchObject({ seasonKey: '2003/04', stage: 'Round 3', homeScore: 1, awayScore: 1 })
    // The League Cup spells Brighton differently from england.csv; both must be one club.
    expect(league[1].home).toMatchObject({ name: 'Brighton & Hove Albion', sourceId: 'brighton hove albion' })

    const topFlight = engsoccerTeamIds(parseEngsoccerCsv({
      text: 'Season,Date,tier,home,visitor,hgoal,vgoal\n2003,16/08/2003,1,Manchester United,Bolton Wanderers,4,0\n2017,12/08/2017,1,Brighton & Hove Albion,Manchester City,0,2\n',
      competitionKey: 'premier-league', sourceUrl: 'england.csv', fingerprint: 'e', tierOneOnly: true
    }))
    const kept = keepTopFlightTies([...fa, ...league], topFlight)
    expect(kept).toHaveLength(6)
    const early = keepTopFlightTies(parseEngsoccerCsv({
      text: 'Date,Season,home,visitor,FT,hgoal,vgoal,round\n1871-11-11,1871,Barnes,Civil Service,2-0,2,0,1\n1872-03-16,1871,Wanderers,Royal Engineers,1-0,1,0,f\n',
      competitionKey: 'fa-cup', sourceUrl: 'facup.csv', fingerprint: 'old'
    }), topFlight)
    // A non-league-only tie goes; a final always stays.
    expect(early.map((row) => row.home.name)).toEqual(['Wanderers'])
    expect(engsoccerCupStage('6')).toBe('Round 6')
    expect(engsoccerCupStage('semi')).toBe('Semi-final')
    expect(engsoccerCupStage(null)).toBeNull()
  })

  it('parses Football.TXT stoppage time, own goals, penalties and shootouts', () => {
    const rows = parseOpenFootballTxt({
      text: '= Final\n2024-05-22\nAtalanta v Leverkusen 3-0 (pens 5-4)\n(Lookman 12\', Lookman 45+2\' (pen), Tah 70\' (og); )\n',
      competitionKey: 'europa-league', seasonKey: '2023/24', sourceUrl: 'x', fingerprint: 'r2'
    })
    expect(rows[0].goals).toEqual(expect.arrayContaining([
      expect.objectContaining({ minute: 45, extraMinute: 2, penalty: true }),
      expect.objectContaining({ ownGoal: true })
    ]))
    expect(rows[0]).toMatchObject({ homePenalties: 5, awayPenalties: 4 })
  })

  it('joins international scorers only to one exact date/home/away match', () => {
    const results = parseInternationalResultsCsv('date,home_team,away_team,home_score,away_score,tournament\n2022-12-18,Argentina,France,3,3,FIFA World Cup\n2022-12-18,Argentina,France,3,3,Friendly\n')
    const scorers = parseInternationalScorersCsv('date,home_team,away_team,team,scorer,minute,own_goal,penalty\n2022-12-18,Argentina,France,Argentina,Lionel Messi,23,false,true\n')
    expect(attachInternationalScorers(results, scorers).size).toBe(0)
    expect(attachInternationalScorers(results.slice(0, 1), scorers).get(0)?.[0]).toMatchObject({ scorer: 'Lionel Messi', penalty: true })
  })

  it('keeps API-Football score phases, source player ids and lineup roles', () => {
    const fixture = parseApiFootballFixture({
      fixture: { id: 7, date: '2026-05-30T19:00:00Z', status: { short: 'PEN' } },
      league: { season: 2025, round: 'Final' },
      teams: { home: { id: 1, name: 'A' }, away: { id: 2, name: 'B' } },
      goals: { home: 1, away: 1 },
      score: { halftime: { home: 0, away: 0 }, extratime: { home: 1, away: 1 }, penalty: { home: 5, away: 4 } }
    }, 'champions-league')
    expect(fixture).toMatchObject({
      status: 'finished', seasonKey: '2025/26', homeExtraTime: 1, homePenalties: 5
    })
    expect(parseApiFootballEvents([{ type: 'Goal', detail: 'Penalty', team: { id: 1 }, player: { id: 9, name: 'Player' }, time: { elapsed: 90, extra: 3 } }], '1')[0])
      .toMatchObject({ team: 'home', playerSourceId: '9', minute: 90, extraMinute: 3, penalty: true })
    const lineups = parseApiFootballLineups([{
      team: { id: 1 },
      coach: { id: 99, name: 'Manager' },
      startXI: [{ player: { id: 9, name: 'Player', number: 10, pos: 'F', captain: true } }],
      substitutes: []
    }])
    expect(lineups).toEqual(expect.arrayContaining([
      expect.objectContaining({ personSourceId: '99', role: 'manager', position: 'Head coach' }),
      expect.objectContaining({ personSourceId: '9', role: 'player', starter: true, captain: true })
    ]))
  })

  it('adapts StatsBomb competition, match, goal and lineup shapes', () => {
    const competitions = parseStatsBombCompetitionSeasons([{
      competition_id: 2,
      season_id: 44,
      competition_name: 'Premier League',
      season_name: '2003/2004',
      country_name: 'England',
      competition_gender: 'male'
    }])
    expect(competitions[0]).toMatchObject({ competitionId: 2, seasonId: 44, gender: 'male' })
    const matches = parseStatsBombMatches({
      raw: [{
        match_id: 7,
        match_date: '2004-05-15',
        home_team: { home_team_id: 1, home_team_name: 'Arsenal' },
        away_team: { away_team_id: 2, away_team_name: 'Leicester City' },
        home_score: 2,
        away_score: 1,
        competition_stage: { name: 'Regular Season' },
        match_week: 38
      }],
      competitionKey: 'premier-league',
      seasonKey: '2003/04',
      sourceUrl: 'statsbomb',
      fingerprint: 'sb'
    })
    expect(matches[0]).toMatchObject({ sourceId: '7', homeScore: 2, stage: 'Regular Season' })
    expect(parseStatsBombEvents([{
      type: { name: 'Shot' },
      team: { id: 1 },
      player: { id: 9, name: 'Player' },
      minute: 92,
      period: 2,
      shot: { outcome: { name: 'Goal' }, type: { name: 'Penalty' } }
    }], '1')[0]).toMatchObject({
      team: 'home', playerSourceId: '9', minute: 90, extraMinute: 2, penalty: true
    })
    expect(parseStatsBombLineups([{
      team_id: 1,
      lineup: [{
        player_id: 9,
        player_name: 'Player',
        jersey_number: 10,
        positions: [{ position: 'Center Forward', from: '00:00', start_reason: 'Starting XI' }]
      }]
    }])[0]).toMatchObject({ teamSourceId: '1', starter: true, shirt: 10 })
  })

  it('adapts the fixed Wyscout pack and preserves stoppage, penalty and own-goal facts', () => {
    const pack = parseWyscoutPack({
      teams: [{ wyId: 1, name: 'A' }, { wyId: 2, name: 'B' }],
      players: [{ wyId: 9, shortName: 'Player' }],
      matches: [{
        wyId: 77,
        dateutc: '2018-05-01 18:00:00',
        status: 'Played',
        duration: 'Penalities',
        roundID: 4,
        gameweek: 38,
        teamsData: {
          1: { side: 'home', teamId: 1, score: 1, scoreHT: 0, scoreET: 1, scoreP: 5, lineup: [{ playerId: 9, shirtNumber: 10 }], bench: [] },
          2: { side: 'away', teamId: 2, score: 1, scoreHT: 0, scoreET: 1, scoreP: 4, lineup: [], bench: [] }
        }
      }],
      competitionKey: 'premier-league',
      seasonKey: '2017/18',
      sourceUrl: 'wyscout',
      fingerprint: 'wy'
    })
    expect(pack.matches[0]).toMatchObject({ homeScore: 1, homePenalties: 5 })
    expect(pack.lineups.get('77')?.[0]).toMatchObject({ personSourceId: '9', starter: true })
    const goals = parseWyscoutEvents([{
      eventName: 'Shot',
      subEventName: 'Penalty',
      matchId: 77,
      playerId: 9,
      teamId: 1,
      matchPeriod: '2H',
      eventSec: 2760,
      tags: [{ id: 102 }]
    }], new Map([['77', '1']]), new Map([['9', 'Player']]))
    expect(goals.get('77')?.[0]).toMatchObject({
      team: 'away', minute: 90, extraMinute: 1, ownGoal: true, penalty: true
    })
  })

  it('builds domestic ledgers without pretending their order is official', () => {
    expect(footballPointsForWin('premier-league', '1980/81')).toBe(2)
    expect(footballPointsForWin('premier-league', '1981/82')).toBe(3)
    const rows = buildFootballLedger([
      { homeTeamId: 1, awayTeamId: 2, homeScore: 2, awayScore: 0 },
      { homeTeamId: 2, awayTeamId: 1, homeScore: 1, awayScore: 1 }
    ], 3)
    expect(rows.find((row) => row.teamId === 1)).toMatchObject({ played: 2, won: 1, drawn: 1, goalsFor: 3, goalsAgainst: 1, points: 4 })
  })

  it('extracts explicit Wikimedia winners and runners-up from manifested tables', () => {
    const text = `{| class="wikitable"\n! Season !! Winners !! Runners-up\n|-\n| 2022–23 || [[Manchester City F.C.|Manchester City]] || [[Arsenal F.C.|Arsenal]]\n|-\n| 2023–24 || [[Manchester City F.C.|Manchester City]] || [[Arsenal F.C.|Arsenal]]\n|-\n| 2024–25 || [[Liverpool F.C.|Liverpool]] || —\n|}\n\nA long narrative paragraph about the competition history that is deliberately plain text after extraction.`
    expect(parseWikimediaHonours(text, ['winners'], ['runners-up'])).toEqual([
      { seasonKey: '2022/23', seasonLabel: '2022/23', winners: ['Manchester City'], runnersUp: ['Arsenal'] },
      { seasonKey: '2023/24', seasonLabel: '2023/24', winners: ['Manchester City'], runnersUp: ['Arsenal'] },
      { seasonKey: '2024/25', seasonLabel: '2024/25', winners: ['Liverpool'], runnersUp: [] }
    ])
    expect(wikimediaPlainText(text)).not.toContain('{|')
  })

  it('reads the live champions-list table styles: attributes, row headers, flags and notes', () => {
    const league = [
      '{| class="wikitable sortable"', '|-', '!width="80"|Season', '!width="250"|Champions (number of titles)',
      '!width="250|Runners-up (number of times)', '|-', '! colspan="3" |Football League (1888–1892)', '|-',
      '|style="text-align: center;"|[[1888–89 Football League|1888–89]]',
      '|[[Preston North End F.C.|Preston North End]]{{efn|name=facup|Also won the [[FA Cup]]}} {{small|(1)}}',
      '|[[Aston Villa F.C.|Aston Villa]] {{small|(1)}}', '|-', '|style="text-align: center;"|[[1915–16 Football League|1915–16]]',
      '|colspan="2" style="text-align: center;" |League suspended due to the First World War', '|}'
    ].join('\n')
    expect(parseWikimediaHonours(league, ['champions'], ['runners-up'])).toEqual([
      { seasonKey: '1888/89', seasonLabel: '1888/89', winners: ['Preston North End'], runnersUp: ['Aston Villa'] }
    ])
    const replayed = '{| class="wikitable"\n! Season !! Winners !! Runners-up\n|-\n| 1959–60 || [[Real Madrid CF|Real Madrid]]{{efn|The first final was abandoned and replayed}} || [[Eintracht Frankfurt]]\n|}'
    expect(parseWikimediaHonours(replayed, ['winners'], ['runners-up'])).toEqual([
      { seasonKey: '1959/60', seasonLabel: '1959/60', winners: ['Real Madrid'], runnersUp: ['Eintracht Frankfurt'] }
    ])
    const finals = [
      '{|class="sortable plainrowheaders wikitable"', '|-', '!scope="col"| Year', '!scope="col"width=110px| Winners',
      '!scope="col"| Runners-up', '|-', '!scope="row" style="text-align:center"| [[1966 FIFA World Cup|1966]]',
      '|align=right| {{fb-rt|ENG}}', '| {{sort|Germany, West|{{fb|FRG}}}}', '|}'
    ].join('\n')
    expect(parseWikimediaHonours(finals, ['winners'], ['runners-up'])).toEqual([
      { seasonKey: '1966', seasonLabel: '1966', winners: ['England'], runnersUp: ['West Germany'] }
    ])
    const plain = '{| class="wikitable" width=90%;\n!width=8%|Season\n!width=20%|Winners\n!width=20%|Second place\n|- \n| [[1899 Italian Football Championship|1899]] || Genoa (2) || Internazionale Torino\n|}'
    expect(parseWikimediaHonours(plain, ['winners'], ['second place'])[0]).toMatchObject({
      seasonKey: '1899', winners: ['Genoa'], runnersUp: ['Internazionale Torino']
    })
    // The EFL Cup list names its edition column "Final" and gives the year of the final;
    // a two-legged final's second-leg and aggregate rows carry no year and are skipped.
    const leagueCup = [
      '{| class="wikitable sortable plainrowheaders"', '|-',
      '!scope="col"|Final', '!scope="col"|Winners', '!scope="col"|Score', '!scope="col"|Runners-up', '|-',
      '!rowspan="3" scope="row"|[[1961 Football League Cup final|1961]]', '|rowspan="2"|[[Aston Villa F.C.|Aston Villa]] (1)', '|0–2', '|rowspan="2"|[[Rotherham United F.C.|Rotherham United]]', '|-',
      '|3–0<sup>{{dagger}}</sup>', '|-', '|colspan="5"|Aston Villa won 3–2 on aggregate', '|-',
      '!scope="row"|[[2006 Football League Cup final|2006]]', '|[[Manchester United F.C.|Manchester United]] (2)', '|4–0', '|[[Wigan Athletic F.C.|Wigan Athletic]]', '|}'
    ].join('\n')
    const efl = FOOTBALL_WIKIMEDIA_MANIFEST.find((item) => item.competitionKey === 'league-cup')!
    expect(parseWikimediaHonours(leagueCup, efl.winnerHeaders, efl.runnerUpHeaders, {
      seasonHeaders: efl.seasonHeaders, seasonFromFinalYear: efl.seasonFromFinalYear
    })).toEqual([
      { seasonKey: '1960/61', seasonLabel: '1960/61', winners: ['Aston Villa'], runnersUp: ['Rotherham United'] },
      { seasonKey: '2005/06', seasonLabel: '2005/06', winners: ['Manchester United'], runnersUp: ['Wigan Athletic'] }
    ])
  })

  it('parses Transfermarkt rows and links games to archive matches by date, score and learned clubs', () => {
    expect(csvFields('"1","Arsenal FC","a ""quoted"", name",,"2"')).toEqual(['1', 'Arsenal FC', 'a "quoted", name', '', '2'])
    expect(tmSeasonKey('premier-league', '2023', '2024-05-19')).toBe('2023/24')
    expect(tmSeasonKey('world-cup', '2009', '2010-06-26')).toBe('2010')
    const game = (id: string, date: string, home: string, away: string, hg: number, ag: number, homeName = `${home} FC`, awayName = `${away} FC`) =>
      tmGameFromRow({ game_id: id, competition_id: 'GB1', season: '2023', date, home_club_id: home, away_club_id: away,
        home_club_goals: String(hg), away_club_goals: String(ag), home_club_name: homeName, away_club_name: awayName,
        referee: 'Michael Oliver', home_club_formation: '4-3-3', stadium: 'Emirates Stadium', attendance: '59984' })!
    expect(game('1', '2023-08-12', '11', '703', 2, 1)).toMatchObject({ seasonKey: '2023/24', referee: 'Michael Oliver', attendance: 59984 })
    expect(tmGameFromRow({ game_id: '9', competition_id: 'FR1', season: '2023', date: '2023-08-12' })).toBeNull()

    const archive = [
      { id: 100, date: '2023-08-12', homeTeamId: 1, awayTeamId: 2, homeName: 'Arsenal', awayName: 'Nottingham Forest', homeScore: 2, awayScore: 1 },
      { id: 101, date: '2023-08-12', homeTeamId: 3, awayTeamId: 4, homeName: 'Bournemouth', awayName: 'West Ham United', homeScore: 1, awayScore: 1 },
      { id: 102, date: '2023-08-21', homeTeamId: 2, awayTeamId: 3, homeName: 'Nottingham Forest', awayName: 'Bournemouth', homeScore: 0, awayScore: 0 },
      { id: 103, date: '2023-08-27', homeTeamId: 4, awayTeamId: 1, homeName: 'West Ham United', awayName: 'Arsenal', homeScore: 3, awayScore: 3 }
    ]
    const linked = linkTmGames([
      game('a', '2023-08-12', '11', '703', 2, 1, 'Arsenal FC', 'Nottingham Forest'),
      game('b', '2023-08-12', '989', '379', 1, 1, 'AFC Bournemouth', 'West Ham United'),
      game('c', '2023-08-21', '703', '989', 0, 0, 'Nottingham Forest', 'AFC Bournemouth'),
      game('d', '2023-08-28', '379', '11', 3, 3, 'West Ham United', 'Arsenal FC')
    ], () => archive)
    expect(Object.fromEntries(linked.teamByClub)).toEqual({ '11': 1, '703': 2, '989': 3, '379': 4 })
    expect(Object.fromEntries(linked.matchByGame)).toEqual({ a: 100, b: 101, c: 102, d: 103 })

    expect(tmEventFromRow({ game_id: '1', type: 'Goals', minute: '62', club_id: '11', player_id: '5', player_assist_id: '7',
      description: ', Penalty, 3. Tournament Goal Assist: , Penalty: Fouled player' })).toMatchObject({ type: 'goal', penalty: true, ownGoal: false, relatedPlayerId: '7' })
    expect(tmEventFromRow({ game_id: '1', type: 'Goals', minute: '49', club_id: '11', player_id: '5', description: ', Own-goal Assist: , Shot on goal' }))
      .toMatchObject({ ownGoal: true, penalty: false })
    expect(tmEventFromRow({ game_id: '1', type: 'Cards', minute: '80', club_id: '11', player_id: '5', description: '2. Second yellow  , Foul' }))
      .toMatchObject({ type: 'card', detail: 'Second yellow' })
    expect(tmEventFromRow({ game_id: '1', type: 'Substitutions', minute: '70', club_id: '11', player_id: '5', player_in_id: '9', description: ', Tactical' }))
      .toMatchObject({ type: 'substitution', relatedPlayerId: '9', detail: 'Tactical' })
    expect(tmEventFromRow({ game_id: '1', type: 'Shootout', minute: '121', club_id: '11', player_id: '5', description: ', Saved' }))
      .toMatchObject({ type: 'shootout', detail: 'Saved' })
  })

  it('rejects a Wikimedia honours slice that loses its frozen boundary or row floor', () => {
    const entry = FOOTBALL_WIKIMEDIA_MANIFEST.find((item) => item.competitionKey === 'premier-league')!
    const complete = Array.from({ length: entry.minimumHonours }, (_, index) => ({
      seasonKey: index === 0 ? entry.firstSeasonKey : `${1900 + index}/${String(1901 + index).slice(-2)}`,
      seasonLabel: String(1900 + index),
      winners: ['Champion'],
      runnersUp: ['Runner-up']
    }))
    expect(wikimediaHonoursComplete(entry, complete)).toBe(true)
    expect(wikimediaHonoursComplete(entry, complete.slice(1))).toBe(false)
    expect(wikimediaHonoursComplete(entry, complete.slice(0, -1))).toBe(false)
  })

  it('enforces archive, path, LIKE and FotMob boundaries', () => {
    expect(() => assertBoundedArchive(101, 100)).toThrow(/exceeds/i)
    expect(escapeFootballLike('100%_club')).toBe('100\\%\\_club')
    expect(() => validateFootballRelativePath('../match.mkv')).toThrow(/inside/i)
    expect(validateFootballExternalLink('fotmob', 'https://www.fotmob.com/matches/a/b#1')).toContain('fotmob.com/matches')
    expect(() => validateFootballExternalLink('fotmob', 'https://example.com/matches/1')).toThrow(/fotmob.com/i)
  })
})

describe('match detail sources', () => {
  it('parses openfootball England cup files: pens, extra time, half time, skipped fixtures', async () => {
    const { parseOpenFootballEnglandCup } = await import('../src/main/football/sources')
    const text = [
      '= English FA Cup 2023/24',
      '# Teams      124',
      '▪ Round 1',
      '  Fri Nov 3 2023',
      '    19:45  Barnsley FC             v Horsham FC               3-3 (2-2)',
      '           Sheppey United          v Walsall FC               1-4',
      '           Sheffield Wednesday     v Bury FC                  [cancelled]',
      '▪ Semifinals',
      '  Sun Apr 21',
      '    15:30  Coventry City           v Manchester United        2-4 pen. 3-3 a.e.t. (3-3, 0-2)',
      '           Manchester United       v Rochdale AFC             5-3 pen. (1-1, 0-0)',
      '           Nottingham Forest       v Bristol City             1-2 a.e.t. (1-1)',
      '           Stevenage FC            v Watford FC               4-2 pen. 1-1 (0-1)',
      '▪ Final',
      '  Sat May 25',
      '    15:00  Manchester City         v Manchester United        1-2 (0-2)'
    ].join('\n')
    const rows = parseOpenFootballEnglandCup({ text, competitionKey: 'fa-cup', seasonKey: '2023/24', sourceUrl: 'x', fingerprint: 'f' })
    expect(rows.map((row) => [row.date, row.stage, row.home.name, row.away.name, row.homeScore, row.awayScore,
      row.homeExtraTime, row.homePenalties, row.awayPenalties, row.homeHalfTime, row.awayHalfTime])).toEqual([
      ['2023-11-03', 'Round 1', 'Barnsley FC', 'Horsham FC', 3, 3, null, null, null, 2, 2],
      ['2023-11-03', 'Round 1', 'Sheppey United', 'Walsall FC', 1, 4, null, null, null, null, null],
      ['2024-04-21', 'Semi-final', 'Coventry City', 'Manchester United', 3, 3, 3, 2, 4, 0, 2],
      ['2024-04-21', 'Semi-final', 'Manchester United', 'Rochdale AFC', 1, 1, null, 5, 3, 0, 0],
      ['2024-04-21', 'Semi-final', 'Nottingham Forest', 'Bristol City', 1, 2, 1, null, null, null, null],
      ['2024-04-21', 'Semi-final', 'Stevenage FC', 'Watford FC', 1, 1, null, 4, 2, 0, 1],
      ['2024-05-25', 'Final', 'Manchester City', 'Manchester United', 1, 2, null, null, null, 0, 2]
    ])
  })

  it('dates a yearless July or August cup tie after the turn of the year in the second year', async () => {
    const { parseOpenFootballEnglandCup } = await import('../src/main/football/sources')
    const text = [
      '= English FA Cup 2019/20',
      '▪ Round 1',
      '  Sat Nov 9 2019',
      '    15:00  Arsenal FC              v Chelsea FC               1-0',
      '▪ Quarterfinals',
      '  Sat Jun 27 2020',
      '    15:00  Leicester City          v Chelsea FC               0-1',
      '▪ Semifinals',
      '  Sat Jul 18',
      '    15:00  Arsenal FC              v Manchester City          2-0',
      '▪ Final',
      '  Sat Aug 1',
      '    15:00  Arsenal FC              v Chelsea FC               2-1'
    ].join('\n')
    const rows = parseOpenFootballEnglandCup({ text, competitionKey: 'fa-cup', seasonKey: '2019/20', sourceUrl: 'x', fingerprint: 'f' })
    expect(rows.map((row) => row.date)).toEqual(['2019-11-09', '2020-06-27', '2020-07-18', '2020-08-01'])
  })

  it('parses goals_time labels, minutes and the side of each goal', async () => {
    const { parseGoalsTimeCsv, parseGameLabel } = await import('../src/main/football/matchDetail')
    expect(parseGameLabel('Leeds United vs. Manchester United 2:3 n.V.\t\t\n\t(Hinspiel 1:1)')).toMatchObject({
      home: 'Leeds United', away: 'Manchester United', homeGoals: 2, awayGoals: 3, decided: 'extraTime'
    })
    expect(parseGameLabel('A vs. B 0:2 Wert.')?.decided).toBe('awarded')
    const csv = [
      'scoring_player,scoring_team,time,GH,GA,game,date,season',
      'Roque Junior,Leeds United,49,1,0,Leeds United vs. Manchester United 2:3 n.V.,2003-10-28,2003-2004',
      'David Bellion,Manchester United,78,1,1,Leeds United vs. Manchester United 2:3 n.V.,2003-10-28,2003-2004',
      'Chris Hargreaves,Manchester United,47,0,2,Northampton Town vs. Manchester United 0:3,2004-01-25,2003-2004',
      'Someone,Manchester United,90+4,0,3,Northampton Town vs. Manchester United 0:3,2004-01-25,2003-2004',
      'X,A,10,1,0,A vs. B 2:0 Wert.,2004-01-01,2003-2004'
    ].join('\n')
    const games = parseGoalsTimeCsv(csv, 'league-cup')
    expect(games).toHaveLength(2)
    expect(games[0]).toMatchObject({ seasonKey: '2003/04', homeName: 'Leeds United', homeGoals: 2, awayGoals: 3, decided: 'extraTime' })
    expect(games[0].goals.map((goal) => [goal.player, goal.side])).toEqual([['Roque Junior', 'home'], ['David Bellion', 'away']])
    expect(games[1].goals[1]).toMatchObject({ side: 'away', minute: 90, extraMinute: 4 })
  })

  it('parses goals_time2 cards, substitutions and own goals, pairing a split substitution', async () => {
    const { parseGoalsTime2Json, parseShortName } = await import('../src/main/football/matchDetail')
    const json = JSON.stringify([{
      league: 'england_premier-league-2003-2004', home: 'fc-southampton', away: 'newcastle-united', GH: 3, GA: 3, date: '2004-04-24',
      incident: { incidents: [
        { team: 'home', minute: "39'", incident_type: 'Own goal', player_name: 'Titus Bramble' },
        { team: 'away', minute: "38'", incident_type: 'Yellow Card', player_name: 'Bellamy C.' },
        { team: 'home', minute: "57'", incident_type: 'Substitution', player_out: 'Beattie J.', player_in: 'Phillips K.' },
        { team: 'away', minute: "70'", incident_type: 'Substitution - Out', player_name: 'Speed G.' },
        { team: 'away', minute: "70'", incident_type: 'Substitution - In', player_name: 'Ameobi S.' },
        { team: 'home', minute: "90+2'", incident_type: 'Red Card', player_name: 'Lundekvam C.' },
        { team: 'home', minute: "12'", incident_type: 'Goal', player_name: 'Beattie J.' }
      ] }
    }])
    const [game] = parseGoalsTime2Json(json, 'premier-league', '2003/04')
    expect(game).toMatchObject({ homeName: 'fc southampton', awayName: 'newcastle united', homeGoals: 3, seasonKey: '2003/04' })
    expect(game.incidents.map((item) => [item.kind, item.side, item.minute, item.extraMinute, item.player, item.playerIn])).toEqual([
      ['ownGoal', 'home', 39, null, 'Titus Bramble', null],
      ['yellow', 'away', 38, null, 'Bellamy C.', null],
      ['substitution', 'home', 57, null, 'Beattie J.', 'Phillips K.'],
      ['substitution', 'away', 70, null, 'Speed G.', 'Ameobi S.'],
      ['red', 'home', 90, 2, 'Lundekvam C.', null]
    ])
    expect(parseShortName('van Nistelrooy R.')).toEqual({ surname: 'van nistelrooy', initial: 'r' })
    expect(parseShortName('Solskjaer O. G.')).toEqual({ surname: 'solskjaer', initial: 'o' })
    expect(parseShortName('Titus Bramble')).toBeNull()
  })

  it('links a neutral-ground game listed the other way round, and an extra-time game by clubs', async () => {
    const { linkNamedGames, linkByTeams } = await import('../src/main/football/linkGames')
    const archive = [
      { id: 1, date: '2004-01-04', homeTeamId: 10, awayTeamId: 20, homeName: 'Aston Villa', awayName: 'Manchester United', homeScore: 1, awayScore: 2 },
      { id: 2, date: '2004-02-14', homeTeamId: 20, awayTeamId: 30, homeName: 'Manchester United', awayName: 'Manchester City', homeScore: 4, awayScore: 2 },
      { id: 3, date: '2004-04-03', homeTeamId: 20, awayTeamId: 40, homeName: 'Manchester United', awayName: 'Arsenal', homeScore: 1, awayScore: 0 },
      { id: 4, date: '2004-03-06', homeTeamId: 40, awayTeamId: 30, homeName: 'Arsenal', awayName: 'Manchester City', homeScore: 2, awayScore: 1 },
      { id: 5, date: '2004-03-20', homeTeamId: 10, awayTeamId: 40, homeName: 'Aston Villa', awayName: 'Arsenal', homeScore: 1, awayScore: 1 }
    ]
    const game = (gameId: string, date: string, home: string, away: string, hg: number, ag: number) => ({
      gameId, competitionKey: 'fa-cup' as const, seasonKey: '2003/04', date, homeClubId: home, awayClubId: away, homeName: home, awayName: away, homeGoals: hg, awayGoals: ag
    })
    const sourceGames = [
      game('a', '2004-01-04', 'Aston Villa', 'Manchester United', 1, 2),
      game('b', '2004-02-14', 'Manchester United', 'Manchester City', 4, 2),
      game('c', '2004-04-03', 'Arsenal FC', 'Manchester United', 0, 1),
      game('d', '2004-03-06', 'Arsenal FC', 'Manchester City', 2, 1)
    ]
    // Off by default: Transfermarkt writes home formations onto the home side.
    expect(linkNamedGames(sourceGames, () => archive).matchByGame.has('c')).toBe(false)
    const { matchByGame, swapped, teamByClub } = linkNamedGames(sourceGames, () => archive, { allowReversed: true })
    expect(matchByGame.get('c')).toBe(3)
    expect(swapped.has('c')).toBe(true)
    expect(swapped.has('a')).toBe(false)
    // Villa and Arsenal drew 1-1 after 90 minutes; the source has the 2-1 extra-time result.
    expect(linkByTeams(game('e', '2004-03-20', 'Aston Villa', 'Arsenal FC', 2, 1), teamByClub, archive, new Set())).toEqual({ matchId: 5, swapped: false })
    expect(linkByTeams(game('e', '2004-03-20', 'Aston Villa', 'Arsenal FC', 2, 1), teamByClub, archive, new Set([5]))).toBeNull()
  })
})
