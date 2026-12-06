import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import type { FootballMatchDetail, FootballTableBefore, FootballTableBeforeRow } from '@shared/types'
import { FootballFormGuide, FootballPanel, FootballTeamMark } from './FootballCommon'

/** Rows within two places of either club, so both are seen with their neighbours. */
function nearRows(rows: FootballTableBeforeRow[], teamIds: number[]): Set<number> {
  const keep = new Set<number>()
  rows.forEach((row, index) => {
    if (!teamIds.includes(row.team.id)) return
    for (let offset = -2; offset <= 2; offset++) {
      const near = rows[index + offset]
      if (near) keep.add(near.team.id)
    }
  })
  return keep
}

/** The league table on the morning of a match, calculated from earlier results. */
export default function FootballTableBeforePanel({ match, table }: { match: FootballMatchDetail; table: FootballTableBefore }) {
  const [full, setFull] = useState(false)
  const sides = [match.home.id, match.away.id]
  const near = nearRows(table.rows, sides)
  const shown = full ? table.rows : table.rows.filter((row) => near.has(row.team.id))
  return (
    <FootballPanel title="Table before kick-off">
      {table.matchesCounted === 0 ? (
        <p className="text-sm text-ink-muted">Opening day: no results yet this season.</p>
      ) : (
        <>
          <table className="w-full text-sm">
            <caption className="sr-only">League table before this match</caption>
            <thead>
              <tr className="text-left text-xs text-ink-muted">
                <th className="w-7 py-1 text-right font-normal">#</th>
                <th className="pl-2 font-normal">Club</th>
                <th className="w-7 text-right font-normal">P</th>
                <th className="w-9 text-right font-normal">GD</th>
                <th className="w-9 text-right font-normal">Pts</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row, index) => {
                const gap = index > 0 && row.position - shown[index - 1].position > 1
                const playing = sides.includes(row.team.id)
                return (
                  <Fragment key={row.team.id}>
                    {gap && <tr aria-hidden="true"><td colSpan={5} className="py-0.5 text-center text-xs text-ink-muted">...</td></tr>}
                    <tr className={playing ? 'bg-[rgb(var(--football-c)/0.12)] font-semibold' : ''}>
                      <td className="py-1 text-right tabular-nums text-ink-muted">{row.position}</td>
                      <td className="min-w-0 pl-2">
                        <Link to={`/football/team/${row.team.id}`} className="flex min-w-0 items-center gap-1.5 text-ink hover:text-signal-link">
                          <FootballTeamMark team={row.team} size="xs" />
                          <span className="truncate">{row.team.name}</span>
                        </Link>
                        {playing && row.form.length > 0 && <span className="mt-1 block"><FootballFormGuide results={row.form} /></span>}
                      </td>
                      <td className="text-right tabular-nums text-ink-secondary">{row.played}</td>
                      <td className="text-right tabular-nums text-ink-secondary">{row.goalDifference > 0 ? '+' : ''}{row.goalDifference}</td>
                      <td className="text-right tabular-nums text-ink">{row.points}</td>
                    </tr>
                  </Fragment>
                )
              })}
            </tbody>
          </table>
          {shown.length < table.rows.length || full ? (
            <button type="button" className="mt-2 text-xs text-signal-link hover:underline" onClick={() => setFull((value) => !value)}>
              {full ? 'Show only these clubs' : `Show all ${table.rows.length} clubs`}
            </button>
          ) : null}
        </>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        Calculated from {table.matchesCounted} earlier results ({table.pointsForWin} points a win). Point deductions are not applied.
      </p>
    </FootballPanel>
  )
}
