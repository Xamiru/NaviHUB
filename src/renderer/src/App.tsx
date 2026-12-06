import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { useScrollRestoration } from './lib/navState'
import { sectionTitle, usePageKey, useTabTitle } from './lib/browserTabs'
import { api } from './lib/api'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import TabStrip from './components/TabStrip'
import TabSwitchCue from './components/TabSwitchCue'
import RouteFocus from './components/RouteFocus'
import NowPlayingBar from './components/NowPlayingBar'
import CommandPalette from './components/CommandPalette'
import GlobalContextMenu from './components/GlobalContextMenu'
import PlayerShortcuts from './components/PlayerShortcuts'
import Toaster from './components/Toaster'
import ThemeFx from './components/theme/ThemeFx'
import ThemedLoading from './components/theme/ThemedLoading'
import ConfirmHost from './components/ConfirmHost'
import LearningContextBand from './components/LearningContextBand'
import TutorSessionStrip from './components/TutorSessionStrip'
import ErrorBoundary from './components/ErrorBoundary'
import HomePage from './pages/HomePage'
import OpenFileHandler from './components/OpenFileHandler'
import { ANIME, MANGA, VISUAL_NOVEL, GAME, BOOK, MOVIE, TV } from './lib/mediaConfig'
import { surfaceMoodForPath } from './lib/surfaceMood'
import { useSettings } from './lib/hooks'
import { parseSignalClarity, SIGNAL_CLARITY_SETTING } from './lib/signalClarity'
import { APP_THEME_SETTING, appThemeVariantSetting } from '@shared/appTheme'
import {
  persistAppTheme,
  persistAppThemeVariant,
  resolveAppTheme,
  resolveAppThemeVariant,
  stampAppTheme
} from './lib/theme'

// Home and shell chrome are the launch surface. Every secondary destination is
// loaded on first visit so opening NaviHUB does not parse the entire library,
// tooling and editor surface up front.
const SearchPage = lazy(() => import('./pages/SearchPage'))
const StatsPage = lazy(() => import('./pages/StatsPage'))
const MediaListPage = lazy(() => import('./pages/MediaListPage'))
const MediaDetailPage = lazy(() => import('./pages/MediaDetailPage'))
const MediaFormPage = lazy(() => import('./pages/MediaFormPage'))
const SeasonalAnimePage = lazy(() => import('./pages/SeasonalAnimePage'))
const KindlePage = lazy(() => import('./pages/KindlePage'))
const InstalledGamesPage = lazy(() => import('./pages/InstalledGamesPage'))
const LinkedVideoPage = lazy(() => import('./pages/LinkedVideoPage'))
const EmulatorsPage = lazy(() => import('./pages/EmulatorsPage'))
const EmulatorConsolePage = lazy(() => import('./pages/EmulatorConsolePage'))
const EmulatorToolsPage = lazy(() => import('./pages/EmulatorToolsPage'))
const FranchisesPage = lazy(() => import('./pages/FranchisesPage'))
const VnDiscoverPage = lazy(() => import('./pages/VnDiscoverPage'))
const VnEditionPage = lazy(() => import('./pages/VnEditionPage'))
const VnStudyPage = lazy(() => import('./pages/VnStudyPage'))
const VnReadingPage = lazy(() => import('./pages/VnReadingPage'))
const FranchisePage = lazy(() => import('./pages/FranchisePage'))
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'))
const ThemeSongsPage = lazy(() => import('./pages/ThemeSongsPage'))
const EntityListView = lazy(() => import('./components/EntityListView'))
const PersonDetailPage = lazy(() => import('./pages/PersonDetailPage'))
const StudioListPage = lazy(() => import('./pages/StudioListPage'))
const CreatorDirectoryPage = lazy(() => import('./pages/CreatorDirectoryPage'))
const StudioDetailPage = lazy(() => import('./pages/StudioDetailPage'))
const CharacterDetailPage = lazy(() => import('./pages/CharacterDetailPage'))
const ChecklistPage = lazy(() => import('./pages/ChecklistPage'))
const ListsIndexPage = lazy(() => import('./pages/ListsIndexPage'))
const QuotesPage = lazy(() => import('./pages/QuotesPage'))
const TorrentsPage = lazy(() => import('./pages/TorrentsPage'))
const BulkImportPage = lazy(() => import('./pages/BulkImportPage'))
const TasksPage = lazy(() => import('./pages/TasksPage'))
const LogsPage = lazy(() => import('./pages/LogsPage'))
const ListFormPage = lazy(() => import('./pages/ListFormPage'))
const ListDetailPage = lazy(() => import('./pages/ListDetailPage'))
const TierListFormPage = lazy(() => import('./pages/TierListFormPage'))
const TierListEditorPage = lazy(() => import('./pages/TierListEditorPage'))
const TagsIndexPage = lazy(() => import('./pages/TagsIndexPage'))
const TagDetailPage = lazy(() => import('./pages/TagDetailPage'))

// The self-contained learning libraries carry large offline lesson bodies.
// Route-level chunks keep them out of launch and load only the chosen surface.
const EnglishDictionaryPage = lazy(() => import('./pages/EnglishDictionaryPage'))
const EnglishHomePage = lazy(() => import('./pages/EnglishHomePage'))
const EnglishReviewPage = lazy(() => import('./pages/EnglishReviewPage'))
const EnglishDeckPage = lazy(() => import('./pages/EnglishDeckPage'))
const EnglishUsePage = lazy(() => import('./pages/EnglishUsePage'))
const EnglishPunctuatePage = lazy(() => import('./pages/EnglishPunctuatePage'))
const EnglishSpotErrorPage = lazy(() => import('./pages/EnglishSpotErrorPage'))
const EnglishMatchPage = lazy(() => import('./pages/EnglishMatchPage'))
const EnglishVocabQuizPage = lazy(() => import('./pages/EnglishVocabQuizPage'))
const EnglishSpellingPage = lazy(() => import('./pages/EnglishSpellingPage'))
const EnglishReadingPage = lazy(() => import('./pages/EnglishReadingPage'))
const EnglishMechanicsPage = lazy(() => import('./pages/EnglishMechanicsPage'))
const EnglishRepairPage = lazy(() => import('./pages/EnglishRepairPage'))
const EnglishWritingPage = lazy(() => import('./pages/EnglishWritingPage'))
const ProgrammingHomePage = lazy(() => import('./pages/ProgrammingHomePage'))
const ProgCoursePage = lazy(() => import('./pages/ProgCoursePage'))
const ProgLessonPage = lazy(() => import('./pages/ProgLessonPage'))
const CheatsheetsPage = lazy(() => import('./pages/CheatsheetsPage'))
const CliPracticePage = lazy(() => import('./pages/CliPracticePage'))
const ProgrammingQuizPage = lazy(() => import('./pages/ProgrammingQuizPage'))
const SqlSandboxPage = lazy(() => import('./pages/SqlSandboxPage'))
const RegexGolfPage = lazy(() => import('./pages/RegexGolfPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const QuizLandingPage = lazy(() => import('./pages/QuizLandingPage'))
const SongQuizPage = lazy(() => import('./pages/SongQuizPage'))
const GuessTrackPage = lazy(() => import('./pages/GuessTrackPage'))
const LibraryGridPage = lazy(() => import('./pages/LibraryGridPage'))
const MovieChainPage = lazy(() => import('./pages/MovieChainPage'))
const LibrarylePage = lazy(() => import('./pages/LibrarylePage'))
const MysteryCareerPage = lazy(() => import('./pages/MysteryCareerPage'))
const LinkWallPage = lazy(() => import('./pages/LinkWallPage'))
const CastQuizPage = lazy(() => import('./pages/CastQuizPage'))
const VaQuizPage = lazy(() => import('./pages/VaQuizPage'))
const SynopsisQuizPage = lazy(() => import('./pages/SynopsisQuizPage'))
const ChallengeQuizPage = lazy(() => import('./pages/ChallengeQuizPage'))
const PartyQuizPage = lazy(() => import('./pages/PartyQuizPage'))
const TournamentPage = lazy(() => import('./pages/TournamentPage'))
const MangaReaderPage = lazy(() => import('./pages/MangaReaderPage'))
const BookReaderPage = lazy(() => import('./pages/BookReaderPage'))
const VideoPlayerPage = lazy(() => import('./pages/VideoPlayerPage'))
const MusicSmartPage = lazy(() => import('./pages/MusicSmartPage'))
const MusicSoundtracksPage = lazy(() => import('./pages/MusicSoundtracksPage'))
const MusicLibraryPage = lazy(() => import('./pages/MusicLibraryPage'))
const MusicArtistPage = lazy(() => import('./pages/MusicArtistPage'))
const MusicAlbumPage = lazy(() => import('./pages/MusicAlbumPage'))
const MusicPlaylistPage = lazy(() => import('./pages/MusicPlaylistPage'))
const MusicLikedPage = lazy(() => import('./pages/MusicLikedPage'))
const MusicStatsPage = lazy(() => import('./pages/MusicStatsPage'))
const MusicDownloadsPage = lazy(() => import('./pages/MusicDownloadsPage'))
const NowPlayingPage = lazy(() => import('./pages/NowPlayingPage'))
const PicturesPage = lazy(() => import('./pages/PicturesPage'))
const PictureAlbumsPage = lazy(() => import('./pages/PictureAlbumsPage'))
const PictureAlbumPage = lazy(() => import('./pages/PictureAlbumPage'))
const WrestlingJourneysPage = lazy(() => import('./pages/WrestlingJourneysPage'))
const WrestlingHomePage = lazy(() => import('./pages/WrestlingHomePage'))
const WrestlingPromotionPage = lazy(() => import('./pages/WrestlingPromotionPage'))
const WrestlingEventPage = lazy(() => import('./pages/WrestlingEventPage'))
const WrestlingWrestlerPage = lazy(() => import('./pages/WrestlingWrestlerPage'))
const WrestlingRatedPage = lazy(() => import('./pages/WrestlingRatedPage'))
const WrestlingYearPage = lazy(() => import('./pages/WrestlingYearPage'))
const WrestlingMatchRedirect = lazy(() => import('./pages/WrestlingMatchRedirect'))
const WrestlingCollectionPage = lazy(() => import('./pages/WrestlingCollectionPage'))
const WrestlingClipsPage = lazy(() => import('./pages/WrestlingClipsPage'))
const FootballHomePage = lazy(() => import('./pages/FootballHomePage'))
const HistoryHomePage = lazy(() => import('./pages/HistoryHomePage'))
const HistoryArticlePage = lazy(() => import('./pages/HistoryArticlePage'))
const HistorySourcesPage = lazy(() => import('./pages/HistorySourcesPage'))
const HistoryThemesPage = lazy(() => import('./pages/HistoryThemesPage'))
const HistoryBrowsePage = lazy(() => import('./pages/HistoryBrowsePage'))
const HistoryMapPage = lazy(() => import('./pages/HistoryMapPage'))
const HistoryYearPage = lazy(() => import('./pages/HistoryYearPage'))
const HistoryQuizPage = lazy(() => import('./pages/HistoryQuizPage'))
const HistoryQuizGamePage = lazy(() => import('./pages/HistoryQuizGamePage'))
const HistorySourcePage = lazy(() => import('./pages/HistorySourcePage'))
const HistoryEditPage = lazy(() => import('./pages/HistoryEditPage'))
const HistoryMyPage = lazy(() => import('./pages/HistoryMyPage'))
const HistoryCorrectionsPage = lazy(() => import('./pages/HistoryCorrectionsPage'))
const FootballCurrentPage = lazy(() => import('./pages/FootballCurrentPage'))
const FootballCompetitionsPage = lazy(() => import('./pages/FootballCompetitionsPage'))
const FootballCompetitionPage = lazy(() => import('./pages/FootballCompetitionPage'))
const FootballSeasonPage = lazy(() => import('./pages/FootballSeasonPage'))
const FootballDirectoryPage = lazy(() => import('./pages/FootballDirectoryPage'))
const FootballTeamPage = lazy(() => import('./pages/FootballTeamPage'))
const FootballClubSeasonPage = lazy(() => import('./pages/FootballClubSeasonPage'))
const FootballPersonPage = lazy(() => import('./pages/FootballPersonPage'))
const FootballMatchPage = lazy(() => import('./pages/FootballMatchPage'))
const FootballMediaPage = lazy(() => import('./pages/FootballMediaPage'))
const FootballSyncPage = lazy(() => import('./pages/FootballSyncPage'))
const FootballQuizPage = lazy(() => import('./pages/FootballQuizPage'))
const FootballQuizGamePage = lazy(() => import('./pages/FootballQuizGamePage'))
const FootballWordlePage = lazy(() => import('./pages/FootballWordlePage'))
const FootballLineupPage = lazy(() => import('./pages/FootballLineupPage'))
const FootballTransferPage = lazy(() => import('./pages/FootballTransferPage'))
const FootballSearchPage = lazy(() => import('./pages/FootballSearchPage'))

// Japanese is the app's largest standalone learning vertical. Keep it out of
// the startup bundle and load only the requested study surface.
const JapaneseHomePage = lazy(() => import('./pages/JapaneseHomePage'))
const JapaneseTutorPage = lazy(() => import('./pages/JapaneseTutorPage'))
const JapaneseTutorSessionPage = lazy(() => import('./pages/JapaneseTutorSessionPage'))
const JapaneseRoadmapPage = lazy(() => import('./pages/JapaneseRoadmapPage'))
const JapaneseToolsPage = lazy(() => import('./pages/JapaneseToolsPage'))
const JapaneseGuidePage = lazy(() => import('./pages/JapaneseGuidePage'))
const JapaneseAnalyzePage = lazy(() => import('./pages/JapaneseAnalyzePage'))
const JapaneseCoveragePage = lazy(() => import('./pages/JapaneseCoveragePage'))
const JapaneseWritingPage = lazy(() => import('./pages/JapaneseWritingPage'))
const JapaneseCoursePage = lazy(() => import('./pages/JapaneseCoursePage'))
const JapaneseCourseFormPage = lazy(() => import('./pages/JapaneseCourseFormPage'))
const JapaneseLessonPage = lazy(() => import('./pages/JapaneseLessonPage'))
const JapaneseLessonFormPage = lazy(() => import('./pages/JapaneseLessonFormPage'))
const JapaneseReviewPage = lazy(() => import('./pages/JapaneseReviewPage'))
const JapaneseQuizPage = lazy(() => import('./pages/JapaneseQuizPage'))
const JapaneseMinePage = lazy(() => import('./pages/JapaneseMinePage'))
const JapaneseDictionaryPage = lazy(() => import('./pages/JapaneseDictionaryPage'))
const JapaneseKanaPage = lazy(() => import('./pages/JapaneseKanaPage'))
const JapaneseTestPage = lazy(() => import('./pages/JapaneseTestPage'))
const JapaneseStatsPage = lazy(() => import('./pages/JapaneseStatsPage'))
const JapanesePitchPage = lazy(() => import('./pages/JapanesePitchPage'))
const JapaneseKanjiPartsPage = lazy(() => import('./pages/JapaneseKanjiPartsPage'))
const JapaneseKanjiQuizPage = lazy(() => import('./pages/JapaneseKanjiQuizPage'))
const JapaneseGrammarPage = lazy(() => import('./pages/JapaneseGrammarPage'))
const JapaneseGrammarQuizPage = lazy(() => import('./pages/JapaneseGrammarQuizPage'))
const JapaneseListenPage = lazy(() => import('./pages/JapaneseListenPage'))
const JapaneseShiritoriPage = lazy(() => import('./pages/JapaneseShiritoriPage'))
const JapaneseConfusablesPage = lazy(() => import('./pages/JapaneseConfusablesPage'))
const JapaneseLoanwordsPage = lazy(() => import('./pages/JapaneseLoanwordsPage'))
const JapaneseFeedPage = lazy(() => import('./pages/JapaneseFeedPage'))
const JapaneseSentencesPage = lazy(() => import('./pages/JapaneseSentencesPage'))
const JapaneseArcadePage = lazy(() => import('./pages/JapaneseArcadePage'))
const JapaneseReadingPage = lazy(() => import('./pages/JapaneseReadingPage'))
const JapanesePhonologyPage = lazy(() => import('./pages/JapanesePhonologyPage'))
const JapaneseOutputPage = lazy(() => import('./pages/JapaneseOutputPage'))
const JapaneseRoleplayPage = lazy(() => import('./pages/JapaneseRoleplayPage'))
const JapaneseImmersionPage = lazy(() => import('./pages/JapaneseImmersionPage'))
const JapaneseLeechDrillPage = lazy(() => import('./pages/JapaneseLeechDrillPage'))

export default function App() {
  const mainRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const pageKey = usePageKey()
  const surfaceMood = surfaceMoodForPath(location.pathname)
  const { data: settings } = useSettings()
  const appTheme = resolveAppTheme(settings?.[APP_THEME_SETTING])
  const themeVariant = resolveAppThemeVariant(appTheme, settings)
  const signalClarity = parseSignalClarity(settings?.[SIGNAL_CLARITY_SETTING])
  useScrollRestoration(mainRef)

  // The manga/book readers and the video player are immersive: no
  // sidebar/topbar/now-playing chrome, full-bleed. Audio keeps playing — the
  // <audio> element lives in AudioPlayerProvider, not in the (unmounted)
  // NowPlayingBar — and the video player pauses it when a video starts.
  const isPlayer = /^\/watch\/(file|wrestling|clip|football)\/\d+$/.test(location.pathname)
  const isReader =
    isPlayer ||
    /^\/(manga|books)\/\d+\/(read|book)\/|^\/read\/(manga|book)\//.test(location.pathname)
  // The video player and the manga reader fullscreen the document, so a
  // shuffle binge or a chapter jump stays fullscreen; leaving the immersive
  // routes leaves it.
  const wasReader = useRef(false)
  useEffect(() => {
    if (wasReader.current && !isReader && document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined)
    }
    wasReader.current = isReader
  }, [isReader])
  // The reader branch has no <main>, so its tab is simply "Reader" or "Player".
  useTabTitle(mainRef, isPlayer ? 'Player' : isReader ? 'Reader' : sectionTitle(location.pathname))

  // Theme and route atmosphere key off these attributes. Effects are painted
  // into shell backgrounds, never over content; readers render no shell at all.
  // Layout effect prevents an old route mood or palette lingering for one frame.
  useLayoutEffect(() => {
    stampAppTheme(appTheme, themeVariant)
    document.documentElement.dataset.mood = surfaceMood
    document.documentElement.dataset.signal = signalClarity
    if (settings?.[APP_THEME_SETTING] != null) persistAppTheme(appTheme)
    if (settings?.[appThemeVariantSetting(appTheme)] != null) persistAppThemeVariant(appTheme, themeVariant)
  }, [appTheme, themeVariant, settings, signalClarity, surfaceMood])

  // Ctrl+wheel = UI zoom (Electron has no built-in handler for it). Steps the
  // same persisted ui.scale the Settings pills write, via app:bumpUiScale.
  // Readers are excluded: the manga reader owns Ctrl+wheel for page zoom, and
  // an accidental UI re-scale mid-chapter is disorienting. deltaY accumulates
  // so high-resolution wheels/trackpads step once per ~notch, not per event.
  useEffect(() => {
    if (isReader) return
    let acc = 0
    const onWheel = (e: WheelEvent): void => {
      if (!e.ctrlKey || e.defaultPrevented) return
      e.preventDefault()
      acc += e.deltaY
      if (Math.abs(acc) < 50) return
      const direction = acc < 0 ? 1 : -1
      acc = 0
      void api.app.bumpUiScale(direction)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [isReader])

  if (isReader) {
    return (
      <>
        <TabSwitchCue show />
        <ErrorBoundary key={pageKey}>
          <Suspense fallback={<RouteLoading label="Loading reader…" />}>
            <Routes>
              <Route path="/manga/:id/read/:chapterId" element={<MangaReaderPage />} />
              <Route path="/manga/:id/book/:chapterId" element={<BookReaderPage />} />
              {/* Books reuse the same readers; a books folder may hold CBZ volumes too. */}
              <Route path="/books/:id/read/:chapterId" element={<MangaReaderPage />} />
              <Route path="/books/:id/book/:chapterId" element={<BookReaderPage />} />
              {/* "Open with NaviHUB" — a .cbz/.epub from outside the library. */}
              <Route path="/read/manga/:token" element={<MangaReaderPage />} />
              <Route path="/read/book/:token" element={<BookReaderPage />} />
              {/* The in-app video player: library episodes, wrestling files,
                  wrestling clips and Football media. The kind strings are frozen. */}
              <Route path="/watch/:kind/:id" element={<VideoPlayerPage />} />
            </Routes>
          </Suspense>
          {/* Mounted in BOTH branches: a file opened while you're already in a
              reader still has to land somewhere. */}
          <OpenFileHandler />
          <Toaster />
          <ConfirmHost />
        </ErrorBoundary>
      </>
    )
  }

  return (
    <div className="flex h-full flex-col">
    <TabSwitchCue show={false} />
    <TabStrip />
    <div className="flex min-h-0 flex-1">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar />
        <main
          ref={mainRef}
          className="archive-main flex-1 min-w-0 overflow-y-auto min-h-0"
          data-mood={surfaceMood}
          tabIndex={-1}
        >
          <RouteFocus mainRef={mainRef} />
          <LearningContextBand />
          <TutorSessionStrip />
          <ErrorBoundary key={pageKey}>
          <Suspense fallback={<RouteLoading label="Loading section…" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/checklist" element={<ChecklistPage />} />

            {/* Anime */}
            <Route path="/anime" element={<MediaListPage cfg={ANIME} />} />
            <Route path="/anime/new" element={<MediaFormPage cfg={ANIME} />} />
            <Route path="/anime/seasonal" element={<SeasonalAnimePage />} />
            <Route path="/anime/songs" element={<ThemeSongsPage />} />
            <Route path="/anime/linked" element={<LinkedVideoPage cfg={ANIME} />} />
            <Route path="/anime/:id" element={<MediaDetailPage cfg={ANIME} />} />
            <Route path="/anime/:id/edit" element={<MediaFormPage cfg={ANIME} />} />

            {/* Manga */}
            <Route path="/manga" element={<MediaListPage cfg={MANGA} />} />
            <Route path="/manga/new" element={<MediaFormPage cfg={MANGA} />} />
            <Route path="/manga/:id" element={<MediaDetailPage cfg={MANGA} />} />
            <Route path="/manga/:id/edit" element={<MediaFormPage cfg={MANGA} />} />

            {/* Visual Novels (VNDB) */}
            <Route path="/visual-novels" element={<MediaListPage cfg={VISUAL_NOVEL} />} />
            <Route path="/visual-novels/new" element={<MediaFormPage cfg={VISUAL_NOVEL} />} />
            <Route path="/visual-novels/discover" element={<VnDiscoverPage />} />
            <Route path="/visual-novels/:id/editions" element={<VnEditionPage />} />
            <Route path="/visual-novels/:id/study" element={<VnStudyPage />} />
            <Route path="/visual-novels/:id/reading" element={<VnReadingPage />} />
            <Route path="/visual-novels/:id" element={<MediaDetailPage cfg={VISUAL_NOVEL} />} />
            <Route path="/visual-novels/:id/edit" element={<MediaFormPage cfg={VISUAL_NOVEL} />} />

            {/* Franchises — curated cross-media series over the library */}
            <Route path="/franchises" element={<FranchisesPage />} />
            <Route path="/franchises/:id" element={<FranchisePage />} />
            <Route path="/guides" element={<Navigate to="/franchises" replace />} />
            <Route path="/guides/:id" element={<ParamRedirect to="/franchises" />} />

            {/* Games (RAWG) — cast is manual; VAs share the anime/VN seiyuu pool */}
            <Route path="/games" element={<MediaListPage cfg={GAME} />} />
            <Route path="/games/new" element={<MediaFormPage cfg={GAME} />} />
            {/* Above /games/:id — the /anime/seasonal precedent. */}
            <Route path="/games/installed" element={<InstalledGamesPage />} />
            <Route path="/games/achievements" element={<AchievementsPage />} />
            <Route path="/games/emulators" element={<EmulatorsPage />} />
            <Route path="/games/emulators/tools" element={<EmulatorToolsPage />} />
            <Route path="/games/emulators/:platform" element={<EmulatorConsolePage />} />
            {/* Franchises moved to /franchises when they went cross-media; the
                old game-only and guide URLs redirect (guide ids became franchise ids). */}
            <Route path="/games/franchises" element={<Navigate to="/franchises" replace />} />
            <Route path="/games/franchises/:id" element={<ParamRedirect to="/franchises" />} />
            <Route path="/games/:id" element={<MediaDetailPage cfg={GAME} />} />
            <Route path="/games/:id/edit" element={<MediaFormPage cfg={GAME} />} />

            {/* Books (Open Library) — pages progress; local EPUBs via the reader */}
            <Route path="/books" element={<MediaListPage cfg={BOOK} />} />
            <Route path="/books/new" element={<MediaFormPage cfg={BOOK} />} />
            <Route path="/books/kindle" element={<KindlePage />} />
            <Route path="/books/:id" element={<MediaDetailPage cfg={BOOK} />} />
            <Route path="/books/:id/edit" element={<MediaFormPage cfg={BOOK} />} />

            {/* Movies + TV (shared section: same actors, separate lists) */}
            <Route path="/movies" element={<MediaListPage cfg={MOVIE} />} />
            <Route path="/movies/new" element={<MediaFormPage cfg={MOVIE} />} />
            <Route path="/movies/linked" element={<LinkedVideoPage cfg={MOVIE} />} />
            <Route path="/movies/:id" element={<MediaDetailPage cfg={MOVIE} />} />
            <Route path="/movies/:id/edit" element={<MediaFormPage cfg={MOVIE} />} />
            <Route path="/tv" element={<MediaListPage cfg={TV} />} />
            <Route path="/tv/new" element={<MediaFormPage cfg={TV} />} />
            <Route path="/tv/linked" element={<LinkedVideoPage cfg={TV} />} />
            <Route path="/tv/:id" element={<MediaDetailPage cfg={TV} />} />
            <Route path="/tv/:id/edit" element={<MediaFormPage cfg={TV} />} />

            {/* People — shared detail at /people/:id; browse pages filter by
                role + media type so each list stays scoped to its section */}
            <Route
              path="/people"
              element={
                <EntityListView
                  kind="person"
                  title="Voice Actors"
                  basePath="/people"
                  personRole="voice_actor"
                  // Voice actors are one pool shared across anime, visual
                  // novels and games (same seiyuu), like actors span movies + TV.
                  mediaType={['anime', 'visual_novel', 'game']}
                />
              }
            />
            <Route
              path="/actors"
              element={
                <EntityListView
                  kind="person"
                  title="Actors"
                  basePath="/people"
                  personRole="actor"
                  mediaType={['movie', 'tv']}
                />
              }
            />
            <Route
              path="/directors"
              element={
                <EntityListView
                  kind="person"
                  title="Directors"
                  basePath="/people"
                  personRole="director"
                  mediaType="movie"
                />
              }
            />
            <Route
              path="/authors"
              element={
                <EntityListView
                  kind="person"
                  title="Authors"
                  basePath="/people"
                  personRole="writer"
                  // Scoped to books so movie/TV writer credits can't bleed in.
                  mediaType="book"
                />
              }
            />
            <Route
              path="/artists"
              element={
                <EntityListView
                  kind="person"
                  title="Artists"
                  basePath="/people"
                  personRole="artist"
                  mediaType="anime"
                />
              }
            />
            <Route
              path="/mangaka"
              element={<CreatorDirectoryPage cfg={MANGA} role="mangaka" title="Mangaka" />}
            />
            <Route path="/people/:id" element={<PersonDetailPage />} />

            {/* Companies (studios / production) — one shared table */}
            <Route path="/studios" element={<StudioListPage />} />
            <Route path="/studios/:id" element={<StudioDetailPage />} />

            <Route path="/characters/:id" element={<CharacterDetailPage />} />

            {/* Quiz — quizzes over the LIBRARY only; study drills live in their
                own Learn section (Japanese / English / Programming) */}
            <Route path="/quiz" element={<QuizLandingPage />} />
            <Route path="/quiz/party" element={<PartyQuizPage />} />
            <Route path="/quiz/song" element={<SongQuizPage />} />
            <Route path="/quiz/guess-track" element={<GuessTrackPage />} />
            <Route path="/quiz/cast" element={<CastQuizPage />} />
            <Route path="/quiz/character" element={<Navigate to="/quiz/cast" replace />} />
            <Route path="/quiz/va" element={<VaQuizPage />} />
            <Route path="/quiz/synopsis" element={<SynopsisQuizPage />} />
            <Route path="/quiz/panels" element={<Navigate to="/quiz" replace />} />
            <Route path="/quiz/images" element={<ChallengeQuizPage kind="imageReveal" />} />
            <Route path="/quiz/silhouette" element={<Navigate to="/quiz" replace />} />
            <Route path="/quiz/connections" element={<ChallengeQuizPage kind="connections" />} />
            <Route path="/quiz/library-grid" element={<LibraryGridPage />} />
            <Route path="/quiz/movie-chain" element={<MovieChainPage />} />
            <Route path="/quiz/libraryle" element={<LibrarylePage />} />
            <Route path="/quiz/mystery-career" element={<MysteryCareerPage />} />
            <Route path="/quiz/link-wall" element={<LinkWallPage />} />
            <Route path="/quiz/chronology" element={<ChallengeQuizPage kind="chronology" />} />
            <Route path="/quiz/higher-lower" element={<ChallengeQuizPage kind="higherLower" />} />
            <Route path="/quiz/tournament" element={<TournamentPage />} />
            {/* moved into the Programming section — old link may be in history */}
            <Route path="/quiz/programming" element={<Navigate to="/programming/quiz" replace />} />

            {/* Lists — user-curated, type-scoped collections */}
            <Route path="/torrents" element={<TorrentsPage />} />
            <Route path="/bulk" element={<BulkImportPage />} />
            {/* Two routes rather than a ?tab= param, so the native Tools menu
                and Ctrl+K can deep-link the logs, and so the log poll only
                exists while the Logs route is mounted. */}
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/tasks/logs" element={<LogsPage />} />

            <Route path="/lists" element={<ListsIndexPage />} />
            <Route path="/quotes" element={<QuotesPage />} />
            <Route path="/lists/new" element={<ListFormPage />} />
            <Route path="/lists/:id" element={<ListDetailPage />} />
            <Route path="/lists/:id/edit" element={<ListFormPage />} />

            {/* Tier lists — the Lists section's tiermaker-style tab. Static
                'tier' segment outranks /lists/:id, so these win over it. */}
            <Route path="/lists/tier/new" element={<TierListFormPage />} />
            <Route path="/lists/tier/:id" element={<TierListEditorPage />} />
            <Route path="/lists/tier/:id/edit" element={<TierListFormPage />} />

            {/* Tags — cross-type browse of the shared tag table */}
            <Route path="/tags" element={<TagsIndexPage />} />
            <Route path="/tags/:id" element={<TagDetailPage />} />

            {/* Music — standalone local-music library (own tables, reuses the player) */}
            <Route path="/music" element={<MusicLibraryPage />} />
            <Route path="/music/smart" element={<MusicSmartPage />} />
            <Route path="/music/smart/:id" element={<MusicSmartPage />} />
            <Route path="/music/artists/:id" element={<MusicArtistPage />} />
            <Route path="/music/albums/:id" element={<MusicAlbumPage />} />
            <Route path="/music/playlists/:id" element={<MusicPlaylistPage />} />
            <Route path="/music/liked" element={<MusicLikedPage />} />
            <Route path="/music/soundtracks" element={<MusicSoundtracksPage />} />
            <Route path="/music/stats" element={<MusicStatsPage />} />
            <Route path="/music/downloads" element={<MusicDownloadsPage />} />
            {/* Full-page view of the player (any audio, not just music) */}
            <Route path="/now-playing" element={<NowPlayingPage />} />
            {/* pre-stats sessions may still have /music/history in back-history */}
            <Route path="/music/history" element={<Navigate to="/music/stats" replace />} />

            {/* Gallery — every Art-tab image plus Unsorted, with albums and tags */}
            <Route path="/gallery" element={<PicturesPage />} />
            <Route path="/gallery/albums" element={<PictureAlbumsPage />} />
            <Route path="/gallery/albums/:id" element={<PictureAlbumPage />} />
            {/* the section was /pictures before it became the Gallery */}
            <Route path="/pictures/*" element={<PicturesRedirect />} />

            {/* Japanese learning — standalone section (courses, SRS review, quiz) */}
            <Route path="/japanese" element={<JapaneseHomePage />} />
            <Route path="/japanese/tutor" element={<JapaneseTutorPage />} />
            <Route path="/japanese/tutor/session" element={<JapaneseTutorSessionPage />} />
            <Route path="/japanese/roadmap" element={<JapaneseRoadmapPage />} />
            <Route path="/japanese/tools" element={<JapaneseToolsPage />} />
            <Route path="/japanese/guide" element={<JapaneseGuidePage />} />
            <Route path="/japanese/analyze" element={<JapaneseAnalyzePage />} />
            <Route path="/japanese/coverage" element={<JapaneseCoveragePage />} />
            <Route path="/japanese/write" element={<JapaneseWritingPage />} />
            <Route path="/japanese/courses/new" element={<JapaneseCourseFormPage />} />
            <Route path="/japanese/courses/:id" element={<JapaneseCoursePage />} />
            <Route path="/japanese/courses/:id/edit" element={<JapaneseCourseFormPage />} />
            <Route path="/japanese/lessons/new" element={<JapaneseLessonFormPage />} />
            <Route path="/japanese/lessons/:id" element={<JapaneseLessonPage />} />
            <Route path="/japanese/lessons/:id/edit" element={<JapaneseLessonFormPage />} />
            <Route path="/japanese/review" element={<JapaneseReviewPage />} />
            <Route path="/japanese/quiz" element={<JapaneseQuizPage />} />
            <Route path="/japanese/mine" element={<JapaneseMinePage />} />
            <Route path="/japanese/dictionary" element={<JapaneseDictionaryPage />} />
            <Route path="/japanese/kana" element={<JapaneseKanaPage />} />
            <Route path="/japanese/pitch" element={<JapanesePitchPage />} />
            <Route path="/japanese/kanji" element={<JapaneseKanjiPartsPage />} />
            <Route path="/japanese/kanji/quiz" element={<JapaneseKanjiQuizPage />} />
            <Route path="/japanese/grammar" element={<JapaneseGrammarPage />} />
            <Route path="/japanese/grammar/quiz" element={<JapaneseGrammarQuizPage />} />
            <Route path="/japanese/listen" element={<JapaneseListenPage />} />
            <Route path="/japanese/shiritori" element={<JapaneseShiritoriPage />} />
            <Route path="/japanese/confusables" element={<JapaneseConfusablesPage />} />
            <Route path="/japanese/loanwords" element={<JapaneseLoanwordsPage />} />
            <Route path="/japanese/feed" element={<JapaneseFeedPage />} />
            <Route path="/japanese/sentences" element={<JapaneseSentencesPage />} />
            <Route path="/japanese/arcade" element={<JapaneseArcadePage />} />
            <Route path="/japanese/reading" element={<JapaneseReadingPage />} />
            <Route path="/japanese/phonology" element={<JapanesePhonologyPage />} />
            <Route path="/japanese/output" element={<JapaneseOutputPage />} />
            <Route path="/japanese/roleplay" element={<JapaneseRoleplayPage />} />
            <Route path="/japanese/immersion" element={<JapaneseImmersionPage />} />
            <Route path="/japanese/leeches/drill" element={<JapaneseLeechDrillPage />} />
            <Route path="/japanese/test" element={<JapaneseTestPage />} />
            <Route path="/japanese/stats" element={<JapaneseStatsPage />} />

            {/* English — Learn section: hub, dictionary, SRS review, and the
                advanced tests (vocab/spelling/reading/mechanics/writing) */}
            <Route path="/english" element={<EnglishHomePage />} />
            <Route path="/english/dictionary" element={<EnglishDictionaryPage />} />
            <Route path="/english/review" element={<EnglishReviewPage />} />
            <Route path="/english/deck" element={<EnglishDeckPage />} />
            <Route path="/english/use" element={<EnglishUsePage />} />
            <Route path="/english/games/punctuate" element={<EnglishPunctuatePage />} />
            <Route path="/english/games/spot" element={<EnglishSpotErrorPage />} />
            <Route path="/english/games/match" element={<EnglishMatchPage />} />
            <Route path="/english/vocab" element={<EnglishVocabQuizPage />} />
            <Route path="/english/spelling" element={<EnglishSpellingPage />} />
            <Route path="/english/reading" element={<EnglishReadingPage />} />
            <Route path="/english/mechanics" element={<EnglishMechanicsPage />} />
            <Route path="/english/repair" element={<EnglishRepairPage />} />
            <Route path="/english/writing" element={<EnglishWritingPage />} />

            {/* Programming — Learn section; content is code (shared/programming),
                only lesson completion lives in the DB */}
            <Route path="/programming" element={<ProgrammingHomePage />} />
            <Route path="/programming/cheatsheets" element={<CheatsheetsPage />} />
            <Route path="/programming/practice" element={<CliPracticePage />} />
            <Route path="/programming/quiz" element={<ProgrammingQuizPage />} />
            <Route path="/programming/sql" element={<SqlSandboxPage />} />
            <Route path="/programming/regex-golf" element={<RegexGolfPage />} />
            <Route path="/programming/course/:courseKey" element={<ProgCoursePage />} />
            <Route path="/programming/course/:courseKey/:lessonKey" element={<ProgLessonPage />} />

            {/* Wrestling — standalone section: a Wikipedia-sourced wiki plus a
                local collection. Promotions configured in shared/wrestling.ts.
                Sub-paths are namespaced (/p/, /event/, /wrestler/) so a static
                segment can never be mistaken for an :id. */}
            <Route path="/wrestling/journeys" element={<WrestlingJourneysPage />} />
            <Route path="/wrestling/journeys/:id" element={<WrestlingJourneysPage />} />
            <Route path="/wrestling" element={<WrestlingHomePage />} />
            <Route path="/wrestling/rated" element={<WrestlingRatedPage />} />
            <Route path="/wrestling/collection" element={<WrestlingCollectionPage />} />
            <Route path="/wrestling/clips" element={<WrestlingClipsPage />} />
            <Route path="/wrestling/year/:year" element={<WrestlingYearPage />} />
            <Route path="/wrestling/match/:id" element={<WrestlingMatchRedirect />} />
            <Route path="/wrestling/p/:promo" element={<WrestlingPromotionPage />} />
            <Route path="/wrestling/event/:id" element={<WrestlingEventPage />} />
            <Route path="/wrestling/wrestler/:id" element={<WrestlingWrestlerPage />} />

            {/* Football Archive — scored history volumes, current snapshots,
                private match journal, manual media shelves and offline quizzes. */}
            <Route path="/history" element={<HistoryHomePage />} />
            <Route path="/history/event/:id" element={<HistoryArticlePage kind="event" />} />
            <Route path="/history/person/:id" element={<HistoryArticlePage kind="person" />} />
            <Route path="/history/period/:id" element={<HistoryArticlePage kind="period" />} />
            <Route path="/history/polity/:id" element={<HistoryArticlePage kind="polity" />} />
            <Route path="/history/theme/:id" element={<HistoryArticlePage kind="theme" />} />
            <Route path="/history/place/:id" element={<HistoryArticlePage kind="place" />} />
            <Route path="/history/sources" element={<HistorySourcesPage />} />
            <Route path="/history/themes" element={<HistoryThemesPage />} />
            <Route path="/history/browse" element={<HistoryBrowsePage />} />
            <Route path="/history/map" element={<HistoryMapPage />} />
            <Route path="/history/year/:year" element={<HistoryYearPage />} />
            <Route path="/history/quiz" element={<HistoryQuizPage />} />
            <Route path="/history/quiz/:game" element={<HistoryQuizGamePage />} />
            <Route path="/history/source/:id" element={<HistorySourcePage />} />
            <Route path="/history/my" element={<HistoryMyPage />} />
            <Route path="/history/my/:id/edit" element={<HistoryEditPage />} />
            <Route path="/history/new/:kind" element={<HistoryEditPage />} />
            <Route path="/history/corrections" element={<HistoryCorrectionsPage />} />
            <Route path="/football" element={<FootballHomePage />} />
            <Route path="/football/current" element={<FootballCurrentPage />} />
            <Route path="/football/search" element={<FootballSearchPage />} />
            <Route path="/football/competitions" element={<FootballCompetitionsPage />} />
            <Route path="/football/competition/:key" element={<FootballCompetitionPage />} />
            <Route path="/football/season/:id" element={<FootballSeasonPage />} />
            <Route path="/football/teams" element={<FootballDirectoryPage kind="teams" />} />
            <Route path="/football/team/:id" element={<FootballTeamPage />} />
            <Route path="/football/team/:id/season/:key" element={<FootballClubSeasonPage />} />
            <Route path="/football/people" element={<FootballDirectoryPage kind="people" />} />
            <Route path="/football/person/:id" element={<FootballPersonPage />} />
            <Route path="/football/match/:id" element={<FootballMatchPage />} />
            <Route path="/football/media" element={<FootballMediaPage />} />
            <Route path="/football/sync" element={<FootballSyncPage />} />
            <Route path="/football/quiz" element={<FootballQuizPage />} />
            <Route path="/football/quiz/champion" element={<FootballQuizGamePage kind="footballChampion" />} />
            <Route path="/football/quiz/scoreline" element={<FootballQuizGamePage kind="footballScoreline" />} />
            <Route path="/football/quiz/career-path" element={<FootballQuizGamePage kind="footballCareerPath" />} />
            <Route path="/football/quiz/chronology" element={<FootballQuizGamePage kind="footballChronology" />} />
            <Route path="/football/quiz/player-grid" element={<FootballQuizGamePage kind="footballPlayerGrid" />} />
            <Route path="/football/quiz/wordle" element={<FootballWordlePage />} />
            <Route path="/football/quiz/lineup" element={<FootballLineupPage />} />
            <Route path="/football/quiz/transfers" element={<FootballTransferPage />} />

            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
        </main>
        <NowPlayingBar />
        <Toaster />
        <ConfirmHost />
      </div>
      <ThemeFx />
      <CommandPalette />
      <GlobalContextMenu />
      <PlayerShortcuts />
      <OpenFileHandler />
    </div>
    </div>
  )
}

// A moved route that keeps its :id segment.
function ParamRedirect({ to }: { to: string }): React.JSX.Element {
  const { id = '' } = useParams()
  return <Navigate to={`${to}/${id}`} replace />
}

// /pictures/... became /gallery/...; keep the rest of the path.
function PicturesRedirect(): React.JSX.Element {
  const { pathname } = useLocation()
  return <Navigate to={pathname.replace(/^\/pictures/, '/gallery')} replace />
}

function RouteLoading({ label }: { label: string }): React.JSX.Element {
  return <ThemedLoading label={label} />
}
