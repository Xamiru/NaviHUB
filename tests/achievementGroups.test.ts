import { beforeEach, describe, expect, it, vi } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'
import { achievementFamily, suggestDlcGroups } from '../src/main/achievementsCore'

// DLC sections of an achievement set. Steam has no achievement-to-DLC field,
// so NaviHUB suggests the trailing prefix runs Steam's own lists show and the
// user names them. The api names below are Steam's real lists, in its order.

let db: Database.Database
vi.mock('../src/main/db/connection', () => ({ getSqlite: () => db }))
const repo = await import('../src/main/repos/achievementRepo')

const WITCHER3_BASE = [
  'PRISONER_OF_HABIT', 'TOWER_TOPPLER', 'SHRIEKER', 'FEARLESS_VAMPIRE_SLAYER', 'WOODLAND_SPIRIT',
  'FIEND_OR_FOE', 'ASHES_TO_ASHES', 'THE_DOPPLER_EFFECT'
]
const range = (prefix: string, n: number): string[] =>
  Array.from({ length: n }, (_, i) => `${prefix}_${i + 1}`)

const rows = (names: string[]) =>
  names.map((apiName, i) => ({ id: i + 1, apiName, name: apiName.toLowerCase(), groupId: null }))

describe('suggestDlcGroups', () => {
  it('finds The Witcher 3 expansions as two runs, earliest first', () => {
    // 52 base achievements in the real list; enough base rows to outweigh the DLC.
    const base = [...WITCHER3_BASE, ...Array.from({ length: 44 }, (_, i) => `BASE${i}_X`)]
    const list = rows([...base, ...range('EP1', 13), ...range('EP2', 13)])
    const groups = suggestDlcGroups(list)
    expect(groups.map((g) => [g.key, g.achievementIds.length])).toEqual([
      ['EP1', 13],
      ['EP2', 13]
    ])
    expect(groups[0].achievementIds[0]).toBe(53)
    expect(groups[0].sample).toEqual(['ep1_1', 'ep1_2', 'ep1_3'])
  })

  it('finds Persona 3 Reload Episode Aigis after a base list that ends on a different family', () => {
    const base = Array.from({ length: 47 }, (_, i) => `ACH_BASE${i}_GOT`)
    const list = rows([
      ...base,
      'ACH_GET_RAREMEDAL_ALL',
      'ACH_PRGS_WILD',
      'ACH_PRGS_COCYTUS',
      'ACH_PRGS_CAINA',
      'ACH_PRGS_ANTENORA',
      'ACH_PRGS_PTOLOMEA',
      'ACH_PRGS_JUDECCA',
      'ACH_PRGS_EMPIREO',
      'ACH_PRGS_ENDING'
    ])
    const groups = suggestDlcGroups(list)
    expect(groups).toHaveLength(1)
    expect(groups[0].key).toBe('ACH_PRGS')
    expect(groups[0].achievementIds).toHaveLength(8)
  })

  it('suggests nothing for one family, a short tail, a family seen earlier, or a tail bigger than the game', () => {
    expect(suggestDlcGroups(rows(range('ACH', 60)))).toEqual([])
    expect(suggestDlcGroups(rows([...WITCHER3_BASE, 'DLC_A', 'DLC_B']))).toEqual([])
    expect(suggestDlcGroups(rows(['BOSS_1', ...WITCHER3_BASE, 'BOSS_2', 'BOSS_3', 'BOSS_4']))).toEqual([])
    expect(suggestDlcGroups(rows(['A_1', 'B_1', ...range('DLC', 5)]))).toEqual([])
  })

  it('does not take Steamworks default naming blocks for DLC', () => {
    const names = [
      ...Array.from({ length: 32 }, (_, i) => `NEW_ACHIEVEMENT_1_${i}`),
      ...Array.from({ length: 18 }, (_, i) => `NEW_ACHIEVEMENT_2_${i}`)
    ]
    expect(suggestDlcGroups(rows(names))).toEqual([])
  })

  it('suggests nothing once the user has grouped anything', () => {
    const list = rows([...WITCHER3_BASE, ...WITCHER3_BASE.map((n) => `X${n}`), ...range('EP1', 4)])
    list[0].groupId = 9 as unknown as null
    expect(suggestDlcGroups(list)).toEqual([])
  })

  it('takes the family from before the last underscore', () => {
    expect(achievementFamily('EP1_13')).toBe('EP1')
    expect(achievementFamily('ACH_PRGS_WILD')).toBe('ACH_PRGS')
    expect(achievementFamily('NOUNDERSCORE')).toBeNull()
    expect(achievementFamily('NEW_ACHIEVEMENT_2_17')).toBeNull()
  })
})

describe('achievement groups in the repo', () => {
  beforeEach(() => {
    db = createTestDb()
  })

  function trackedGame(names: string[]): number {
    const id = Number(
      db
        .prepare(
          `INSERT INTO media_item (media_type, title, exe_path) VALUES ('game', 'The Witcher 3', 'C:\\\\W3\\\\w3.exe')`
        )
        .run().lastInsertRowid
    )
    repo.upsertSchema(
      id,
      'steam',
      '292030',
      names.map((apiName) => ({
        apiName,
        name: apiName,
        description: null,
        hidden: false,
        iconPath: null,
        iconGrayPath: null,
        points: null,
        globalPct: null
      }))
    )
    return id
  }
  const idsOf = (mediaId: number, prefix: string): number[] =>
    repo
      .listInProviderOrder(mediaId)
      .filter((a) => a.apiName.startsWith(prefix))
      .map((a) => a.id)

  it('suggests, then groups, counts and lists sections in creation order', () => {
    const base = Array.from({ length: 10 }, (_, i) => `BASE${i}_X`)
    const id = trackedGame([...base, ...range('EP1', 3), ...range('EP2', 3)])
    expect(repo.listPayload(id).groupSuggestions.map((s) => s.key)).toEqual(['EP1', 'EP2'])

    const hos = repo.createGroup(id, ' Hearts of Stone ', idsOf(id, 'EP1_'))
    repo.createGroup(id, 'Blood and Wine', idsOf(id, 'EP2_'))
    db.prepare(
      `INSERT INTO achievement_unlock (achievement_id, unlocked_at, source) VALUES (?, datetime('now'), 'manual')`
    ).run(idsOf(id, 'EP1_')[0])

    const payload = repo.listPayload(id)
    expect(payload.groups).toEqual([
      { id: hos, name: 'Hearts of Stone', total: 3, unlocked: 1 },
      expect.objectContaining({ name: 'Blood and Wine', total: 3, unlocked: 0 })
    ])
    expect(payload.groupSuggestions).toEqual([])
    expect(payload.achievements.find((a) => a.apiName === 'EP1_1')?.groupId).toBe(hos)
    expect(payload.achievements.find((a) => a.apiName === 'BASE0_X')?.groupId).toBeNull()
    // Headline counts stay at the full set.
    expect(payload.summary.total).toBe(16)
  })

  it('moves achievements into a new group, drops the emptied one, renames and ungroups', () => {
    const id = trackedGame([...Array.from({ length: 6 }, (_, i) => `B${i}_X`), ...range('EP1', 3)])
    const first = repo.createGroup(id, 'DLC', idsOf(id, 'EP1_'))
    const second = repo.createGroup(id, 'Hearts of Stone', idsOf(id, 'EP1_'))
    expect(repo.listGroups(id).map((g) => g.id)).toEqual([second])

    repo.renameGroup(second, 'HoS')
    expect(repo.listGroups(id)[0].name).toBe('HoS')
    expect(() => repo.renameGroup(second, '  ')).toThrow(/name/)

    repo.deleteGroup(second)
    expect(repo.listGroups(id)).toEqual([])
    expect(() => repo.deleteGroup(second)).toThrow(/no longer exists/)
    expect(() => repo.renameGroup(second, 'Again')).toThrow(/no longer exists/)
    expect(repo.listForMedia(id).every((a) => a.groupId === null)).toBe(true)
    expect(first).not.toBe(second)
  })

  it('creates several sections all or nothing', () => {
    const id = trackedGame([...Array.from({ length: 6 }, (_, i) => `B${i}_X`), ...range('EP1', 3), ...range('EP2', 3)])
    expect(() =>
      repo.createGroups(id, [
        { name: 'Hearts of Stone', achievementIds: idsOf(id, 'EP1_') },
        { name: '', achievementIds: idsOf(id, 'EP2_') }
      ])
    ).toThrow(/name/)
    expect(repo.listGroups(id)).toEqual([])
    const made = repo.createGroups(id, [
      { name: 'Hearts of Stone', achievementIds: idsOf(id, 'EP1_') },
      { name: 'Blood and Wine', achievementIds: idsOf(id, 'EP2_') }
    ])
    expect(repo.listGroups(id).map((g) => g.id)).toEqual(made)
  })

  it('ignores another title’s ids and refuses an empty pick', () => {
    const a = trackedGame(['A_1', 'A_2'])
    const b = trackedGame(['B_1', 'B_2'])
    expect(() => repo.createGroup(a, 'DLC', idsOf(b, 'B_'))).toThrow(/at least one/)
    expect(() => repo.createGroup(a, '', idsOf(a, 'A_'))).toThrow(/name/)
  })

  it('a re-fetch that drops a section’s achievements removes the empty section; Stop tracking removes all', () => {
    const base = Array.from({ length: 6 }, (_, i) => `B${i}_X`)
    const id = trackedGame([...base, ...range('EP1', 3)])
    repo.createGroup(id, 'Hearts of Stone', idsOf(id, 'EP1_'))
    repo.upsertSchema(
      id,
      'steam',
      '292030',
      base.map((apiName) => ({
        apiName,
        name: apiName,
        description: null,
        hidden: false,
        iconPath: null,
        iconGrayPath: null,
        points: null,
        globalPct: null
      }))
    )
    expect(repo.listGroups(id)).toEqual([])

    repo.createGroup(id, 'Base slice', idsOf(id, 'B0'))
    repo.disable(id)
    expect(db.prepare('SELECT COUNT(*) AS n FROM achievement_group').get()).toEqual({ n: 0 })
  })
})
