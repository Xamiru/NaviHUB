import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../lib/api'
import { Field } from '../Field'
import { errorMessage } from '../../lib/toast'
import { qk } from '../../lib/queryKeys'
import { footballFootageSource, footballFootageTitle } from '@shared/football'
import type { FootballMatchDetail, FootballMedia } from '@shared/types'
import { footballClubMatchPath, footballClubSeasonPath } from './FootballCommon'

/** One button per full match: in-app play for a local file, the browser for a link. */
function WatchButton({ media, primary }: { media: FootballMedia; primary: boolean }) {
  const className = primary ? 'btn-primary' : 'btn'
  if (media.localPath) {
    return <Link to={`/watch/football/${media.id}`} className={className}>Watch full match</Link>
  }
  return (
    <button type="button" className={className} onClick={() => media.url && void api.football.openExternalLink('website', media.url)}>
      Watch on {media.url ? footballFootageSource(media.url) : 'the web'}
    </button>
  )
}

function AddFootageForm({ match, onSaved, onCancel }: { match: FootballMatchDetail; onSaved: () => Promise<void>; onCancel: () => void }) {
  const [url, setUrl] = useState('')
  const [localPath, setLocalPath] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  async function pick() {
    setError(null)
    try {
      const path = await api.football.pickMediaFile()
      if (path) {
        setLocalPath(path)
        setUrl('')
      }
    } catch (err) {
      setError(errorMessage(err))
    }
  }
  async function save() {
    setSaving(true)
    setError(null)
    try {
      await api.football.saveMedia({
        title: footballFootageTitle(match),
        kind: 'fullMatch',
        localPath,
        url: localPath ? null : url.trim(),
        note: null,
        links: [{ entityKind: 'match', entityId: match.id }]
      })
      await onSaved()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSaving(false)
    }
  }
  return (
    <form
      className="mt-3 rounded-lg border border-line-subtle bg-surface-panel/70 p-3"
      aria-label="Add full match"
      onSubmit={(event) => {
        event.preventDefault()
        if (localPath || url.trim()) void save()
      }}
    >
      <div className="flex flex-wrap items-end gap-2">
        <Field label="Link to the full match" className="min-w-64 flex-1">
          <input
            className="input"
            type="url"
            placeholder="https://footballia.eu/matches/..."
            value={localPath ? '' : url}
            disabled={!!localPath}
            onChange={(event) => setUrl(event.target.value)}
          />
        </Field>
        <span className="pb-2 text-xs text-ink-muted">or</span>
        <button type="button" className="btn" onClick={() => void pick()}>{localPath ? 'Change file' : 'Choose file'}</button>
        <button type="submit" className="btn-primary" disabled={saving || (!localPath && !url.trim())}>Save</button>
        <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
      {localPath && <p className="mt-2 truncate text-xs text-ink-secondary">File: {localPath}</p>}
      <p className="mt-2 text-xs text-ink-muted">
        Premier League Archive full replays start in 2008/09; Footballia or MUTV cover earlier seasons. Links open in your browser. Files must be inside your Football folder (Settings, Folders).
      </p>
      {error && <p role="alert" className="mt-2 text-xs text-signal-anomaly">{error}</p>}
    </form>
  )
}

/**
 * The watch loop under a match's score: open the full match, attach one in place,
 * mark it watched, and step to the previous or next match of the club's season.
 */
export default function FootballWatchBar({
  match,
  clubId,
  onChanged,
  beforeStep
}: {
  match: FootballMatchDetail
  clubId: number | null
  onChanged: () => Promise<void>
  /** Runs before Previous/Next leaves the match (the page saves an unsaved note). */
  beforeStep?: () => Promise<void>
}) {
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)
  const footage = match.media.filter((item) => item.kind === 'fullMatch')
  const season = useQuery({
    queryKey: qk.football.clubSeason(clubId ?? 0, match.seasonKey),
    queryFn: () => api.football.clubSeason(clubId!, match.seasonKey),
    enabled: clubId != null
  })
  const list = season.data?.matches ?? []
  const index = list.findIndex((item) => item.id === match.id)
  const previous = index > 0 ? list[index - 1] : null
  const next = index >= 0 && index < list.length - 1 ? list[index + 1] : null
  const club = clubId === match.home.id ? match.home : clubId === match.away.id ? match.away : null

  async function toggleWatched() {
    await api.football.updateJournal(match.id, { watchedAt: match.watchedAt ? null : new Date().toISOString() })
    await onChanged()
  }
  async function step(to: string) {
    await beforeStep?.()
    navigate(to)
  }

  return (
    <div className="border-t border-line-subtle px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        {footage.map((item, position) => <WatchButton key={item.id} media={item} primary={position === 0} />)}
        <button type="button" className={footage.length ? 'btn-ghost' : 'btn-primary'} aria-expanded={adding} onClick={() => setAdding((value) => !value)}>
          {footage.length ? 'Add another' : 'Add full match'}
        </button>
        <button
          type="button"
          className={match.watchedAt ? 'btn border-signal-affirmative text-signal-affirmative' : 'btn'}
          aria-pressed={!!match.watchedAt}
          onClick={() => void toggleWatched()}
        >
          {match.watchedAt ? `✓ Watched ${match.watchedAt.slice(0, 10)}` : 'Mark watched'}
        </button>
        {club && season.data && index >= 0 && (
          <nav aria-label={`${club.name} ${match.seasonKey}`} className="ml-auto flex items-center gap-1 text-sm">
            {previous
              ? <Link to={footballClubMatchPath(previous.id, club.id)} className="btn-ghost" aria-label="Previous match" onClick={(event) => { event.preventDefault(); void step(footballClubMatchPath(previous.id, club.id)) }}>‹ Previous</Link>
              : <span className="btn-ghost opacity-40" aria-hidden="true">‹ Previous</span>}
            <Link to={footballClubSeasonPath(club.id, match.seasonKey)} className="px-2 text-xs text-ink-muted hover:text-signal-link">
              Match {index + 1} of {list.length}
            </Link>
            {next
              ? <Link to={footballClubMatchPath(next.id, club.id)} className="btn-ghost" aria-label="Next match" onClick={(event) => { event.preventDefault(); void step(footballClubMatchPath(next.id, club.id)) }}>Next ›</Link>
              : <span className="btn-ghost opacity-40" aria-hidden="true">Next ›</span>}
          </nav>
        )}
      </div>
      {adding && (
        <AddFootageForm
          match={match}
          onCancel={() => setAdding(false)}
          onSaved={async () => {
            setAdding(false)
            await onChanged()
          }}
        />
      )}
    </div>
  )
}
