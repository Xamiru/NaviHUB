import GamePlaythroughSection, { GameResumeCard } from '../components/GamePlaythroughSection'
import { useCallback, useEffect, useState } from 'react'
import Pager from '../components/Pager'
import MediaTagRow from '../components/MediaTagRow'
import { StatInline } from '../components/StatTile'
import ActionMenu from '../components/ActionMenu'
import Tabs, { TabPanel, type TabDef } from '../components/Tabs'
import { Link, useLocation, useNavigate, useNavigationType, useParams, useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'
import { readPersisted, useLeaveDeleted, usePersistedState } from '../lib/navState'
import { useScoreMax, useStatuses } from '../lib/hooks'
import { qk } from '../lib/queryKeys'
import { usePlayerControls, type Track } from '../lib/player'
import {
  CAST_ROLES,
  configFor,
  isCompletedStatus,
  pathForMedia,
  type MediaConfig
} from '../lib/mediaConfig'
import { toastError } from '../lib/toast'
import { mediaUrl } from '@shared/mediaUrl'
import { seasonForItem, seasonLabel, type SeasonBucket } from '@shared/season'
import type { FranchiseMembership } from '@shared/franchises'
import CoverImage from '../components/CoverImage'
import FavoriteButton from '../components/FavoriteButton'
import RefreshMediaDialog from '../components/RefreshMediaDialog'
import FranchiseBackground from '../components/FranchiseBackground'
import { MEDIA_LINK_KINDS } from '@shared/history/schema'
import { historyPath } from '../lib/historyUi'
import BackButton from '../components/BackButton'
import AddToListMenu from '../components/AddToListMenu'
import MangaChaptersSection from '../components/MangaChaptersSection'
import TvSeasonsSection from '../components/TvSeasonsSection'
import GameLaunchSection from '../components/GameLaunchSection'
import PlaytimeSection from '../components/PlaytimeSection'
import GameLinksPanel from '../components/GameLinksPanel'
import AchievementsSection from '../components/AchievementsSection'
import ModsSection from '../components/ModsSection'
import GameLaunchButton, { useHasLaunchTarget } from '../components/GameLaunchButton'
import { PlayIcon, PauseIcon, VideoIcon } from '../components/PlayerIcons'
import ThemeVideoDialog from '../components/ThemeVideoDialog'
import VideoEpisodesSection from '../components/VideoEpisodesSection'
import FavoriteEpisodesSection from '../components/FavoriteEpisodesSection'
import CoverageSection from '../components/japanese/CoverageSection'
import MediaImagesSection from '../components/MediaImagesSection'
import ImagePickerDialog from '../components/ImagePickerDialog'
import TorrentSearchDialog from '../components/TorrentSearchDialog'
import ImportDialog from '../components/ImportDialog'
import { torznabCategoriesFor } from '@shared/torrents'
import Section from '../components/Section'
import { Field } from '../components/Field'
import PageStatus from '../components/PageStatus'
import { RelationshipTrail } from '../components/EditorialDetailFrame'
import type {
  MediaDetail,
  MediaCharacterEntry,
  ThemeSong,
  MusicTrack,
  MediaRelation
} from '@shared/types'
import { confirmDialog } from '../lib/confirm'
import { crewRoleLabel, mangaCreatorFacts } from '../lib/creatorCredits'
import { useLogProgress } from '../lib/logProgress'
import SynopsisText from '../components/theme/SynopsisText'
import StandStats from '../components/theme/StandStats'
import { standParameters } from '../lib/standStats'
import { useAppTheme } from '../lib/useAppTheme'
import BookFacts from '../components/BookFacts'
import KindleReadingFact from '../components/kindle/KindleReadingFact'
import KindleSendBook from '../components/kindle/KindleSendBook'
import QuoteCollection from '../components/quotes/QuoteCollection'
import QuoteDialog from '../components/quotes/QuoteDialog'
import LinkedMusicSection, { useMusicLinks } from '../components/music/LinkedMusicSection'
import { musicTrackToPlayerTrack } from '../lib/musicTracks'

type DetailTab = 'overview' | 'cast' | 'video' | 'media' | 'achievements' | 'mods' | 'music' | 'quotes' | 'art'
const GAME_TAB_ORDER: DetailTab[] = [
  'overview',
  'media',
  'achievements',
  'cast',
  'art',
  'music',
  'quotes',
  'mods'
]

// Every query group a deleted title can be listed in.
const DELETED_TITLE_QUERIES = [
  qk.media.all,
  qk.mediaCounts.all,
  qk.people.all,
  qk.companies.all,
  qk.characters.all,
  qk.tags.all,
  qk.lists.all,
  qk.tierLists.all,
  qk.quotes.all,
  qk.searchAll
]

export default function MediaDetailPage({ cfg }: { cfg: MediaConfig }) {
  const { id } = useParams()
  const mediaId = Number(id)
  const leaveDeleted = useLeaveDeleted()
  const qc = useQueryClient()
  const scoreMax = useScoreMax()
  const { theme } = useAppTheme()
  const [torrentsOpen, setTorrentsOpen] = useState(false)
  const [refreshOpen, setRefreshOpen] = useState(false)
  const [coverOpen, setCoverOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  // Saved quotes from this title; the Quotes tab exists only when there are some.
  const quotesQuery = useQuery({
    queryKey: qk.quotes.list({ mediaId }),
    queryFn: () => api.quotes.list({ mediaId })
  })
  const titleQuotes = quotesQuery.data ?? []
  // Drives which action is the filled one (see the action row below).
  const hasLaunch = useHasLaunchTarget(mediaId, !!cfg.hasGameLaunch)

  // The type's tab set. `mediaTabLabel` names the type-specific middle tab
  // (Theme Songs / Chapters / Playtime); absent = the type has no media tab
  // (movies, TV). ?tab= deep-links a tab (the Comprehension page uses
  // ?tab=media); the one-shot read seeds history-scoped state so Back from a
  // reader chapter still restores where you were.
  const tabs: TabDef<DetailTab>[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'cast', label: cfg.castTabLabel ?? cfg.castSectionTitle },
    ...(cfg.hasVideoLibrary
      ? [{ key: 'video' as DetailTab, label: cfg.videoTabLabel ?? 'Video' }]
      : []),
    ...(cfg.mediaTabLabel ? [{ key: 'media' as DetailTab, label: cfg.mediaTabLabel }] : []),
    ...(cfg.hasAchievements ? [{ key: 'achievements' as DetailTab, label: 'Achievements' }] : []),
    ...(cfg.hasMods ? [{ key: 'mods' as DetailTab, label: 'Mods' }] : []),
    { key: 'music', label: 'Music' },
    ...(titleQuotes.length ? [{ key: 'quotes' as DetailTab, label: 'Quotes' }] : []),
    { key: 'art', label: 'Art' }
  ]
  // Games lead with what you open most (Playtime, Achievements) and end with
  // the rarely used tabs; every other type keeps the order above. A tab the
  // list does not name goes last rather than ahead of Overview.
  if (cfg.key === 'game') {
    const rank = (key: DetailTab): number => {
      const i = GAME_TAB_ORDER.indexOf(key)
      return i < 0 ? GAME_TAB_ORDER.length : i
    }
    tabs.sort((a, b) => rank(a.key) - rank(b.key))
  }
  const [params] = useSearchParams()
  const requested = params.get('tab') as DetailTab | null
  const [tabState, setTab] = usePersistedState<DetailTab>(
    'detailTab',
    requested && tabs.some((t) => t.key === requested) ? requested : 'overview'
  )
  // A remembered tab that no longer exists (the last quote was deleted) shows Overview.
  const tab = tabs.some((t) => t.key === tabState) ? tabState : 'overview'
  // The routed page is keyed by pathname, so a link to this same title with a
  // different ?tab= (the tracking check's "Go to the Playtime tab", a toast's
  // "Open tracking check") does not remount it and the seed above never runs
  // again. A new entry pushed with ?tab= switches the tab; Back and Forward
  // restore the tab that entry had.
  const { key: entryKey } = useLocation()
  const navType = useNavigationType()
  useEffect(() => {
    const valid = (t: DetailTab | null | undefined): t is DetailTab =>
      !!t && tabs.some((x) => x.key === t)
    if (navType === 'POP') {
      const stored = readPersisted<DetailTab>(entryKey, 'detailTab')
      const next = valid(stored) ? stored : valid(requested) ? requested : 'overview'
      if (next !== tabState) setTab(next)
    } else if (valid(requested)) {
      setTab(requested)
    }
    // Only a change of history entry applies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entryKey])

  const { data: m, isLoading, isError, error, refetch } = useQuery({
    queryKey: qk.media.detail(mediaId),
    queryFn: () => api.media.get(mediaId)
  })
  // A game's box art per region from the games catalog, offered in the cover picker.
  const { data: gameLinks } = useQuery({
    queryKey: qk.gameLinks.get(mediaId),
    queryFn: () => api.gameLinks.get(mediaId),
    enabled: coverOpen && m?.mediaType === 'game'
  })
  const boxArt = (gameLinks?.covers ?? []).map((c) => ({
    url: c.url,
    label: [c.region ?? 'Unmarked', c.platform].filter(Boolean).join(' · ')
  }))

  const refresh = () => qc.invalidateQueries({ queryKey: qk.media.detail(mediaId) })

  async function del() {
    const ok = await confirmDialog(
      `Delete this ${cfg.singular.toLowerCase()} from your library? This cannot be undone.`,
      { confirmLabel: 'Delete', danger: true }
    )
    if (!ok) return
    // Its linked video rows cascade with the title, so read their ids first:
    // their player pages leave the tab history too.
    const fileIds = await api.video
      .files(mediaId)
      .then((lib) => lib.files.map((f) => f.id))
      .catch(() => [] as number[])
    await api.media.remove(mediaId)
    // Back to wherever the title was opened from (a filtered list, Home, a
    // person, a search), with its filters and scroll. Its sub-pages (edit,
    // readers, VN editions/study/reading) and players go too.
    const base = `${cfg.basePath}/${mediaId}`
    const players = new Set(fileIds.map((id) => `/watch/file/${id}`))
    leaveDeleted(
      (path) => path === base || path.startsWith(`${base}/`) || players.has(path),
      cfg.basePath
    )
    for (const queryKey of DELETED_TITLE_QUERIES) void qc.invalidateQueries({ queryKey })
  }

  if (isLoading) return <PageStatus>Loading…</PageStatus>
  if (isError) {
    return (
      <PageStatus>
        <span role="alert">
          Could not load this {cfg.singular.toLowerCase()}.
          {error instanceof Error && error.message ? ` ${error.message}` : ''}
        </span>
        <button className="btn-ghost ml-3" onClick={() => void refetch()}>
          Retry
        </button>
      </PageStatus>
    )
  }
  if (!m) return <PageStatus>Not found.</PageStatus>

  // Community scores captured into metadata at import time. AniList's averageScore
  // is 0–100, IMDb's is 0–10 — both scaled to the user's score range so they read
  // beside their own score (e.g. 8.5 / 10). Rotten Tomatoes stays a percentage.
  const meta = m.metadata as Record<string, unknown> | null
  const metaNum = (k: string): number | null => {
    const n = Number(meta?.[k])
    return Number.isFinite(n) && n > 0 ? n : null
  }
  const aniRaw = metaNum('averageScore')
  const anilistAvg = aniRaw != null ? ((aniRaw / 100) * scoreMax).toFixed(1) : null
  const imdbRaw = metaNum('imdbRating')
  const imdb = imdbRaw != null ? ((imdbRaw / 10) * scoreMax).toFixed(1) : null
  const rottenTomatoes = metaNum('rottenTomatoes')
  // VNDB rating is 0–100 like AniList's, scaled to the user's score range.
  const vndbRaw = metaNum('vndbRating')
  const vndbScore = vndbRaw != null ? ((vndbRaw / 100) * scoreMax).toFixed(1) : null
  // Metacritic stays its familiar 0–100 score: games store it as `metacritic`,
  // movies/TV as OMDb's `metascore`.
  const metacritic = metaNum('metacritic') ?? metaNum('metascore')
  // Open Library rating stored pre-scaled to 0–100 (stars × 20) at import.
  const olRaw = metaNum('olRating')
  const olScore = olRaw != null ? ((olRaw / 100) * scoreMax).toFixed(1) : null
  // TMDB vote average, stored at import on the 0–100 scale (20+ votes).
  const tmdbRaw = metaNum('tmdbRating')
  const tmdbScore = tmdbRaw != null ? ((tmdbRaw / 100) * scoreMax).toFixed(1) : null
  // Hardcover rating, pre-scaled to 0–100 (stars × 20) at import like Open Library's.
  const hcRaw = metaNum('hcRating')
  const hcScore = hcRaw != null ? ((hcRaw / 100) * scoreMax).toFixed(1) : null

  // One filled action per screen. For a game/VN with a linked executable that is
  // Play — you launch far more often than you log an hour — and the log button
  // steps down to ghost. Delete and the rarer tools live behind More, away from
  // Edit's elbow.
  const actionRow = (
    <>
      {cfg.hasGameLaunch && <GameLaunchButton mediaId={m.id} className="btn-primary" />}
      <LogProgressButton cfg={cfg} m={m} demoted={hasLaunch} />
      <Link replace to={`${cfg.basePath}/${m.id}/edit`} className="btn-ghost">
        Edit
      </Link>
      <AddToListMenu kind="media" entityId={mediaId} />
      <ActionMenu
        items={[
          { label: 'Find torrents…', onSelect: () => setTorrentsOpen(true) },
          // Re-pulls only the aspects you tick — never the cast or your own
          // tracking. The whole-library version lives on /bulk's Refresh tab.
          ...(m.externalSource ? [{ label: 'Refresh…', onSelect: () => setRefreshOpen(true) }] : []),
          { label: 'Change cover…', onSelect: () => setCoverOpen(true) },
          { label: 'Add quote…', onSelect: () => setQuoteOpen(true) },
          { label: 'Delete…', danger: true, onSelect: del }
        ]}
      />
      <FavoriteToggle m={m} />
    </>
  )

  const statsNode = (
    <>
      {anilistAvg != null && <StatInline label="AniList Avg" value={`${anilistAvg} / ${scoreMax}`} />}
      {vndbScore != null && <StatInline label="VNDB" value={`${vndbScore} / ${scoreMax}`} />}
      {imdb != null && <StatInline label="IMDb" value={`${imdb} / ${scoreMax}`} />}
      {tmdbScore != null && <StatInline label="TMDB" value={`${tmdbScore} / ${scoreMax}`} />}
      {rottenTomatoes != null && <StatInline label="Rotten Tomatoes" value={`${rottenTomatoes}%`} />}
      {metacritic != null && <StatInline label="Metacritic" value={`${metacritic} / 100`} />}
      {olScore != null && <StatInline label="Open Library" value={`${olScore} / ${scoreMax}`} />}
      {hcScore != null && <StatInline label="Hardcover" value={`${hcScore} / ${scoreMax}`} />}
    </>
  )
  const hasCommunityScore = [anilistAvg, vndbScore, imdb, tmdbScore, rottenTomatoes, metacritic, olScore, hcScore].some(
    (v) => v != null
  )
  const season = cfg.key === 'anime' ? seasonForItem(m) : null
  const releaseYear = m.releaseDate?.match(/^\d{4}/)?.[0] ?? null
  const eyebrow = [
    cfg.singular,
    season ? `${seasonLabel(season.season)} ${season.year}` : releaseYear
  ].filter(Boolean).join(' · ')

  return (
    // The optional full-page backdrop (an Art-tab image the user flagged) is an
    // absolute child of the page root, exactly as on the franchise page: pinned
    // with background-attachment: fixed, so it holds still while <main> scrolls
    // and can never paint over the sidebar or Topbar.
    <div className="relative min-h-full">
      <FranchiseBackground url={mediaUrl(m.backgroundPath)} />
      {/* Without an Art-tab backdrop, the header sits on a blur of the cover
          itself — no extra download, and it fades out before the tabs. */}
      {!m.backgroundPath && <CoverBackdrop path={m.coverPath} />}

      <div className="relative z-10">
        <div className="mx-auto max-w-[1400px] p-4 sm:p-6">
        <BackButton />

        <RelationshipTrail>
          <Link to={cfg.basePath} className="hover:text-accent">{cfg.plural}</Link>
          {m.companies.length > 0 && <span className="text-gray-600" aria-hidden="true">›</span>}
          {/* One company can hold two roles (developer and publisher), and some
              importers store each role as its own company row of the same name. */}
          {m.companies
            .filter((link, i, all) => all.findIndex((l) => l.company.name === link.company.name) === i)
            .slice(0, 2)
            .map((link, index) => (
              <span key={link.id} className="contents">
                {index > 0 && <span className="text-gray-600" aria-hidden="true">·</span>}
                <Link to={`/studios/${link.company.id}`} className="hover:text-accent">
                  {link.company.name}
                </Link>
              </span>
            ))}
        </RelationshipTrail>

        <div className="grid gap-7 sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_300px]">
          <div className="mx-auto w-full max-w-[240px] sm:mx-0">
            <CoverImage
              path={m.coverPath}
              alt={m.title}
              rounded="rounded-xl"
              className="w-full aspect-[2/3] shadow-2xl ring-1 ring-white/10"
            />
          </div>

          <div className="flex min-w-0 flex-col">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
            <h1 className="mt-1 text-3xl font-semibold text-white text-balance sm:text-4xl">{m.title}</h1>
            {m.titleOriginal && <p className="mt-1 text-lg text-gray-400">{m.titleOriginal}</p>}

            {hasCommunityScore && <div className="mt-4 flex flex-wrap gap-6">{statsNode}</div>}
            {theme === 'jojo' && (
              <StandStats params={standParameters(m, scoreMax, cfg.logUnitLabel ? `${cfg.logUnitLabel}s` : 'units')} />
            )}

            <MediaTagRow tags={m.tags} />

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">{actionRow}</div>
          </div>

          <TrackingCard cfg={cfg} m={m} />
        </div>

      <Tabs
        id="media-detail"
        label={`${cfg.singular} detail section`}
        className="mt-4 mb-6"
        value={tab}
        onChange={setTab}
        tabs={tabs}
      />

      <TabPanel tabsId="media-detail" value={tab}>
        {tab === 'overview' && (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0">
          {m.mediaType === 'game' && <GameResumeCard key={m.id} mediaId={m.id} onOpen={() => setTab('media')} />}
          {m.synopsis && (
            <Section className="mb-6" title="Synopsis">
              <div className="max-w-[72ch]">
                <SynopsisText text={m.synopsis} />
              </div>
            </Section>
          )}
          {m.mediaType === 'visual_novel' && <Link className="btn mb-6 inline-flex" to={`/visual-novels/${m.id}/reading`}>Reading plan and notebook</Link>}
          {m.mediaType === 'visual_novel' && <Link className="btn mb-6 ml-2 inline-flex" to={`/visual-novels/${m.id}/editions`}>Editions</Link>}
          {m.notes && (
            <Section className="mb-6" title="My notes">
              <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{m.notes}</p>
            </Section>
          )}
          <MainCastStrip cfg={cfg} m={m} onShowAll={() => setTab('cast')} />
          <RelatedSection cfg={cfg} m={m} />
          </div>
          <FactsColumn cfg={cfg} m={m} season={season} onChange={refresh} />
          </div>
        )}

        {tab === 'cast' && (
          <>
          <CastSection cfg={cfg} m={m} onChange={refresh} />
          {cfg.hasCrew !== false && <StaffSection cfg={cfg} m={m} onChange={refresh} />}
          {/* Correcting the catalog/Bangumi links is rare, so it sits below the cast. */}
          {m.mediaType === 'game' && <GameLinksPanel mediaId={m.id} title={m.title} />}
          </>
        )}

        {tab === 'video' && (
          <>
          <VideoEpisodesSection m={m} />
          {cfg.key === 'anime' && <FavoriteEpisodesSection m={m} />}
          {/* Subtitle text feeds the same comprehension scan / prep deck as
              manga OCR (seriesText.ts:seriesCorpus), so anime gets it free —
              but only where a Japanese track is plausible. */}
          {cfg.key === 'anime' && <CoverageSection m={m} />}
          </>
        )}

        {tab === 'media' && (
          <>
          {cfg.key === 'tv' && <TvSeasonsSection m={m} />}
          {m.mediaType === 'visual_novel' && <Link className="btn mb-4 inline-flex" to={`/visual-novels/${m.id}/reading`}>Open reading workspace</Link>}
          {/* Playtime: the numbers first, then the launcher (its post-session
              screenshot prompt must stay in view), then the journal. */}
          {cfg.hasPlaytimes && (
            <PlaytimeSection m={m} tracked={!!cfg.hasGameLaunch} onChange={refresh} />
          )}
          {cfg.hasGameLaunch && <GameLaunchSection m={m} />}
          {m.mediaType === 'game' && <GamePlaythroughSection key={m.id} mediaId={m.id} />}
          {cfg.hasLocalReader && <MangaChaptersSection m={m} />}
          {/* Comprehension coverage is a Japanese-learning feature — manga only,
              not every type with a local reader (books are English reading). */}
          {cfg.key === 'manga' && <CoverageSection m={m} />}
          {cfg.hasThemes && <ThemesSection m={m} onChange={refresh} />}
          </>
        )}

        {tab === 'achievements' && <AchievementsSection m={m} />}

        {tab === 'mods' && <ModsSection m={m} />}

        {tab === 'music' && (
          <LinkedMusicSection owner={{ mediaId: m.id }} ownerTitle={m.title} themes={m.themes} />
        )}

        {tab === 'quotes' && (
          <>
            <div className="mb-4 flex justify-end">
              <button type="button" className="btn-ghost" onClick={() => setQuoteOpen(true)}>
                Add quote
              </button>
            </div>
            <QuoteCollection quotes={titleQuotes} hideSource />
          </>
        )}
        {tab === 'art' && (
          <>
            <MediaImagesSection m={m} kind="wallpaper" />
            {cfg.hasFanArt && <MediaImagesSection m={m} kind="fanart" />}
          </>
        )}
      </TabPanel>

      {refreshOpen && <RefreshMediaDialog m={m} onClose={() => setRefreshOpen(false)} />}
      {quoteOpen && (
        <QuoteDialog
          seed={{ media: { id: m.id, name: m.title, imagePath: m.coverPath } }}
          onClose={() => setQuoteOpen(false)}
        />
      )}

      {coverOpen && (
        <ImagePickerDialog
          title="Change cover"
          subject={m.title}
          currentPath={m.coverPath}
          override={{ kind: 'media', id: m.id }}
          artMediaId={m.id}
          allowRemove
          suggestions={boxArt}
          onPick={async (path) => {
            await api.images.setManual('media', m.id, path)
            await qc.invalidateQueries({ queryKey: qk.media.all })
          }}
          onReverted={() => qc.invalidateQueries({ queryKey: qk.media.all })}
          onClose={() => setCoverOpen(false)}
        />
      )}

      {torrentsOpen && (
        <TorrentSearchDialog
          heading={m.title}
          query={m.title}
          categories={torznabCategoriesFor(m.mediaType)}
          onClose={() => setTorrentsOpen(false)}
        />
      )}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Companies (studios / production) ---------------- */
// HowLongToBeat-style time formatting, with "—" for missing values.
// Status, score and favorite, editable in place. api.media.update had exactly
// ONE caller in the whole renderer — the 13-field edit form — so rating
// something you just finished cost two pure-navigation hops for one value, on
// the two actions a tracker performs most. Optimistic like ThemeRow's heart,
// re-synced from props so an unrelated refetch cannot leave it stale.
//
// Roll back on failure, like MediaCard's heart and the queue's — an optimistic
// control that stays lit after a failed write is showing a value the database
// does not hold. One invalidation: qk.media.all is a prefix of the detail key.
function useMediaPatch(m: MediaDetail) {
  const qc = useQueryClient()
  return async (input: Parameters<typeof api.media.update>[1], revert: () => void): Promise<void> => {
    try {
      await api.media.update(m.id, input)
      await qc.invalidateQueries({ queryKey: qk.media.all })
    } catch (e) {
      revert()
      toastError(e)
    }
  }
}

function FavoriteToggle({ m }: { m: MediaDetail }) {
  const patch = useMediaPatch(m)
  const [favorite, setFavorite] = useState(m.favorite)
  useEffect(() => setFavorite(m.favorite), [m.favorite])
  return (
    <FavoriteButton
      active={favorite}
      onClick={() => {
        const next = !favorite
        setFavorite(next)
        void patch({ favorite: next }, () => setFavorite(!next))
      }}
    />
  )
}

// The one place a title's personal state lives: status, progress, score and
// passes. Below xl it drops under the header as a full-width row.
export function TrackingCard({ cfg, m }: { cfg: MediaConfig; m: MediaDetail }) {
  const patch = useMediaPatch(m)
  const scoreMax = useScoreMax()
  const statuses = useStatuses(cfg)
  const [status, setStatus] = useState(m.status)
  const [score, setScore] = useState(m.score)
  useEffect(() => setStatus(m.status), [m.status])
  useEffect(() => setScore(m.score), [m.score])

  // An empty choice clears the status — a title with no opinion yet is a
  // legitimate state and the form is otherwise the only way back to it.
  const pickStatus = (value: string): void => {
    const prev = status
    const next = value || null
    setStatus(next)
    // Completing a unit-based item fills progress to the total, as the edit form does.
    const fill =
      cfg.unitProgress && isCompletedStatus(next, statuses) && m.totalUnits != null
        ? { progress: m.totalUnits }
        : {}
    void patch({ status: next, ...fill }, () => setStatus(prev))
  }
  // Clicking the active score clears it, like the status's empty choice.
  const pickScore = (n: number | null): void => {
    const prev = score
    const next = n === score ? null : n
    setScore(next)
    void patch({ score: next }, () => setScore(prev))
  }

  const pct = m.totalUnits ? Math.min(100, Math.round((m.progress / m.totalUnits) * 100)) : null
  return (
    <section className="card self-start p-4 sm:col-span-2 xl:col-span-1" aria-label="Your tracking">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">Your tracking</p>
      <Field label="Status" className="mt-3 block">
        <select className="input mt-1" value={status ?? ''} onChange={(e) => pickStatus(e.target.value)}>
          <option value="">Not tracked</option>
          {/* A status written before the user renamed their list still shows. */}
          {status != null && !statuses.includes(status) && <option value={status}>{status}</option>}
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-400">{cfg.progressStatLabel}</span>
        <span className="text-sm tabular-nums text-white">{cfg.formatProgressStat(m)}</span>
      </div>
      {cfg.unitProgress && pct != null && (
        <div className="mt-1.5 h-1.5 overflow-hidden rounded bg-base-700" aria-hidden="true">
          <div className="h-full rounded bg-accent" style={{ width: `${pct}%` }} />
        </div>
      )}
      <ScoreControl score={score} scoreMax={scoreMax} onPick={pickScore} />
      <div className="mt-3 flex items-center justify-between border-t border-base-700 pt-3">
        <span className="text-xs text-gray-400">{cfg.timesConsumedLabel}</span>
        <span className="text-sm tabular-nums text-white">{m.rewatchCount}</span>
      </div>
    </section>
  )
}

// Stars for scales up to ten, where each star is one point; a longer scale
// takes a number. A score the stars cannot light exactly (a half point from the
// edit form) still reads as its number beside them.
function ScoreControl({
  score,
  scoreMax,
  onPick
}: {
  score: number | null
  scoreMax: number
  onPick: (n: number | null) => void
}) {
  const [draft, setDraft] = useState(score == null ? '' : String(score))
  useEffect(() => setDraft(score == null ? '' : String(score)), [score])
  if (scoreMax > 10) {
    const commit = (): void => {
      const n = draft.trim() === '' ? null : Number(draft)
      if (n === score || (n != null && (!Number.isFinite(n) || n < 0 || n > scoreMax))) {
        setDraft(score == null ? '' : String(score))
        return
      }
      onPick(n)
    }
    return (
      <Field label={`Score out of ${scoreMax}`} className="mt-3 flex items-center justify-between gap-3">
        <input
          className="input w-24 text-right"
          inputMode="decimal"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && commit()}
        />
      </Field>
    )
  }
  return (
    <div className="mt-3 flex items-center justify-between gap-3">
      <span className="text-xs text-gray-400">Score</span>
      <div className="flex items-center gap-1.5">
        <div className="flex" role="group" aria-label="Score">
          {Array.from({ length: scoreMax }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              className={`px-px text-[15px] leading-none ${score != null && n <= score ? 'text-signal-caution' : 'text-gray-500 hover:text-gray-300'}`}
              aria-label={`Score ${n} of ${scoreMax}`}
              title={`Score ${n} of ${scoreMax}`}
              aria-pressed={score === n}
              onClick={() => onPick(n)}
            >
              ★
            </button>
          ))}
        </div>
        <span className="w-8 text-right text-sm tabular-nums text-white">{score ?? '–'}</span>
      </div>
    </div>
  )
}

// A soft blur of the cover behind the header, used when the title has no
// Art-tab backdrop. Decorative and behind the content layer.
function CoverBackdrop({ path }: { path: string | null }) {
  const url = mediaUrl(path)
  if (!url) return null
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden" aria-hidden="true">
      <img src={url} alt="" className="h-full w-full scale-125 object-cover opacity-25 blur-2xl" />
      <div className="absolute inset-0 bg-gradient-to-t from-base-900 via-base-900/70 to-base-900/20" />
    </div>
  )
}

// One-click "I watched/read another one". Main owns the rules
// (@shared/mediaProgress): progress + status promotion, and a finished title
// wraps into a fresh pass rather than running past its total. If a checklist
// item covers this media type, the same call credits today's board.
function LogProgressButton({
  cfg,
  m,
  demoted = false
}: {
  cfg: MediaConfig
  m: MediaDetail
  demoted?: boolean
}) {
  const [busy, setBusy] = useState(false)
  const logProgress = useLogProgress()

  const statuses = useStatuses(cfg)
  const finished = isCompletedStatus(m.status, statuses) || (!!m.totalUnits && m.progress >= m.totalUnits)
  const label = finished
    ? 'Log another pass'
    : cfg.logUnitLabel
      ? `+1 ${cfg.logUnitLabel}`
      : `Mark ${(cfg.defaultStatuses[1] ?? 'completed').toLowerCase()}`

  async function log(): Promise<void> {
    setBusy(true)
    await logProgress(m)
    setBusy(false)
  }

  return (
    <button
      className={demoted ? 'btn-ghost' : 'btn-primary'}
      onClick={log}
      disabled={busy}
      title={
        finished
          ? 'Starts a new pass and counts it in your times-consumed tally'
          : 'Advances progress, and ticks a matching checklist item if you have one'
      }
    >
      {label}
    </button>
  )
}

// The overview's facts column: dates, the companies behind the title, the
// curated franchises it belongs to and the user's lists that hold it. Imported titles get their companies from the
// source (and re-import prunes/refreshes them), so manual removal doesn't
// apply — the ✕ shows only on hand-made titles.
function FactsColumn({
  cfg,
  m,
  season,
  onChange
}: {
  cfg: MediaConfig
  m: MediaDetail
  season: SeasonBucket | null
  onChange: () => void
}) {
  const imported = !!m.externalSource
  const qc = useQueryClient()
  const { data: lists = [] } = useQuery({
    queryKey: qk.lists.forEntity('media', m.id),
    queryFn: () => api.lists.forEntity('media', m.id)
  })
  const inLists = lists.filter((l) => l.contains)
  const { data: historyLinks = [] } = useQuery({
    queryKey: qk.history.backlinks(m.id),
    queryFn: () => api.history.backlinks(m.id)
  })
  // The curated catalog is large; load it on demand rather than in this chunk.
  const [franchises, setFranchises] = useState<FranchiseMembership[]>([])
  useEffect(() => {
    let live = true
    void import('@shared/franchises').then(({ franchisesForItem }) => {
      if (live) setFranchises(franchisesForItem(m))
    })
    return () => {
      live = false
    }
  }, [m])

  async function remove(linkId: number) {
    await api.mediaCompanies.remove(linkId)
    qc.invalidateQueries({ queryKey: qk.companies.all })
    onChange()
  }

  const fact = 'text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500'
  const creators = cfg.creatorFacts ? mangaCreatorFacts(m.cast) : []
  return (
    <aside className="space-y-5 text-sm" aria-label="Facts">
      {creators.map(({ label, people }) => (
        <div key={label}>
          <p className={fact}>{label}</p>
          <ul className="mt-1 space-y-1">
            {people.map((p) => (
              <li key={p.id}>
                <Link to={`/people/${p.id}?role=${label === 'Original work' ? 'writer' : 'mangaka'}`} className="text-signal-link hover:underline">
                  {p.name}
                </Link>
                {p.nameNative && <span className="ml-2 text-xs text-gray-500">{p.nameNative}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <p className={fact}>Released</p>
        <p className="mt-1 text-white">{m.releaseDate ?? '—'}</p>
      </div>
      {m.mediaType === 'book' && <BookFacts m={m} />}
      {m.mediaType === 'book' && <KindleSendBook mediaId={m.id} title={m.title} />}
      {m.mediaType === 'manga' && <KindleReadingFact mediaId={m.id} />}
      {season && (
        <div>
          <p className={fact}>Season</p>
          <p className="mt-1 text-white">
            {seasonLabel(season.season)} {season.year}
          </p>
        </div>
      )}
      <div>
        <p className={fact}>{cfg.companyTitle}</p>
        {m.companies.length === 0 && <p className="mt-1 text-gray-400">None yet</p>}
        <ul className="mt-1 space-y-1">
          {m.companies.map((c) => (
            <li key={c.id} className="flex items-baseline gap-2">
              <Link to={`/studios/${c.company.id}`} className="text-signal-link hover:underline">
                {c.company.name}
              </Link>
              <span className="text-xs text-gray-500">{c.role.replace(/_/g, ' ')}</span>
              {!imported && (
                <button
                  className="ml-auto text-gray-500 hover:text-red-400"
                  onClick={() => remove(c.id)}
                  aria-label={`Remove ${c.company.name}`}
                  title={`Remove ${c.company.name}`}
                >
                  ✕
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
      {franchises.length > 0 && (
        <div>
          <p className={fact}>Franchise</p>
          <ul className="mt-1 space-y-1">
            {franchises.map(({ cfg: f, next }) => (
              <li key={f.id}>
                <Link to={`/franchises/${f.id}`} className="text-signal-link hover:underline">
                  {f.name}
                </Link>
                {next && (
                  <p className="text-xs text-gray-400">
                    Next: {next.title}
                    {(next.mediaType ?? 'game') !== m.mediaType &&
                      ` (${configFor(next.mediaType ?? 'game').singular})`}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {historyLinks.length > 0 && (
        <div>
          <p className={fact}>History</p>
          <ul className="mt-1 space-y-1">
            {historyLinks.map((h) => (
              <li key={`${h.target.ref}-${h.kind}-${h.origin}`}>
                <span className="text-xs text-gray-400">{MEDIA_LINK_KINDS[h.kind]} </span>
                <Link to={historyPath(h.target.ref) ?? '/history'} className="text-signal-link hover:underline">
                  {h.target.title}
                </Link>
                {h.target.years && <span className="text-xs text-gray-500"> {h.target.years}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {inLists.length > 0 && (
        <div>
          <p className={fact}>Your lists</p>
          <ul className="mt-1 space-y-1">
            {inLists.map((l) => (
              <li key={l.id}>
                <Link to={`/lists/${l.id}`} className="text-white hover:text-accent">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}

// Portrait-only cast cards (manga, books) at the density of the person and
// character role grids; fixed column counts stretched them on a wide window.
const CHARACTER_ONLY_GRID = 'grid-cols-[repeat(auto-fill,minmax(112px,1fr))]'

// The first few cast entries on the overview, in the same cards as the cast
// tab; the full, editable list stays one click away.
function MainCastStrip({ cfg, m, onShowAll }: { cfg: MediaConfig; m: MediaDetail; onShowAll: () => void }) {
  const list = m.characters
  if (list.length === 0) return null
  const characterOnly = cfg.castLayout === 'character-only'
  const shown = list.slice(0, characterOnly ? 8 : 6)
  return (
    <Section
      className="mb-6"
      title={`Main ${cfg.castSectionTitle.toLowerCase()}`}
      actions={
        list.length > shown.length && (
          <button className="text-xs text-gray-400 hover:text-white" onClick={onShowAll}>
            All {list.length} ›
          </button>
        )
      }
    >
      <div className={`grid gap-3 ${characterOnly ? CHARACTER_ONLY_GRID : 'sm:grid-cols-2 2xl:grid-cols-3'}`}>
        {shown.map((e) =>
          cfg.castLayout === 'actor' ? (
            <ActorCard key={e.character.id} entry={e} />
          ) : characterOnly ? (
            <CharacterOnlyCard key={e.character.id} entry={e} />
          ) : (
            <CharacterCard key={e.character.id} entry={e} showLanguage={cfg.castShowLanguage} />
          )
        )}
      </div>
    </Section>
  )
}

/* ---------------- Cast (person + character) ---------------- */
function CastSection({
  cfg,
  m,
  onChange
}: {
  cfg: MediaConfig
  m: MediaDetail
  onChange: () => void
}) {
  const [page, setPage] = usePersistedState('castPage', 0)
  const imported = !!m.externalSource
  const qc = useQueryClient()

  const list = m.characters
  const PAGE_SIZE = 24
  const pageCount = Math.ceil(list.length / PAGE_SIZE)
  const current = Math.min(page, Math.max(0, pageCount - 1))
  const shown = list.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE)

  async function removeChar(cid: number) {
    await api.media.removeCharacter(m.id, cid)
    // The repo also drops the character's voice credits on this work.
    qc.invalidateQueries({ queryKey: qk.characters.all })
    qc.invalidateQueries({ queryKey: qk.people.all })
    onChange()
  }

  return (
    <Section className="mb-6" title={`${cfg.castSectionTitle}${list.length ? ` · ${list.length}` : ''}`}>
      {list.length === 0 ? (
        <p className="text-sm text-gray-400 mb-3">Nothing here yet</p>
      ) : (
        <>
          <div
            className={`grid gap-3 mb-3 ${
              cfg.castLayout === 'character-only' ? CHARACTER_ONLY_GRID : 'grid-cols-2'
            }`}
          >
            {shown.map((e) =>
              cfg.castLayout === 'actor' ? (
                <ActorCard
                  key={e.character.id}
                  entry={e}
                  onRemove={imported ? undefined : () => removeChar(e.character.id)}
                />
              ) : cfg.castLayout === 'character-only' ? (
                <CharacterOnlyCard
                  key={e.character.id}
                  entry={e}
                  onRemove={imported ? undefined : () => removeChar(e.character.id)}
                />
              ) : (
                <CharacterCard
                  key={e.character.id}
                  entry={e}
                  showLanguage={cfg.castShowLanguage}
                  onRemove={imported ? undefined : () => removeChar(e.character.id)}
                />
              )
            )}
          </div>
          <div className="mb-4 flex justify-center">
            <Pager page={current} pageCount={pageCount} onChange={setPage} />
          </div>
        </>
      )}
    </Section>
  )
}

// Actor-centric card (movies/TV): a single actor portrait, the actor's name,
// and the role they play as a subtitle. The "character" entity here is just the
// actor's credit, so its image is the actor's photo — showing two would be
// redundant. Falls back to the character if no actor is cast.
function ActorCard({
  entry,
  onRemove
}: {
  entry: MediaCharacterEntry
  onRemove?: () => void
}) {
  const { character, voices } = entry
  const actor = voices[0]?.person
  const photo = actor?.photoPath ?? character.imagePath
  return (
    <div className="group relative flex items-stretch bg-base-800 rounded-md overflow-hidden h-24">
      <Link
        to={actor ? `/people/${actor.id}` : `/characters/${character.id}`}
        className="flex items-center gap-3 flex-1 min-w-0 hover:bg-base-700 transition-colors"
      >
        <CoverImage
          path={photo}
          alt={actor?.name ?? character.name}
          thumbWidth={160}
          rounded="rounded-none"
          className="w-[72px] h-24 shrink-0"
        />
        <div className="min-w-0 pr-2">
          <p className="text-[15px] font-semibold truncate leading-tight">
            {actor?.name ?? character.name}
          </p>
          {actor && (
            <p className="text-[13px] text-gray-500 truncate leading-tight mt-0.5">
              as{' '}
              <Link to={`/characters/${character.id}`} className="hover:text-accent">
                {character.name}
              </Link>
            </p>
          )}
        </div>
      </Link>
      {onRemove && (
        <button
          className="media-contrast absolute top-1 right-1 hidden group-hover:flex group-focus-within:flex items-center justify-center w-5 h-5 rounded-full bg-black/70 text-gray-300 hover:text-red-400 text-sm leading-none"
          onClick={onRemove}
          title="Remove cast member"
          aria-label="Remove cast member"
        >
          ✕
        </button>
      )}
    </div>
  )
}

// Character card: portrait + name on the left, the person(s) who play/voice them
// on the right. A character with more than one (young/adult) lists them all.
function CharacterCard({
  entry,
  showLanguage,
  onRemove
}: {
  entry: MediaCharacterEntry
  showLanguage: boolean
  onRemove?: () => void
}) {
  const { character, voices } = entry
  const primary = voices[0]
  return (
    <div className="group relative flex items-stretch bg-base-800 rounded-md overflow-hidden h-24">
      <Link
        to={`/characters/${character.id}`}
        className="flex items-center gap-3 flex-1 min-w-0 hover:bg-base-700 transition-colors"
      >
        <CoverImage
          path={character.imagePath}
          alt={character.name}
          thumbWidth={160}
          rounded="rounded-none"
          className="w-[72px] h-24 shrink-0"
        />
        <span className="text-[15px] font-semibold truncate pr-1 leading-tight">
          {character.name}
        </span>
      </Link>
      <div className="flex items-center gap-3 flex-1 min-w-0 justify-end text-right">
        <div className="min-w-0 pl-1">
          {voices.length === 0 ? (
            <span className="text-xs text-gray-400">No one cast</span>
          ) : (
            voices.map((v) => (
              <p key={v.creditId} className="text-[14px] truncate leading-tight">
                <Link to={`/people/${v.person.id}`} className="hover:text-accent">
                  {v.person.name}
                </Link>
                {showLanguage && v.language && (
                  <span className="text-xs text-gray-500"> · {v.language}</span>
                )}
              </p>
            ))
          )}
        </div>
        {primary && (
          <Link to={`/people/${primary.person.id}`} className="shrink-0">
            <CoverImage
              path={primary.person.photoPath}
              alt={primary.person.name}
              thumbWidth={160}
              rounded="rounded-none"
              className="w-[72px] h-24"
            />
          </Link>
        )}
      </div>
      {onRemove && (
        <button
          className="media-contrast absolute top-1 left-1/2 -translate-x-1/2 hidden group-hover:flex group-focus-within:flex items-center justify-center w-5 h-5 rounded-full bg-black/70 text-gray-300 hover:text-red-400 text-sm leading-none"
          onClick={onRemove}
          title="Remove character"
          aria-label="Remove character"
        >
          ✕
        </button>
      )}
    </div>
  )
}

// Character-only card (manga): just the character portrait + name. Manga
// characters have no one voicing/playing them, so there's no person column.
function CharacterOnlyCard({
  entry,
  onRemove
}: {
  entry: MediaCharacterEntry
  onRemove?: () => void
}) {
  const { character } = entry
  return (
    <div className="group relative bg-base-800 rounded-md overflow-hidden">
      <Link to={`/characters/${character.id}`} className="block hover:bg-base-700 transition-colors">
        <CoverImage
          path={character.imagePath}
          alt={character.name}
          thumbWidth={240}
          rounded="rounded-none"
          className="w-full aspect-[3/4]"
        />
        <p className="text-[13px] font-medium truncate px-2 py-1.5 leading-tight">
          {character.name}
        </p>
      </Link>
      {onRemove && (
        <button
          className="media-contrast absolute top-1 right-1 hidden group-hover:flex group-focus-within:flex items-center justify-center w-5 h-5 rounded-full bg-black/70 text-gray-300 hover:text-red-400 text-sm leading-none"
          onClick={onRemove}
          title="Remove character"
          aria-label="Remove character"
        >
          ✕
        </button>
      )}
    </div>
  )
}

/* ---------------- Theme songs (anime OP/ED) ---------------- */
const THEMES_PAGE_SIZE = 10
function ThemesSection({ m, onChange }: { m: MediaDetail; onChange: () => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [page, setPage] = usePersistedState('themePage', 0)
  const [videoId, setVideoId] = useState<number | null>(null)
  const closeVideo = useCallback(() => setVideoId(null), [])
  // Themes come from AnimeThemes matched on the AniList id.
  const canFetch = m.externalSource === 'anilist' && !!m.externalId

  async function fetchThemes() {
    setBusy(true)
    setError(null)
    setNote(null)
    try {
      const s = await api.themes.import(m.id)
      setNote(
        s.songs === 0
          ? 'No theme songs catalogued for this anime on AnimeThemes.'
          : `Imported ${s.songs} song${s.songs === 1 ? '' : 's'} · ${s.artists} artist${s.artists === 1 ? '' : 's'}.`
      )
      onChange()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Theme import failed')
    } finally {
      setBusy(false)
    }
  }

  const themes = m.themes
  const pageCount = Math.ceil(themes.length / THEMES_PAGE_SIZE)
  const current = Math.min(page, Math.max(0, pageCount - 1))
  const shown = themes.slice(current * THEMES_PAGE_SIZE, current * THEMES_PAGE_SIZE + THEMES_PAGE_SIZE)

  // Playing any theme queues the whole anime's playable OP/EDs (across pages),
  // so the bar's next/prev walk this anime's songs. Src resolution is lazy in
  // the player, so this is just a cheap mapping.
  const player = usePlayerControls()
  // Library tracks linked on the Music tab as a theme's full version.
  const { data: links } = useMusicLinks({ mediaId: m.id })
  const fullVersions = new Map(
    (links ?? []).flatMap((l) => (l.themeSongId != null && l.tracks[0] ? [[l.themeSongId, l.tracks[0]] as const] : []))
  )
  const playable = themes.filter((t) => t.audioPath || t.audioUrl)
  function playTheme(theme: ThemeSong) {
    const start = playable.findIndex((t) => t.id === theme.id)
    if (start < 0) return
    const tracks: Track[] = playable.map((t) => ({
      id: `theme-${t.id}`,
      audioPath: t.audioPath,
      audioUrl: t.audioUrl,
      title: t.slug ? `${t.slug} · ${t.title ?? 'Untitled'}` : (t.title ?? 'Untitled'),
      subtitle: t.artists.map((a) => a.name).join(', ') || null,
      context: m.title,
      coverPath: m.coverPath,
      mediaId: m.id
    }))
    player.playQueue(tracks, start)
  }

  return (
    <Section className="mb-6" title={`Theme Songs${themes.length ? ` · ${themes.length}` : ''}`}>
      <div className="space-y-2 mb-2">
        {themes.length === 0 && (
          <p className="text-sm text-gray-400">
            {canFetch ? 'None imported yet.' : 'No theme songs.'}
          </p>
        )}
        {shown.map((t) => (
          <ThemeRow
            key={t.id}
            theme={t}
            onPlay={() => playTheme(t)}
            onVideo={() => setVideoId(t.id)}
            fullVersion={fullVersions.get(t.id) ?? null}
          />
        ))}
      </div>
      <div className="mb-3 flex justify-center">
        <Pager
          page={current}
          pageCount={pageCount}
          onChange={setPage}
          label={`${current * THEMES_PAGE_SIZE + 1}–${current * THEMES_PAGE_SIZE + shown.length} of ${themes.length}`}
        />
      </div>
      {canFetch && (
        <div className="flex items-center gap-3">
          <button className="btn-ghost py-1 px-3 text-sm" disabled={busy} onClick={fetchThemes}>
            {busy ? 'Fetching…' : themes.length ? 'Refresh from AnimeThemes' : 'Fetch theme songs'}
          </button>
          {note && <span className="text-xs text-gray-500">{note}</span>}
          {error && <span className="text-xs text-red-400">{error}</span>}
        </div>
      )}
      {videoId != null && (
        <ThemeVideoDialog
          targets={themes.map((t) => ({ themeId: t.id, slug: t.slug, title: t.title, anime: m.title }))}
          themeId={videoId}
          onSelect={setVideoId}
          onClose={closeVideo}
        />
      )}
    </Section>
  )
}

function ThemeRow({
  theme,
  onPlay,
  onVideo,
  fullVersion
}: {
  theme: ThemeSong
  onPlay: () => void
  onVideo: () => void
  fullVersion: MusicTrack | null
}) {
  // The player resolves local-vs-remote audio lazily when the track starts, so
  // the row no longer pre-checks the local file (one IPC per row saved).
  const hasAudio = !!(theme.audioPath || theme.audioUrl)
  const player = usePlayerControls()
  const qc = useQueryClient()
  const id = `theme-${theme.id}`
  const isCurrent = player.track?.id === id
  const isPlaying = isCurrent && player.isPlaying

  // Same heart as the Songs page (/anime/songs), optimistic then invalidated.
  const [favorite, setFavorite] = useState(theme.favorite)
  useEffect(() => setFavorite(theme.favorite), [theme.favorite])
  async function toggleFavorite(): Promise<void> {
    const next = !favorite
    setFavorite(next)
    await api.themes.setFavorite(theme.id, next)
    qc.invalidateQueries({ queryKey: qk.themes.all })
  }

  return (
    <div
      className={`group flex items-center gap-3 bg-base-800 rounded-md px-3 py-2.5 ${
        isCurrent ? 'ring-1 ring-accent/50' : ''
      }`}
    >
      <button
        onClick={() => (isCurrent ? player.toggle() : onPlay())}
        disabled={!hasAudio}
        title={!hasAudio ? 'No audio available' : isPlaying ? 'Pause' : 'Play'}
        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm bg-accent/15 text-accent hover:bg-accent/30 disabled:opacity-30 disabled:hover:bg-accent/15"
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          {theme.slug && (
            <span className="chip bg-accent/20 text-accent text-[11px] px-1.5 py-0.5 shrink-0">
              {theme.slug}
            </span>
          )}
          <span className="text-sm font-medium truncate">{theme.title ?? 'Untitled'}</span>
        </div>
        {theme.artists.length > 0 && (
          <p className="text-xs text-gray-500 truncate mt-0.5">
            by{' '}
            {theme.artists.map((a, i) => (
              <span key={a.id}>
                {i > 0 && ', '}
                <Link to={`/people/${a.id}`} className="hover:text-accent">
                  {a.name}
                </Link>
              </span>
            ))}
          </p>
        )}
      </div>
      {fullVersion && (
        <button
          className="btn-ghost shrink-0 text-xs"
          onClick={() => player.playQueue([musicTrackToPlayerTrack(fullVersion)], 0)}
          title={`Play the full version from your music library: ${fullVersion.title}`}
        >
          Play full version
        </button>
      )}
      <button
        className="btn-ghost shrink-0 px-2 py-1 text-xs"
        onClick={onVideo}
        title="Watch the video"
        aria-label={`Watch the video of ${theme.title ?? 'theme song'}`}
      >
        <VideoIcon />
      </button>
      <FavoriteButton
        active={favorite}
        variant="compact"
        onClick={() => void toggleFavorite()}
      />
    </div>
  )
}

/* ---------------- Related titles (seasons + manga source) ---------------- */
const RELATION_LABELS: Record<string, string> = {
  PREQUEL: 'Prequel',
  SEQUEL: 'Sequel',
  PARENT: 'Parent story',
  SIDE_STORY: 'Side story',
  ALTERNATIVE: 'Alternative',
  SPIN_OFF: 'Spin-off',
  SOURCE: 'Source',
  ADAPTATION: 'Adaptation',
  // Games (Bangumi relations between catalog works).
  EXPANSION: 'Expansion',
  COMPILATION: 'Compilation',
  SAME_SERIES: 'Same series',
  SAME_SETTING: 'Same setting'
}

// Logical reading order for the season chain, then side material, then source.
const RELATION_ORDER = [
  'PREQUEL',
  'SEQUEL',
  'PARENT',
  'SIDE_STORY',
  'SPIN_OFF',
  'ALTERNATIVE',
  'EXPANSION',
  'SOURCE',
  'ADAPTATION',
  'COMPILATION',
  'SAME_SERIES',
  'SAME_SETTING'
]

// Un-imported relations are only hints, so cap them — big franchises (One Piece
// has 42) would otherwise bury the page. Every in-library relation is always
// shown; the cap trims only the greyed ones, with a "+N more" note.
const GREYED_CAP = 8

function RelatedSection({ cfg, m }: { cfg: MediaConfig; m: MediaDetail }) {
  const navigate = useNavigate()
  // The relation being imported — its OWN config, not this page's. SOURCE and
  // ADAPTATION edges are inherently cross-type (the source of an anime is a
  // manga), and AniList's searches are type-scoped, so importing through the
  // current page's importer searched the wrong catalogue entirely and could
  // only ever re-import the title you were already looking at.
  const [importing, setImporting] = useState<{ title: string; cfg: MediaConfig } | null>(null)
  if (m.relations.length === 0) return null
  // Order each group by relation type so the season chain reads top-to-bottom
  // instead of following AniList's arbitrary edge order.
  const byType = (a: MediaRelation, b: MediaRelation) =>
    RELATION_ORDER.indexOf(a.relationType) - RELATION_ORDER.indexOf(b.relationType)
  const inLibrary = m.relations.filter((r) => r.media).sort(byType)
  const greyed = m.relations.filter((r) => !r.media).sort(byType)
  const shown = [...inLibrary, ...greyed.slice(0, GREYED_CAP)]
  const hidden = greyed.length - Math.min(greyed.length, GREYED_CAP)
  return (
    <Section className="mb-6" title={`Related · ${shown.length}`}>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3">
        {shown.map((r, i) => (
          <RelatedCard
            key={i}
            r={r}
            onImport={() => setImporting({ title: r.title, cfg: configFor(r.mediaType ?? cfg.key) })}
          />
        ))}
      </div>
      {hidden > 0 && (
        <p className="mt-2 text-xs text-gray-400">+{hidden} more not in your library</p>
      )}
      {importing != null && importing.cfg.importSource && (
        <ImportDialog
          cfg={importing.cfg}
          initialQuery={importing.title}
          onClose={() => setImporting(null)}
          onImported={(mediaId) => {
            const target = importing.cfg
            setImporting(null)
            navigate(`${target.basePath}/${mediaId}`)
          }}
        />
      )}
    </Section>
  )
}

// A related title: links to the local item when imported, otherwise a greyed,
// non-clickable placeholder that hints at what to import next.
function RelatedCard({ r, onImport }: { r: MediaRelation; onImport: () => void }) {
  // No importer for that type = no Import affordance, rather than a dead click.
  const importable = !!configFor(r.mediaType ?? 'anime').importSource
  const label = RELATION_LABELS[r.relationType] ?? r.relationType.toLowerCase().replace(/_/g, ' ')
  const body = (
    <>
      <div className="aspect-[2/3] rounded-lg overflow-hidden">
        <CoverImage
          path={r.media?.coverPath ?? null}
          alt={r.title}
          thumbWidth={240}
          rounded="rounded-lg"
          className="h-full w-full transition-transform group-hover:scale-105"
        />
      </div>
      <p className="mt-1.5 text-[10px] uppercase tracking-widest text-accent/80">{label}</p>
      <p className="text-xs font-medium line-clamp-2 leading-tight group-hover:text-accent">
        {r.title}
      </p>
    </>
  )
  if (r.media) {
    return (
      <Link to={pathForMedia(r.media)} className="group block">
        {body}
      </Link>
    )
  }
  if (!importable) {
    return (
      <div className="opacity-45" title="Not in your library yet">
        {body}
      </div>
    )
  }
  // Not imported: the card itself is the import affordance rather than a dead
  // placeholder. Still visibly greyed, so the two states never read alike.
  return (
    <button
      type="button"
      className="group block w-full text-left opacity-45 hover:opacity-100"
      title={`Import "${r.title}"`}
      onClick={onImport}
    >
      {body}
      <p className="text-[10px] uppercase tracking-widest text-gray-500 group-hover:text-accent">
        Import
      </p>
    </button>
  )
}

/* ---------------- Staff / Crew ---------------- */
function StaffSection({
  cfg,
  m,
  onChange
}: {
  cfg: MediaConfig
  m: MediaDetail
  onChange: () => void
}) {
  // Artists (theme-song singers) have their own Theme Songs section, so keep them
  // out of the generic staff/crew list even though they're credits too.
  const staff = m.cast.filter((c) => !CAST_ROLES.includes(c.role) && c.role !== 'artist')
  const imported = !!m.externalSource
  const qc = useQueryClient()

  async function remove(creditId: number) {
    await api.credits.remove(creditId)
    qc.invalidateQueries({ queryKey: qk.people.all })
    // Studio pages list frequent crew collaborators from credits.
    qc.invalidateQueries({ queryKey: qk.companies.all })
    onChange()
  }

  return (
    <Section className="mb-6" title={cfg.crewTitle}>
      <div className="space-y-1.5 mb-3">
        {staff.length === 0 && <span className="text-sm text-gray-400">No one yet</span>}
        {staff.map((c) => (
          <div
            key={c.creditId}
            className="flex items-center gap-2 text-sm bg-base-800 rounded-md px-3 py-2"
          >
            <span className="flex-1">
              <span className={c.roleNote ? 'text-gray-500' : 'text-gray-500 capitalize'}>{crewRoleLabel(c)}</span>
              {' · '}
              {/* ?role= makes the person page lead with crew work, not acting */}
              <Link
                to={`/people/${c.person.id}?role=${c.role}`}
                className="hover:text-accent font-medium"
              >
                {c.person.name}
              </Link>
            </span>
            {!imported && (
              <button
                className="text-gray-500 hover:text-red-400"
                onClick={() => remove(c.creditId)}
                aria-label={`Remove ${c.person.name}`}
                title={`Remove ${c.person.name}`}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ---------------- small helpers ---------------- */
