import type { TestableKey } from './keyTests'
import type { PlatformKey } from './emulation/platforms'
import type { GameRun, GameRunInput, GameRunHistory, GameRunNoteInput, MusicTrackPersonal, MusicSmartInput, MusicSmartPlaylist, MusicSmartRules, MusicSmartPreview } from './types'
import type { JpReviewDirection } from './japanese/reviewDirections'
import type { VnDiscoverFilter, VnDiscoverPage, VnTagResult, VnEditionDetail } from './types'
import type { VnCaptureInput, VnCapture, VnCaptureSummary } from './types'
import type { SavedQuote, QuoteFilter, QuoteInput } from './types'
import type { KindleApplySelection, KindleBookReading, KindleBookRequest, KindleImportPreview, KindleImportResult, KindleMadeBook, KindleSendItem, KindleSendPreview, KindleSendStatus, KindleStatus, KindleUndoResult, KindleUnfinishedResult, KindleUnfinishedSend } from './types'
import type { MusicPlaylistAddResult, MusicPlaylistMembership } from './types'
import type { WrestlingJourneySummary, WrestlingJourneyInput, WrestlingJourneyDetail, WrestlingJourneyStepInput, WrestlingJourneyTarget } from './types'
import type { VnReadingOverview, VnReadingNodeInput, VnReadingResume, VnNoteInput, VnNotePage } from './types'
import type { BangumiCandidate, ExternalLinkSource, GameCastResult, GameLinksState, GameUpgradePlan, GameUpgradeStatus, GameWorkSummary } from './types'
import type { BookEdition, ChosenBookEdition } from './types'
import type { MusicLink, MusicLinkCandidates, MusicLinkCreate, MusicLinkOwner, MusicLinkOwnerCandidate, MusicLinkTarget, MusicLinkTracksInput, MusicLinkTracksResult, MusicLinkUpdate, MusicLinkUsage, SoundtrackOwner } from './types'
// The typed surface exposed on window.api. Both preload (which implements the
// bridge) and the renderer (which consumes it) import this so they never drift.

import type { RefreshAspect, RefreshRequest } from './refresh'
import type { VaNameQuestionSeed, VaQuizQuestionSeed } from './vaQuiz'
import type {
  ChecklistCadence,
  ChecklistCustomInput,
  ChecklistStatus,
  MediaItem,
  MediaType,
  MediaItemInput,
  MediaListFilter,
  MediaListPageRequest,
  MediaListPage,
  MediaListFacets,
  HomeLibraryOverview,
  SeasonalAnimeOverview,
  MediaDetail,
  RefreshPreview,
  RefreshRunStatus,
  TvSeason,
  LibraryTimeStats,
  TimeStatsItem,
  LibraryInsights,
  CreditTimeGroup,
  Person,
  PersonCredit,
  PersonCostar,
  CompanyCollaborator,
  PersonDirectoryQuery,
  PersonDirectoryEntry,
  Company,
  CompanyDirectoryEntry,
  CompanyDirectoryQuery,
  Character,
  Tag,
  TagWithCounts,
  SettingsMap,
  SecretStorageState,
  KeyTestResult,
  FolderStatus,
  StorageUsage,
  MaintenanceResult,
  AppAbout,
  LibraryBackupEstimate,
  LibraryBackupOptions,
  LibraryBackupStatus,
  RestorePreview,
  SafetyCopy,
  CastEntry,
  CharacterAppearance,
  CreditRole,
  GlobalSearchResults,
  HistoryArchiveJob,
  HistoryArticleView,
  HistoryDecade,
  HistoryYear,
  HistoryQuizCounts,
  HistoryQuizQuestion,
  HistoryQuizRequest,
  HistoryQuizScope,
  HistoryImageStatus,
  HistoryMark,
  HistoryMediaBacklink,
  HistoryNote,
  HistoryNoteKind,
  HistoryNoteRow,
  HistoryRequest,
  HistoryRequestRecord,
  HistoryOverview,
  HistoryBorders,
  HistoryMapPin,
  HistoryMapPolity,
  HistoryThemeRow,
  HistoryBrowseRow,
  HistoryOnThisDay,
  HistorySaveResult,
  HistorySearchHit,
  HistorySourceRow,
  HistorySourceView,
  HistoryUserEntity,
  BulkListParams,
  BulkPreviewItem,
  BulkRunStatus,
  BulkStartPayload,
  GamesCatalogStatus,
  ImportSearchResult,
  ImportSummary,
  ThemeImportSummary,
  ThemeSongCounts,
  ThemeSongEntry,
  ThemeSongFilter,
  ThemeVideo,
  ThemeVideoJob,
  FranchiseArtStatus,
  ImageKind,
  ImageOverrideKind,
  ImageOverrideState,
  StorageMoveStatus,
  StoragePaths,
  StorageRootKey,
  MediaImage,
  PictureAlbum,
  PictureFileInfo,
  PicturePathsResult,
  PictureGalleryFilter,
  PictureTag,
  SlideshowSource,
  SlideshowSyncResult,
  JackettEnsureResult,
  TorrentAddInput,
  TorrentSearchStatus,
  TorrentServiceTestResult,
  WallpaperSearchPage,
  WallpaperSource,
  WallpaperSourceInfo,
  WallpaperSearchResult,
  QuizCastItem,
  QuizAvailability,
  QuizAvailabilityRequest,
  QuizFootballAvailability,
  QuizChallengeQuestion,
  QuizChallengeRequest,
  QuizHistory,
  QuizKind,
  QuizPlayMode,
  QuizLibFilter,
  QuizSessionInput,
  QuizSong,
  QuizSongFilter,
  QuizSynopsisFilter,
  QuizSynopsisItem,
  TournamentEntry,
  TournamentSource,
  HltbTimes,
  GameLaunchOverview,
  GameLaunchStatus,
  GameLaunchChoice,
  GamePlayOptions,
  GameRom,
  EmulatorInfo,
  EmulatorUpdate,
  EmulationStats,
  GbGame,
  GbLink,
  GbModDetail,
  GbModPage,
  GbSort,
  ModInstallInfo,
  ModJobStatus,
  ModRemoveResult,
  ModTarget,
  RomScanStatus,
  RomScanAcceptResult,
  InstalledGame,
  AchievementEmuImport,
  GoldbergState,
  AchievementLaunchCheck,
  AchievementHealth,
  AchievementListPayload,
  AchievementSetupResult,
  AchievementUnlockEvent,
  AchievementWatchStatus,
  AchievementsOverview,
  SteamAppCandidate,
  RaGameCandidate,
  ListDetail,
  ListInput,
  ListKind,
  ListSummary,
  TierBoard,
  TierListInput,
  TierListSummary,
  TierPlacement,
  TierRowInput,
  JpCardInput,
  JpCourseDetail,
  JpCourseInput,
  JpCourseSummary,
  JpLessonDetail,
  JpLessonInput,
  JpMiningInbox,
  JpTutorDay,
  JpTutorDebriefInput,
  JpTutorError,
  JpTutorErrorInput,
  EnDictEntry,
  EnFreqInfo,
  EnglishDictInfo,
  EnReviewOutcome,
  EnReviewQueue,
  EnSpellingItem,
  EnSpellingPoolRequest,
  EnSrsStats,
  EnVocabPoolRequest,
  EnVocabQuestion,
  EnWord,
  EnWordInput,
  EnWritingEntry,
  EnErrorTally,
  EnDeckWord,
  ProgLessonProgress,
  SentenceGamePoolRequest,
  ParticleQuizItem,
  ScrambleQuizItem,
  ContextReadingItem,
  ReadingRaceRequest,
  ReadingRaceWord,
  JlptLevel,
  JlptTest,
  ProgAttempt,
  ProgCliMiss,
  ProgCliRoundInput,
  ProgSolve,
  ProgSolveInput,
  SqlRunInput,
  SqlRunResult,
  SqlTable,
  DictInfo,
  DictEntry,
  DictTagInfo,
  JpFrontStatus,
  JpGrammarIndexEntry,
  DictImportStatus,
  StarterInstallStatus,
  DictImportSummary,
  SentenceExample,
  SentenceBankInfo,
  SentenceImportSummary,
  KanjiStrokes,
  StrokeSetInfo,
  StrokeImportSummary,
  KanjiInfo,
  KanjiumImportSummary,
  PitchPoolItem,
  KradSetInfo,
  KradImportSummary,
  KradComponent,
  ComponentQuizItem,
  GrammarBankInfo,
  GrammarImportSummary,
  GrammarPoint,
  GrammarPointSummary,
  GrammarDeckResult,
  NameKind,
  NameQuizItem,
  PairSetInfo,
  PairImportSummary,
  MinimalPair,
  SentenceAudioBankInfo,
  SentenceAudioImportSummary,
  AudioSentence,
  JpMilestones,
  ResumePoint,
  ActivityHeatmap,
  SimilarKanji,
  ImeCandidate,
  LookalikeQuizItem,
  TransitivityQuestion,
  HomophoneQuizItem,
  LoanwordQuizItem,
  JpConfusablePair,
  JpGhostCard,
  JpGhostOutcome,
  JpFeed,
  JpFeedRequest,
  JpListeningItem,
  JpListeningRequest,
  JpLessonQuizPool,
  JpMarkKnownResult,
  JpQuizItem,
  JpQuizScope,
  PrepDeckStatus,
  PrepDeckSummary,
  CoreDeckStatus,
  CoreDeckSummary,
  KanjiDeckSummary,
  JpCoverageDetail,
  JpCoverageListRow,
  JpCoverageScanStatus,
  JpTextAnalysis,
  JpReviewOutcome,
  JpReviewQueue,
  JpLeech,
  JpRoadmap,
  JpBuiltInStatus,
  JpBuiltInHeldBack,
  JpVoiceInfo,
  JpStats,
  JpJlptLadder,
  JpStatsDetail,
  SrsGrade,
  MangaAttachResult,
  MangaLibrary,
  MangaPages,
  ChapterOcrStatus,
  ChapterOcrOverview,
  MangaOcrRunStatus,
  MokuroDetectResult,
  MokuroPageOcr,
  OpenTarget,
  VideoAttachResult,
  VideoFileRef,
  VideoSource,
  VideoSourceRef,
  VideoSubtitleTrack,
  VideoLibrary,
  LinkedVideoTitle,
  VideoToolsResult,
  JpToken,
  ActivityStatus,
  LogPage,
  LogTailRequest,
  TaskSnapshot,
  LibraryExportOptions,
  LibraryExportPreview,
  LibraryExportStatus,
  LibraryExportStartResult,
  UpdateStatus,
  MusicAlbumDetail,
  MusicAlbumSummary,
  MusicBrowseScope,
  MusicDecade,
  MusicGenre,
  MusicLyricMatch,
  MusicLyrics,
  MusicLyricsStatus,
  MusicArtist,
  MusicArtistDetail,
  MusicArtResult,
  MusicArtStatus,
  MusicDeleteResult,
  MusicDownloadEvent,
  MusicQueueInput,
  MusicLibraryStats,
  MusicPlaylistDetail,
  MusicPlaylistSummary,
  SpotifyDownloadInput,
  SpotifyDownloadQueueAddResult,
  SpotifyDownloadQueueSnapshot,
  SpotifyDownloadQueueStartInput,
  SpotifyPlaylistLocalMatchInput,
  SpotifyDownloadCandidateInput,
  SpotifyYouTubeAccessTestResult,
  SpotifyTrackDownloadOptionsInput,
  SpotifyEntityDownloadInput,
  SpotifyEntityCandidate,
  SpotifyEntityInspectInput,
  SpotifyEntityInspection,
  SpotifyEntityInspectionStatus,
  SpotifyEntityRef,
  SpotifyEntityState,
  SpotifyImportResult,
  MusicToolsCheck,
  MusicScanStatus,
  MusicScanSummary,
  MusicSearchResults,
  MusicStatsDetail,
  MusicTrack,
  MusicPlaybackQueue,
  MusicTrackPage,
  MusicTrackPageRequest,
  MediaProgressLogged,
  PlayerCommand,
  PlayerSnapshot,
  WrestlingChronology,
  WrestlingEvent,
  WrestlingEventDetail,
  WrestlingEventFilter,
  WrestlingFavoriteKind,
  WrestlingFavorites,
  WrestlingImportStatus,
  WrestlingLinkTarget,
  WrestlingLooseMatchInput,
  WrestlingClip,
  WrestlingClipEntityKind,
  WrestlingClipFilter,
  WrestlingClipInput,
  WrestlingClipTarget,
  WrestlingMatchLocation,
  WrestlingMatchWithEvent,
  WrestlingOverview,
  WrestlingVideo,
  WrestlingPromotionId,
  WrestlingWrestler,
  WrestlingWrestlerDetail,
  FootballCompetition,
  FootballCompetitionDetail,
  FootballCompetitionKey,
  FootballConflictResolution,
  FootballIdentityRepair,
  FootballCurrentSnapshot,
  FootballEntityFilter,
  FootballEntityKind,
  FootballExternalLink,
  FootballExternalProvider,
  FootballJournalInput,
  FootballMatchDetail,
  FootballClubSeason,
  FootballMatchFilter,
  FootballMatchSummary,
  FootballMedia,
  FootballMediaInput,
  FootballOverview,
  FootballPersonDetail,
  FootballPersonSummary,
  FootballSearchResults,
  FootballSeason,
  FootballSeasonDetail,
  FootballSyncOverview,
  FootballSyncRequest,
  FootballSyncStatus,
  FootballTeamDetail,
  FootballTeamSummary,
  YtDlpDetectResult
} from './types'

export interface NaviApi {
  playthroughs: {
    list(mediaId: number): Promise<GameRun[]>
    save(mediaId: number, id: number | null, input: GameRunInput): Promise<number>
    remove(mediaId: number, id: number): Promise<void>
    history(mediaId: number, runId: number | null, page: number): Promise<GameRunHistory>
    assignSession(mediaId: number, sessionId: number, runId: number | null): Promise<void>
    saveNote(mediaId: number, runId: number, id: number | null, input: GameRunNoteInput): Promise<number>
    removeNote(mediaId: number, runId: number, id: number): Promise<void>
  }
  musicJournal: {
    track(id: number): Promise<MusicTrackPersonal>
    saveTrack(input: MusicTrackPersonal): Promise<void>
    standouts(albumId: number): Promise<number[]>
    tags(): Promise<string[]>
  }
  musicSmart: {
    list(): Promise<MusicSmartPlaylist[]>
    save(id: number | null, input: MusicSmartInput): Promise<number>
    remove(id: number): Promise<void>
    preview(rules: MusicSmartRules, page: number): Promise<MusicSmartPreview>
    queue(id: number): Promise<MusicTrack[]>
  }
  musicLinks: {
    forOwner(owner: MusicLinkOwner): Promise<MusicLink[]>
    forMediaIds(mediaIds: number[]): Promise<MusicLink[]>
    labels(): Promise<string[]>
    search(query: string): Promise<MusicLinkCandidates>
    create(input: MusicLinkCreate): Promise<number>
    update(id: number, patch: MusicLinkUpdate): Promise<void>
    reorder(owner: MusicLinkOwner, orderedIds: number[]): Promise<void>
    remove(id: number): Promise<void>
    browse(): Promise<SoundtrackOwner[]>
    // From the music side: what a song or album is linked to, the titles and
    // wrestlers it could be linked to, and linking several songs at once.
    usages(target: MusicLinkTarget): Promise<MusicLinkUsage[]>
    searchOwners(query: string): Promise<MusicLinkOwnerCandidate[]>
    linkTracks(input: MusicLinkTracksInput): Promise<MusicLinkTracksResult>
  }
  vnExplore: {
    discover(input: VnDiscoverFilter): Promise<VnDiscoverPage>
    tags(query: string): Promise<VnTagResult[]>
    edition(mediaId: number): Promise<VnEditionDetail>
    refreshReleases(mediaId: number): Promise<void>
    saveEdition(mediaId: number, releaseId: string | null, notes: string): Promise<void>
  }
  vnCapture: {
    list(mediaId: number): Promise<VnCaptureSummary[]>
    get(mediaId: number, id: number): Promise<VnCapture>
    save(mediaId: number, id: number | null, input: VnCaptureInput): Promise<number>
    remove(mediaId: number, id: number): Promise<void>
  }
  journeys: {
    list(): Promise<WrestlingJourneySummary[]>
    detail(id: number): Promise<WrestlingJourneyDetail>
    save(id: number | null, input: WrestlingJourneyInput): Promise<number>
    remove(id: number): Promise<void>
    saveStep(journeyId: number, id: number | null, input: WrestlingJourneyStepInput): Promise<number>
    removeStep(journeyId: number, id: number): Promise<void>
    reorder(journeyId: number, ids: number[]): Promise<void>
    logViewing(journeyId: number, stepId: number, watchedOn: string, notes: string): Promise<void>
    removeViewing(journeyId: number, viewingId: number): Promise<void>
    instantiate(key: string): Promise<number>
    targets(kind: 'event' | 'match', search: string): Promise<WrestlingJourneyTarget[]>
    pickFile(journeyId: number, stepId: number): Promise<void>
    detachFile(journeyId: number, stepId: number): Promise<void>
    openFile(journeyId: number, stepId: number): Promise<void>
  }
  vnReading: {
    overview(mediaId: number): Promise<VnReadingOverview>
    saveNode(mediaId: number, id: number | null, input: VnReadingNodeInput): Promise<number>
    removeNode(mediaId: number, id: number): Promise<void>
    reorder(mediaId: number, ids: number[]): Promise<void>
    saveResume(mediaId: number, input: VnReadingResume): Promise<void>
    notes(mediaId: number, page: number): Promise<VnNotePage>
    saveNote(mediaId: number, id: number | null, input: VnNoteInput): Promise<number>
    removeNote(mediaId: number, id: number): Promise<void>
  }
  media: {
    list(filter: MediaListFilter): Promise<MediaItem[]>
    listPage(request: MediaListPageRequest): Promise<MediaListPage>
    homeOverview(): Promise<HomeLibraryOverview>
    seasonalAnime(year: number, includeUnknown?: boolean): Promise<SeasonalAnimeOverview>
    get(id: number): Promise<MediaDetail | null>
    create(input: MediaItemInput): Promise<number>
    update(id: number, input: Partial<MediaItemInput>): Promise<void>
    // "I watched/read another one": advances progress with status promotion,
    // and wraps a finished title into a fresh rewatch pass instead of running
    // past its total. Also credits today's checklist if an item covers this
    // media type. @shared/mediaProgress owns the rules.
    logProgress(id: number): Promise<MediaProgressLogged>
    remove(id: number): Promise<void>
    removeCharacter(mediaId: number, characterId: number): Promise<void>
    statusCounts(mediaType: string): Promise<Record<string, number>>
    facets(mediaType: string): Promise<MediaListFacets>
    timeStats(): Promise<LibraryTimeStats>
    // Every consumed title of one type, biggest first (/stats "Show all").
    timeStatsType(mediaType: MediaType): Promise<TimeStatsItem[]>
    // Score values and finished-titles-by-release-decade for /stats.
    libraryInsights(): Promise<LibraryInsights>
    // People and studios ranked by the time of the titles they are credited on.
    creditTime(): Promise<CreditTimeGroup[]>
    // Japanese-roadmap immersion milestones (anime/manga/novels completed,
    // statuses resolved positionally so renames keep working).
    jpMilestones(): Promise<JpMilestones>
    // Saved reading/watching positions for Home's resume strip.
    resumePoints(): Promise<ResumePoint[]>
    // Every dated log, day-bucketed, for the /stats activity grid.
    activityHeatmap(): Promise<ActivityHeatmap>
  }
  // The TV episode catalogue behind the detail page's Seasons tab. Separate
  // from `video`, which is the files you have on disk — these rows exist for
  // every episode TMDB lists, and the two are joined for the Play affordance.
  tv: {
    seasons(mediaId: number): Promise<TvSeason[]>
    // Ticking an episode routes a first-time watch through the same
    // logProgress path as video:markWatched, so status promotion, the rewatch
    // wrap and checklist credit stay in one place.
    setWatched(episodeId: number, watched: boolean): Promise<void>
    // Whole-season toggle; marking skips unaired episodes, unmarking clears all.
    setSeasonWatched(mediaId: number, season: number, watched: boolean): Promise<void>
  }
  people: {
    // role filters the browse list to people with that kind of credit (and
    // sorts by how many they have); mediaType further scopes it to one media
    // type (so movie Directors don't include anime directors). Omit both for
    // the pickers (any person).
    list(
      search?: string,
      role?: CreditRole,
      mediaType?: MediaType | MediaType[],
      limit?: number
    ): Promise<Person[]>
    get(id: number): Promise<Person | null>
    credits(id: number): Promise<PersonCredit[]>
    // The people who most often act or voice beside this person (two or more
    // shared titles), most shared first.
    costars(id: number, limit?: number): Promise<PersonCostar[]>
    // Everyone with `role` on titles of one media type, with their works there.
    directory(query: PersonDirectoryQuery): Promise<PersonDirectoryEntry[]>
    upsert(input: Partial<Person> & { name: string }): Promise<number>
    remove(id: number): Promise<void>
  }
  companies: {
    list(search?: string, mediaType?: MediaType | MediaType[], limit?: number): Promise<Company[]>
    // The Studios directory: companies on one type's titles, with covers.
    directory(query: CompanyDirectoryQuery): Promise<CompanyDirectoryEntry[]>
    get(id: number): Promise<Company | null>
    media(id: number): Promise<MediaItem[]>
    // Crew credited on two or more of this company's works, most shared first.
    collaborators(id: number, limit?: number): Promise<CompanyCollaborator[]>
    upsert(input: Partial<Company> & { name: string }): Promise<number>
    remove(id: number): Promise<void>
  }
  characters: {
    list(search?: string): Promise<Character[]>
    get(id: number): Promise<Character | null>
    roles(id: number): Promise<CharacterAppearance[]>
    upsert(input: Partial<Character> & { name: string }): Promise<number>
    remove(id: number): Promise<void>
  }
  images: {
    // Hand-picked media covers, person photos and character images. A pick on
    // an imported entity is held through re-imports until revert().
    overrideState(kind: ImageOverrideKind, id: number): Promise<ImageOverrideState>
    // null removes the image on purpose.
    setManual(kind: ImageOverrideKind, id: number, path: string | null): Promise<void>
    // Puts the imported image back; returns the restored path.
    revert(kind: ImageOverrideKind, id: number): Promise<string | null>
    // Picker sources; both return a stored relative path under media/.
    fromUrl(url: string): Promise<string>
    fromArt(imageId: number): Promise<string>
  }
  credits: {
    remove(creditId: number): Promise<void>
  }
  mediaCompanies: {
    remove(id: number): Promise<void>
  }
  tags: {
    list(): Promise<Tag[]>
    get(id: number): Promise<Tag | null>
    // Browse pages: all tags with per-type usage counts, and everything
    // (cross-type) carrying one tag.
    listWithCounts(): Promise<TagWithCounts[]>
    media(id: number): Promise<MediaItem[]>
    upsert(input: { name: string; category?: string | null }): Promise<number>
    remove(id: number): Promise<void>
  }
  search: {
    global(query: string): Promise<GlobalSearchResults>
  }
  quiz: {
    availability(request: QuizAvailabilityRequest): Promise<QuizAvailability>
    // The Football block of availability alone, for the Football quiz pages.
    footballAvailability(): Promise<QuizFootballAvailability>
    challengePool(request: QuizChallengeRequest): Promise<QuizChallengeQuestion[]>
    // The pool of playable anime theme songs for the song quiz, narrowed by the
    // given filter (OP/ED, list statuses). Game logic runs in the renderer.
    songPool(filter: QuizSongFilter): Promise<QuizSong[]>
    // Library MCQ pools for the cast and synopsis quizzes: photographed screen
    // actors and synopses. The renderer deals from them.
    castPool(filter: QuizLibFilter): Promise<QuizCastItem[]>
    // A dealt same-voice round: the VA pool is hundreds of thousands of
    // character appearances on a large library, so main builds the questions.
    vaQuestions(filter: QuizLibFilter, count: number, seed: number): Promise<VaQuizQuestionSeed[]>
    // A dealt "name the voice actor" round, built in the quiz pool process.
    vaNameQuestions(filter: QuizLibFilter, count: number, seed: number): Promise<VaNameQuestionSeed[]>
    synopsisPool(filter: QuizSynopsisFilter): Promise<QuizSynopsisItem[]>
    // Normalized contender pool for tournament mode, resolved from one library
    // source. Returns the whole matching set; the renderer shuffles and caps.
    tournamentPool(source: TournamentSource): Promise<TournamentEntry[]>
    // Finished-round history: pages log a session at game end; setup screens
    // show the personal best + recent rounds.
    logSession(input: QuizSessionInput): Promise<number>
    // limit = how many recent rounds come back (default 15; the graded-reading
    // page asks for 200 to find per-passage bests in settings.passageKey).
    history(kind: QuizKind, limit?: number, playMode?: QuizPlayMode): Promise<QuizHistory>
  }
  hltb: {
    // Looks the item's title up on HowLongToBeat and stores the main / extra /
    // completionist times under metadata.hltb — and, for games, writes the
    // Main Story hours to total_units (HLTB is the authoritative game length;
    // a miss never touches it). Null when no match was found (games imported
    // via RAWG get this automatically at import time).
    fetch(mediaId: number): Promise<HltbTimes | null>
  }
  games: {
    // Launch-from-app + playtime tracking for games/VNs (gameLaunch.ts).
    // Fire-and-poll, mokuroRun-style: launch throws synchronously on
    // user-fixable problems (not Windows / already tracking / no exe linked /
    // exe missing) and the session is polled via sessionStatus — EXCEPT that
    // the game child is never killed: no cancel channel, and at quit the
    // session is finalized while the game keeps running.
    overview(mediaId: number): Promise<GameLaunchOverview>
    // Main-side file picker; persists the choice and returns it (null = cancel).
    pickExe(mediaId: number): Promise<string | null>
    clearExe(mediaId: number): Promise<void>
    // Without a choice the preferred way to play is used (a linked game file
    // marked preferred, else the executable, else the only game file).
    launch(mediaId: number, choice?: GameLaunchChoice | null): Promise<{ id: string }>
    sessionStatus(): Promise<GameLaunchStatus | null>
    // Titles with an exe or a game file linked right now — the Installed page.
    installed(): Promise<InstalledGame[]>
    // The executable plus every linked game file and who plays it.
    playOptions(mediaId: number): Promise<GamePlayOptions>
    // Main-side picker; reads the file's id and platform (null = cancel).
    pickRom(mediaId: number): Promise<GameRom | null>
    unlinkRom(romId: number): Promise<void>
    // null makes the executable the way to play.
    setPreferredRom(mediaId: number, romId: number | null): Promise<void>
    updateRom(
      romId: number,
      upd: { platform?: PlatformKey; emulatorId?: number | null; gameCode?: string | null }
    ): Promise<GameRom>
    // Copies the last emulated session's screenshots into the game's Art tab.
    importSessionShots(sessionId: string): Promise<{ added: number; skipped: number }>
    // "Find game files": folder picker in main, then a polled read-only walk.
    // A console limits the results to that console's files (its console page).
    romScanStart(platform?: PlatformKey): Promise<{ id: string } | null>
    romScanStatus(): Promise<RomScanStatus | null>
    romScanCancel(): Promise<void>
    romScanAccept(items: { resultId: number; mediaId: number }[]): Promise<RomScanAcceptResult>
    emulationStats(): Promise<EmulationStats>
  }

  // ---- GameBanana mods (gamebanana.ts) ----
  // Every call is a user action (Search, Load mods, opening a mod); adult
  // content is filtered out in main and never reaches these results.
  mods: {
    searchGames(query: string): Promise<GbGame[]>
    link(mediaId: number): Promise<GbLink | null>
    // null removes the link.
    setLink(mediaId: number, gameId: number | null): Promise<GbLink | null>
    list(gameId: number, sort: GbSort, page: number): Promise<GbModPage>
    // null when the mod is hidden, private or rated for adults.
    detail(modId: number): Promise<GbModDetail | null>
    // Linked game files whose emulator can take mods, and why not otherwise.
    targets(mediaId: number): Promise<ModTarget[]>
    // Download + unpack + plan, then the job waits in 'awaiting' until
    // confirm() (the user saw the destination) or cancel().
    install(req: { mediaId: number; romId: number; modId: number; fileId: number }): Promise<{ id: string }>
    status(): Promise<ModJobStatus | null>
    // installId null = the user cancelled during the copy.
    confirm(jobId: string, variantIndex?: number): Promise<{ installId: number | null }>
    cancel(jobId: string): Promise<void>
    // null = mods whose game was deleted from the library.
    installed(mediaId: number | null): Promise<ModInstallInfo[]>
    // Both touch only the files NaviHUB recorded, unchanged since.
    uninstall(installId: number): Promise<ModRemoveResult>
    setEnabled(installId: number, enabled: boolean): Promise<ModRemoveResult>
    // Install ids GameBanana has updated since (network, user action).
    checkUpdates(mediaId: number): Promise<number[]>
    // The 7-Zip program in use, or null when none is found.
    sevenZip(): Promise<string | null>
  }

  // ---- Emulators (emulation.ts) ----
  // Emulators installed on this machine. Pickers live in main, so nothing
  // the renderer sends is ever executed as a path.
  emulators: {
    list(): Promise<EmulatorInfo[]>
    // `platform` is the console it was added from: a custom emulator or RetroArch
    // takes it on; a known preset keeps its own consoles.
    add(platform?: PlatformKey): Promise<EmulatorInfo | null>
    // The program's icon as a data URL; null when the file is missing.
    icon(id: number): Promise<string | null>
    update(id: number, upd: EmulatorUpdate): Promise<EmulatorInfo>
    remove(id: number): Promise<void>
    // null clears the platform's default.
    setDefault(platform: PlatformKey, emulatorId: number | null): Promise<void>
    locate(id: number): Promise<EmulatorInfo | null>
    pickCore(id: number): Promise<EmulatorInfo | null>
    pickFolder(id: number, which: 'data' | 'screenshots'): Promise<EmulatorInfo | null>
  }
  achievements: {
    // Tracking is opt-in per title and only offered where an exe is (or once
    // was) linked. A Steam set is fetched from the Web API and its unlocks are
    // read out of the crack's Steam emulator; a RetroAchievements set and its
    // unlocks both come from the user's RA account.
    list(mediaId: number): Promise<AchievementListPayload>
    // Steam app id guesses for the setup dialog; `exact` needs no confirming.
    // `localOnly` returns just the locally linked id and makes no request.
    resolveSteam(mediaId: number, localOnly?: boolean): Promise<SteamAppCandidate[]>
    setupSteam(mediaId: number, appid: string): Promise<AchievementSetupResult>
    raConsoles(): Promise<{ id: string; name: string }[]>
    raSearch(query: string, consoleId: string): Promise<RaGameCandidate[]>
    setupRa(mediaId: number, raGameId: string): Promise<AchievementSetupResult>
    // Re-run whichever provider the title already uses. Authoritative for the
    // set (prunes what the provider dropped); unlocks survive.
    refresh(mediaId: number): Promise<AchievementSetupResult>
    // Retroactive sweep of the emulator save files. `found: 0` is the
    // diagnostic that nothing on disk is writing unlocks for this game.
    // Also withdraws emulator unlocks the files now mark not earned.
    importEmu(mediaId: number): Promise<AchievementEmuImport>
    toggleManual(achievementId: number, unlocked: boolean): Promise<void>
    // Marks several achievements earned by hand with one date (epoch ms, or
    // null for now); never overwrites a tracked unlock. Returns how many changed.
    markEarnedMany(achievementIds: number[], unlockedAtMs: number | null): Promise<number>
    // Trades the names (with text and art) of two achievements in one set.
    swapNames(firstId: number, secondId: number): Promise<void>
    // null = nothing to warn about before launching this title.
    launchCheck(mediaId: number): Promise<AchievementLaunchCheck | null>
    // The tracking check: a read-only look at the game folder and every save
    // file, as one verdict with its fix (achievementHealth.ts).
    health(mediaId: number): Promise<AchievementHealth>
    // Opens the linked executable's folder in the system file manager.
    openGameFolder(mediaId: number): Promise<void>
    // DLC sections: name a set of achievements, rename, or ungroup (the
    // achievements return to the base game). createGroups is all or nothing
    // and returns the new ids in order.
    createGroups(mediaId: number, groups: { name: string; achievementIds: number[] }[]): Promise<number[]>
    renameGroup(groupId: number, name: string): Promise<void>
    deleteGroup(groupId: number): Promise<void>
    // One-click achievement saving for a game already running Goldberg: writes
    // a complete steam_settings/achievements.json beside its DLL (never touching
    // the DLL), backing up the release's own list once.
    goldbergState(mediaId: number): Promise<GoldbergState>
    goldbergInstall(mediaId: number): Promise<GoldbergState>
    goldbergRestore(mediaId: number): Promise<GoldbergState>
    disable(mediaId: number): Promise<void>
    // Polled while a session runs; the in-game overlay (achPopup.ts) and this
    // both read it — one for the popup cards, this for the toast + list refresh.
    watchStatus(): Promise<AchievementWatchStatus | null>
    // Raises the in-game overlay with a fake unlock card + chime, so visibility
    // over a fullscreen game can be verified without earning an achievement.
    testPopup(): Promise<void>
    overview(): Promise<AchievementsOverview>
    recent(limit?: number): Promise<AchievementUnlockEvent[]>
    cardSummaries(): Promise<Record<number, { unlocked: number; total: number }>>
    // Writes a Goldberg steam_settings folder into a directory the user picks;
    // it never touches the game folder. null = the picker was cancelled.
    generateGoldberg(mediaId: number): Promise<{ dir: string; achievements: number } | null>
  }
  lists: {
    // Curated, ordered, type-scoped collections. `kind` filters the index.
    list(kind?: ListKind | null): Promise<ListSummary[]>
    get(id: number): Promise<ListDetail | null>
    create(input: ListInput): Promise<number>
    update(
      id: number,
      input: { title?: string; description?: string | null; ranked?: boolean }
    ): Promise<void>
    remove(id: number): Promise<void>
    addItem(listId: number, entityId: number, note?: string | null): Promise<number>
    removeItem(itemId: number): Promise<void>
    removeItemByEntity(listId: number, entityId: number): Promise<void>
    updateItem(itemId: number, patch: { note?: string | null }): Promise<void>
    reorder(listId: number, orderedItemIds: number[]): Promise<void>
    forEntity(
      kind: ListKind,
      entityId: number
    ): Promise<{ id: number; title: string; contains: boolean }[]>
  }
  quotes: {
    // The quote book. list() unions read-only VN notebook quotes unless a
    // speaker filter is given; save() creates without an id, replaces with one.
    list(filter?: QuoteFilter): Promise<SavedQuote[]>
    get(id: number): Promise<SavedQuote | null>
    save(input: QuoteInput, id?: number | null): Promise<number>
    setFavorite(id: number, favorite: boolean): Promise<void>
    remove(id: number): Promise<void>
  }
  kindle: {
    // The Kindle (KOReader) bridge. Every call starts from a user action:
    // check() detects the device and reads it (read-only, with a snapshot);
    // status() reports the last check without touching the device.
    status(): Promise<KindleStatus>
    check(): Promise<KindleStatus>
    preview(): Promise<KindleImportPreview>
    apply(selection: KindleApplySelection): Promise<KindleImportResult>
    undoLastImport(): Promise<KindleUndoResult>
    link(md5: string, mediaId: number): Promise<void>
    unlink(md5: string): Promise<void>
    // A manga series folder on the device, linked as a whole to a library manga.
    linkSeries(seriesKey: string, mediaId: number): Promise<void>
    unlinkSeries(seriesKey: string): Promise<void>
    bookReading(mediaId: number): Promise<KindleBookReading>
    // EPUBs NaviHUB makes for the Kindle (local files; nothing is sent).
    // Send to Kindle: books into documents/NaviHUB/ on a connected Kindle.
    // sendPreview reads only; send starts a task and returns at once, and
    // sendStatus is polled while it runs.
    sendPreview(items: KindleSendItem[]): Promise<KindleSendPreview>
    send(items: KindleSendItem[]): Promise<KindleSendStatus>
    sendStatus(): Promise<KindleSendStatus>
    // Uploads that may have left a partial file; resolveUnfinished checks one
    // on the device and removes it only if it is not the complete file.
    unfinishedSends(): Promise<KindleUnfinishedSend[]>
    resolveUnfinished(id: number): Promise<KindleUnfinishedResult>
    makeBook(request: KindleBookRequest): Promise<KindleMadeBook>
    madeBooks(): Promise<KindleMadeBook[]>
    revealMadeBook(fileName: string): Promise<void>
  }
  tierLists: {
    // TierMaker-style boards over the same ListKinds as lists. The picker flow
    // is the UniversalPicker; items land in the pool and are dragged onto rows.
    list(kind?: ListKind | null): Promise<TierListSummary[]>
    get(id: number): Promise<TierBoard | null>
    create(input: TierListInput): Promise<number>
    update(id: number, input: { title?: string; description?: string | null }): Promise<void>
    remove(id: number): Promise<void>
    // Replaces every row of the board (rename/recolor/reorder/add/delete) in
    // one transaction. Deleting a row returns its items to the pool.
    setRows(listId: number, rows: TierRowInput[]): Promise<void>
    // Persists one drag: containers in display order with their item ids in
    // order. One transaction per call.
    persistBoard(listId: number, placements: TierPlacement[]): Promise<void>
    addItem(listId: number, entityId: number): Promise<number> // lands in the pool
    removeItem(itemId: number): Promise<void>
  }
  checklist: {
    // Daily/weekly recurring board (/checklist). Built-in items live in
    // src/shared/checklist.ts, custom ones in checklist_custom. "Today" and
    // every period key are computed in main from local dates; an optional
    // `day` is one the user stepped back to (a date string main sent), which
    // main validates. Omitted means today.
    status(day?: string): Promise<ChecklistStatus>
    addTask(key: string, cadence: ChecklistCadence): Promise<number>
    // Soft delete: past days keep the rules that judged them.
    removeTask(id: number): Promise<void>
    // null clears a per-board target override. Applies from the current period on.
    setTarget(id: number, target: number | null): Promise<void>
    // Daily items: weekday mask (bit = getUTCDay()); null = every day.
    setDays(id: number, days: number | null): Promise<void>
    reorder(cadence: ChecklistCadence, orderedIds: number[]): Promise<void>
    // mediaLog items: logging performs the tracking write (episode +1 /
    // rewatch / mark watched) and records what to restore on undo.
    logMedia(
      taskKey: string,
      cadence: ChecklistCadence,
      mediaId: number,
      day?: string
    ): Promise<MediaProgressLogged>
    // mediaSession items (books, VNs): planned -> in progress, never finished.
    logSession(
      taskKey: string,
      cadence: ChecklistCadence,
      mediaId: number,
      day?: string
    ): Promise<{ logId: number; title: string; status: string | null }>
    undoLog(logId: number): Promise<void>
    tick(taskKey: string, cadence: ChecklistCadence, day?: string): Promise<number>
    untick(taskKey: string, cadence: ChecklistCadence, day?: string): Promise<void>
    // Manual credit toward a detected or counter item — un-clamped, undoable,
    // and the reason nothing on the board can be impossible to finish.
    credit(taskKey: string, cadence: ChecklistCadence, amount?: number, day?: string): Promise<number>
    // taskId null = the whole day is a rest day. Unlimited; shown on the heatmap.
    skip(taskId: number | null, cadence: ChecklistCadence, skipped: boolean, day?: string): Promise<void>
    createCustom(
      input: ChecklistCustomInput,
      cadence: ChecklistCadence,
      days: number | null
    ): Promise<number>
    updateCustom(id: number, input: Omit<ChecklistCustomInput, 'target'>): Promise<void>
    // Permanent: the item and every entry it ever logged.
    deleteCustom(id: number): Promise<void>
  }
  anilist: {
    search(query: string): Promise<ImportSearchResult[]>
    import(anilistId: number): Promise<ImportSummary>
  }
  anilistManga: {
    search(query: string): Promise<ImportSearchResult[]>
    import(anilistId: number): Promise<ImportSummary>
  }
  tmdb: {
    search(query: string): Promise<ImportSearchResult[]>
    import(tmdbId: number): Promise<ImportSummary>
  }
  tmdbTv: {
    search(query: string): Promise<ImportSearchResult[]>
    import(tmdbId: number): Promise<ImportSummary>
  }
  vndb: {
    search(query: string): Promise<ImportSearchResult[]>
    import(vndbId: number): Promise<ImportSummary>
  }
  rawg: {
    // Legacy games source (RAWG's chronic outages) — kept so existing 'rawg'
    // rows stay re-importable if it recovers; the UI imports via igdb now.
    search(query: string): Promise<ImportSearchResult[]>
    import(rawgId: number): Promise<ImportSummary>
  }
  igdb: {
    // Shelved games source (needs Twitch 2FA the user's phone region can't
    // enroll in) — kept alongside rawg for existing rows / a future revival.
    search(query: string): Promise<ImportSearchResult[]>
    import(igdbId: number): Promise<ImportSummary>
  }
  steam: {
    // Games source since 2026-08-10: Steam's storefront API — keyless, no
    // account. No length data (HLTB is the only length source) and no cast.
    search(query: string): Promise<ImportSearchResult[]>
    import(appId: number): Promise<ImportSummary>
    // Fills REAL Metacritic scores into game rows missing one (RAWG's sync
    // went stale for 2023+ releases) by exact-name lookup on Steam. Throttled
    // for Steam's rate limits; misses are stamped so re-runs skip them, which
    // also makes an interrupted run resumable.
    // missed = definitive "no score on Steam" (stamped, skipped on re-runs);
    // failed = transient network failures (unstamped — a re-run retries them).
    backfillMetacritic(): Promise<{
      scanned: number
      updated: number
      missed: number
      failed: number
    }>
  }
  rawgCatalog: {
    // The OFFLINE games catalog (console coverage): RAWG's final CC0 dump as
    // a local FTS-searchable pack, downloaded once from this repo's
    // games-catalog prerelease. Imports
    // write external_source 'rawg' so API-era rows match instead of
    // duplicating. search throws a friendly error until installed.
    search(query: string): Promise<ImportSearchResult[]>
    import(catalogId: number): Promise<ImportSummary>
    status(): Promise<GamesCatalogStatus>
    install(): Promise<GamesCatalogStatus>
  }
  gameCatalog: {
    // The games catalog v2 (games-catalog-2 prerelease): LaunchBox works with
    // real box art (Japanese first), Bangumi links and the RAWG/Steam id
    // bridge. import also reads the game's cast from Bangumi when linked.
    search(query: string): Promise<ImportSearchResult[]>
    import(workId: number): Promise<ImportSummary>
    status(): Promise<GamesCatalogStatus>
    install(): Promise<GamesCatalogStatus>
  }
  gameLinks: {
    // A game's catalog work and Bangumi subject, and the user's corrections
    // (manual links and unlinks, never overridden by automatic passes).
    get(mediaId: number): Promise<GameLinksState>
    searchWorks(query: string): Promise<GameWorkSummary[]>
    setWork(mediaId: number, workId: number): Promise<ImportSummary>
    unlinkWork(mediaId: number): Promise<void>
    searchBangumi(query: string): Promise<BangumiCandidate[]>
    setBangumi(mediaId: number, subjectId: number): Promise<GameCastResult>
    unlinkBangumi(mediaId: number): Promise<void>
    // Turns the franchise wiki off for this game and removes the cast it brought.
    unlinkWiki(mediaId: number): Promise<void>
    reset(mediaId: number, source: ExternalLinkSource): Promise<void>
    refreshCast(mediaId: number): Promise<GameCastResult>
  }
  gameUpgrade: {
    // Brings existing games up to the catalog: plan is the dry run (nothing
    // written), start runs it in the background (poll status), resumable.
    plan(): Promise<GameUpgradePlan>
    start(): Promise<GameUpgradeStatus>
    status(): Promise<GameUpgradeStatus>
    cancel(): Promise<void>
  }
  bulk: {
    // The /bulk page: top-N lists per media type (vocabulary in
    // @shared/bulkImport.ts). preview resolves the list EXCLUDING titles
    // already in the library — skipped rows don't consume slots, so top-100
    // always means 100 new; start imports the user's SELECTION through the
    // normal importers
    // in bulk mode (lite characters / no OMDb / no HLTB) and returns
    // immediately — progress is polled via status (500ms while running),
    // cancel keeps everything imported so far. Skip-existing makes any
    // interrupted run resumable by re-running the same list.
    preview(params: BulkListParams): Promise<BulkPreviewItem[]>
    start(payload: BulkStartPayload): Promise<BulkRunStatus>
    status(): Promise<BulkRunStatus>
    cancel(): Promise<void>
    // Starts a new run over the last run's failed titles.
    retryFailed(): Promise<BulkRunStatus>
    // Deletes the titles the last run created, except any tracked, scored,
    // favorited or annotated since. Last run only, and only until the app quits.
    undoLast(): Promise<{ removed: number; kept: number }>
  }
  hardcover: {
    search(query: string): Promise<ImportSearchResult[]>
    import(bookId: number): Promise<ImportSummary>
  }
  books: {
    // The edition picker (Hardcover rows only) and the user's chosen edition.
    editions(mediaId: number): Promise<BookEdition[]>
    edition(mediaId: number): Promise<ChosenBookEdition | null>
    chooseEdition(mediaId: number, editionId: number): Promise<ChosenBookEdition>
    clearEdition(mediaId: number): Promise<void>
  }
  openlibrary: {
    search(query: string): Promise<ImportSearchResult[]>
    // Open Library work ids are strings ("OL45883W").
    import(olId: string): Promise<ImportSummary>
  }
  themes: {
    // Fetch an anime's OP/ED songs (+ audio + artists) from AnimeThemes.
    import(mediaId: number): Promise<ThemeImportSummary>
    // The Songs page (/anime/songs): every theme in the library, narrowed by
    // the SAME MediaListFilter the anime list page builds plus song-level
    // filters. Returns the whole matching set — the page queues it as-is.
    list(filter: ThemeSongFilter): Promise<ThemeSongEntry[]>
    // Unfiltered totals for the header ("N of M playable · K favorites").
    counts(): Promise<ThemeSongCounts>
    favorite(themeId: number): Promise<boolean>
    setFavorite(themeId: number, favorite: boolean): Promise<void>
    // A theme's opening/ending videos: the rows already known, no network.
    videos(themeId: number): Promise<ThemeVideo[]>
    // Ask AnimeThemes for them (songs saved before videos existed have none).
    fetchVideos(themeId: number): Promise<ThemeVideo[]>
    // Download: keep one for offline use (keeps a stream's bytes, no second fetch).
    saveVideo(videoId: number): Promise<ThemeVideo>
    removeSavedVideo(videoId: number): Promise<void>
    // Stream: fetch one for the player without keeping it; it plays from
    // navimg://themestream/<videoId> while it downloads.
    streamVideo(videoId: number): Promise<ThemeVideoJob>
    // Stop an unfinished stream nobody kept (its partial is deleted).
    stopVideoStream(videoId: number): Promise<void>
    videoJob(videoId: number): Promise<ThemeVideoJob>
  }
  pictures: {
    // Wallpapers + fan art per media item; files live under pictures.dir.
    // mediaId null everywhere below means the gallery's Unsorted bucket.
    list(mediaId: number, kind: ImageKind): Promise<MediaImage[]>
    // Browse-dialog searches (main-process — renderer CSP blocks remote fetch).
    // Sources this title can browse, in tab order (pictures.listSources).
    sources(mediaId: number | null, kind: ImageKind): Promise<WallpaperSourceInfo[]>
    // query is ignored by id-bound sources (TMDB, VNDB, AniList banner).
    // minSize narrows Wallhaven to at least that size (finding a larger copy).
    search(
      mediaId: number | null,
      source: WallpaperSource,
      query: string,
      page: number,
      minSize?: { width: number; height: number } | null
    ): Promise<WallpaperSearchPage>
    // Download a picked search result / pasted URL into pictures.dir + record it.
    addFromSearch(
      mediaId: number | null,
      kind: ImageKind,
      result: WallpaperSearchResult
    ): Promise<MediaImage>
    addFromUrl(mediaId: number | null, kind: ImageKind, url: string): Promise<MediaImage>
    // Native multi-select picker; copies into pictures.dir. [] when cancelled.
    addFromFiles(mediaId: number | null, kind: ImageKind): Promise<MediaImage[]>
    // Files dropped on the gallery (absolute paths from pathForFile).
    addFromPaths(mediaId: number | null, kind: ImageKind, paths: string[]): Promise<PicturePathsResult>
    // The local path of a dropped File; '' when it has none. Not an IPC call.
    pathForFile(file: File): string
    // Swaps the image's file for a larger Browse result, keeping the row.
    replace(imageId: number, result: WallpaperSearchResult): Promise<MediaImage>
    fileInfo(imageId: number): Promise<PictureFileInfo>
    showInFolder(imageId: number): Promise<void>
    // Removes the row and deletes its file on disk (and its slideshow copy).
    remove(imageId: number): Promise<void>
    // Adds/removes a COPY of the image in the Windows desktop-slideshow folder
    // (slideshow.dir); the OS does the rotating. Returns the updated row.
    toggleSlideshow(imageId: number): Promise<MediaImage>
    // Flags one image as the item's full-page detail backdrop; null clears it.
    setBackground(mediaId: number, imageId: number | null): Promise<void>
    // Opens slideshow.dir in the OS file manager (creating it if needed) so the
    // user can point Windows Personalization > Background > Slideshow at it.
    openSlideshowFolder(): Promise<void>
    // The Pictures gallery: every image, narrowed by the filter. Probes missing
    // dimensions in a bounded batch first.
    gallery(filter: PictureGalleryFilter): Promise<MediaImage[]>
    // One random favorite for the Home widget; null when there are none.
    homePick(): Promise<MediaImage | null>
    setFavorite(imageIds: number[], favorite: boolean): Promise<void>
    // To another title or Unsorted (mediaId null); kind null keeps each image's
    // own. Files move into the target folder.
    move(imageIds: number[], mediaId: number | null, kind: ImageKind | null): Promise<MediaImage[]>
    albums(): Promise<PictureAlbum[]>
    album(albumId: number): Promise<PictureAlbum>
    albumCreate(name: string, imageIds: number[]): Promise<PictureAlbum>
    albumRename(albumId: number, name: string): Promise<void>
    albumDelete(albumId: number): Promise<void>
    albumAdd(albumId: number, imageIds: number[]): Promise<void>
    albumRemove(albumId: number, imageIds: number[]): Promise<void>
    // The album's full new order.
    albumReorder(albumId: number, orderedIds: number[]): Promise<void>
    tags(): Promise<PictureTag[]>
    // Creates the tag when the name is new (case-insensitive match otherwise).
    tag(imageIds: number[], name: string): Promise<PictureTag>
    untag(imageIds: number[], tagId: number): Promise<void>
    tagRename(tagId: number, name: string): Promise<void>
    tagDelete(tagId: number): Promise<void>
    // Manual, or the folder mirrors favorites / one album exactly.
    slideshowSource(): Promise<SlideshowSource>
    setSlideshowSource(source: SlideshowSource): Promise<SlideshowSyncResult>
  }
  franchise: {
    // The curated franchise data ships in the bundle (@shared/franchises) —
    // these only cache its remote art locally (src/main/franchiseArt.ts).
    // ensureArt fires a background batch download of whatever is missing and
    // returns immediately; poll artStatus while running, then re-fetch artMap.
    ensureArt(franchiseId: string): Promise<{ started: boolean }>
    // url -> cached relative path (null = not downloaded yet, render the URL).
    artMap(franchiseId: string): Promise<Record<string, string | null>>
    // The index page's set: franchiseId -> cached hero path (null = not yet).
    ensureHeroes(): Promise<{ started: boolean }>
    heroMap(): Promise<Record<string, string | null>>
    artStatus(): Promise<FranchiseArtStatus>
  }
  history: {
    // Curated content ships in the bundle (src/shared/history/content) and is
    // loaded lazily in main; these views resolve it against this machine's
    // library, marks, notes and archive files.
    overview(): Promise<HistoryOverview>
    borders(): Promise<HistoryBorders>
    /** The borders before 1700, a separate file loaded only when asked for. */
    bordersAncient(): Promise<HistoryBorders>
    mapPins(): Promise<HistoryMapPin[]>
    /** Map border units that have a state page (the map's click-through). */
    mapPolities(): Promise<HistoryMapPolity[]>
    /** Every theme across time, for the themes index. */
    themes(): Promise<HistoryThemeRow[]>
    /** Every page and interpretation, for the Browse index (/history/browse). */
    browse(): Promise<HistoryBrowseRow[]>
    /** Events dated to this month and day (Home's "On this day"). */
    onThisDay(month: number, day: number): Promise<HistoryOnThisDay[]>
    decade(start: number): Promise<HistoryDecade>
    /** A History quiz round, dealt from read pages or every page. */
    quizDeal(request: HistoryQuizRequest): Promise<HistoryQuizQuestion[]>
    /** Questions each History quiz kind can deal from. */
    quizCounts(scope: HistoryQuizScope): Promise<HistoryQuizCounts>
    /** The world in one year (astronomical: 0 is 1 BCE). */
    year(year: number): Promise<HistoryYear>
    // ref = `event:<slug>`, `person:<slug>`, `period:<slug>` or `place:<slug>`.
    article(ref: string): Promise<HistoryArticleView | null>
    sources(): Promise<HistorySourceRow[]>
    source(id: string): Promise<HistorySourceView | null>
    search(query: string): Promise<HistorySearchHit[]>
    // History links of one library title, for its detail page.
    backlinks(mediaId: number): Promise<HistoryMediaBacklink[]>
    setMark(ref: string, field: 'read' | 'favorite', value: boolean): Promise<HistoryMark>
    // An empty body removes the note.
    saveNote(ref: string, body: string, kind: HistoryNoteKind): Promise<HistoryNote | null>
    notes(kind?: HistoryNoteKind): Promise<HistoryNoteRow[]>
    // Pages the user looked up and did not find, for the next research session.
    requests(): Promise<HistoryRequest[]>
    addRequest(query: string, body: string): Promise<HistoryRequestRecord>
    setRequestDone(id: number, done: boolean): Promise<boolean>
    removeRequest(id: number): Promise<void>
    linkMedia(ref: string, mediaId: number, kind: string): Promise<number>
    unlinkMedia(id: number): Promise<void>
    userEntities(): Promise<HistoryUserEntity[]>
    userEntity(id: string): Promise<HistoryUserEntity | null>
    // Validated like committed content; a new entity gets a `my-` id.
    saveUserEntity(entity: HistoryUserEntity): Promise<HistorySaveResult>
    removeUserEntity(id: string): Promise<void>
    imageStatus(): Promise<HistoryImageStatus>
    // Archive files (history.dir): attaching opens a picker and copies the
    // file in; research suggestions download in the background. Poll
    // archiveJobs while either runs.
    attachFile(ref: string): Promise<{ started: boolean }>
    downloadSuggestion(ref: string, suggestionId: string): Promise<{ started: boolean }>
    archiveJobs(): Promise<HistoryArchiveJob[]>
    cancelArchiveJob(id: string): Promise<void>
    openArchive(rowId: number): Promise<void>
    removeArchive(rowId: number, deleteFile: boolean): Promise<void>
  }
  torrents: {
    // Progressive Jackett search (main-process — renderer CSP blocks remote
    // fetch): start a job that fans out per indexer, then poll searchStatus
    // with the number of results already held. cancelSearch keeps what's found.
    startSearch(query: string, categories: number[]): Promise<{ id: string }>
    searchStatus(offset: number): Promise<TorrentSearchStatus | null>
    cancelSearch(id: string): Promise<void>
    // Hand a result to qBittorrent (magnet preferred, Jackett link fallback).
    add(input: TorrentAddInput): Promise<void>
    // Settings "Save & test" probes — never reject, result renders inline.
    testJackett(): Promise<TorrentServiceTestResult>
    testQbittorrent(): Promise<TorrentServiceTestResult>
    // Probe Jackett and, if it's down and local, run its start command and
    // wait for it to bind. Never rejects.
    ensureJackett(): Promise<JackettEnsureResult>
  }
  japanese: {
    // Standalone Japanese-learning section: courses → lessons → cards, with a
    // built-in SRS (src/shared/srs.ts). Only cards from lessons marked learned
    // surface in reviewQueue and quizPool.
    listCourses(): Promise<JpCourseSummary[]>
    getCourse(id: number): Promise<JpCourseDetail | null>
    createCourse(input: JpCourseInput): Promise<number>
    updateCourse(id: number, input: Partial<JpCourseInput>): Promise<void>
    removeCourse(id: number): Promise<void>
    getLesson(id: number): Promise<JpLessonDetail | null>
    createLesson(input: JpLessonInput): Promise<number>
    updateLesson(id: number, patch: { title?: string; body?: string | null }): Promise<void>
    removeLesson(id: number): Promise<void>
    setLessonLearned(id: number, learned: boolean): Promise<void>
    // The fast lane (@shared/japanese/fastLane.ts): a still-new card, or every
    // new card of a lesson (which is also marked learned), goes straight to
    // review due in 14-28 days. No review-log row, so the daily new-card
    // budget is untouched.
    markCardKnown(cardId: number): Promise<JpMarkKnownResult>
    markLessonKnown(lessonId: number): Promise<JpMarkKnownResult>
    createCard(lessonId: number, input: JpCardInput): Promise<number>
    updateCard(id: number, patch: Partial<JpCardInput>): Promise<void>
    removeCard(id: number): Promise<void>
    reviewQueue(newLimit: number): Promise<JpReviewQueue>
    // direction defaults to 'recognition' (the card's own schedule)
    submitReview(cardId: number, grade: SrsGrade, direction?: JpReviewDirection): Promise<JpReviewOutcome>
    quizPool(scope: JpQuizScope): Promise<JpQuizItem[]>
    // End-of-lesson self-check: lesson cards + same-course distractors,
    // available before the lesson is marked learned.
    lessonQuizPool(lessonId: number): Promise<JpLessonQuizPool>
    // Series prep deck: frequency-scan an attached series' OCR/EPUB text and
    // write a "words you'll meet" course. Long-running; poll prepDeckStatus.
    buildPrepDeck(mediaId: number): Promise<PrepDeckSummary>
    prepDeckStatus(): Promise<PrepDeckStatus>
    // Core frequency deck: the next N most frequent words not yet in any deck,
    // sourced from an installed frequency dictionary. Poll coreDeckStatus.
    buildCoreDeck(limit: number): Promise<CoreDeckSummary>
    coreDeckStatus(): Promise<CoreDeckStatus>
    // The next N kanji no card covers yet, from the offline KANJIDIC. Poll kanjiDeckStatus.
    buildKanjiDeck(limit: number): Promise<KanjiDeckSummary>
    kanjiDeckStatus(): Promise<CoreDeckStatus>
    // Comprehension: scan a series' text once, then read the score any time —
    // known/learning splits are recomputed against jp_card on every read.
    scanCoverage(mediaId: number): Promise<JpCoverageDetail>
    coverageScanStatus(): Promise<JpCoverageScanStatus>
    coverage(mediaId: number): Promise<JpCoverageDetail | null>
    coverageList(): Promise<JpCoverageListRow[]>
    // Same tiering applied to arbitrary pasted text (one round trip: tokenize,
    // tier against jp_card, gloss the top unknowns).
    analyzeText(text: string): Promise<JpTextAnalysis>
    // The study path: stepped courses + unscheduled decks + "you are here".
    roadmap(): Promise<JpRoadmap>
    // Which of these words already have a card, and where.
    cardsForFronts(fronts: string[]): Promise<JpFrontStatus[]>
    // Every grammar lesson in the learner's courses, in path order.
    grammarIndex(): Promise<JpGrammarIndexEntry[]>
    builtInStatus(): Promise<JpBuiltInStatus>
    // Plain counts of what the key backfill held back (no hashing; Today banner).
    builtInHeldBack(): Promise<JpBuiltInHeldBack>
    // Offline voice (Open JTalk): a cached ttscache/ clip for text, or null
    // when the voice pack is missing or the text has nothing to say. `reading`
    // holds the engine to the reading the card or entry shows.
    voiceInfo(): Promise<JpVoiceInfo>
    speak(text: string, reading?: string | null): Promise<string | null>
    installVoice(): Promise<JpVoiceInfo>
    removeVoice(): Promise<JpVoiceInfo>
    restoreBuiltIn(): Promise<JpBuiltInStatus>
    // Cards that keep lapsing (>= LEECH_LAPSES), and a full SRS reset for one.
    listLeeches(): Promise<JpLeech[]>
    resetCard(id: number): Promise<void>
    stats(): Promise<JpStats>
    // The JLPT ladder on the roadmap page: per-level card counts and how many
    // have earned a real interval. Progress only — nothing here gates study.
    jlptLadder(): Promise<JpJlptLadder>
    // Review history (heatmap/streaks/grades) + due forecast for the stats page.
    statsDetail(): Promise<JpStatsDetail>
    // Guided Tutor history and the recurring-error ledger. These are durable
    // local evidence snapshots; live recommendations still read current state.
    saveTutorDebrief(input: JpTutorDebriefInput): Promise<number>
    tutorDays(limit?: number): Promise<JpTutorDay[]>
    addTutorError(input: JpTutorErrorInput): Promise<number>
    tutorErrors(limit?: number): Promise<JpTutorError[]>
    resolveTutorError(id: number, resolved: boolean): Promise<void>
    // Vocab mining: find-or-create the capture course/lesson.
    // Grammar points staged as small unlearned lessons under a shared course.
    // Marking a lesson learned introduces its ordinary SRS cards.
    addGrammarPoints(ids: number[]): Promise<GrammarDeckResult>
    addGrammarLevel(level: string): Promise<GrammarDeckResult & { available: number }>
    ensureMiningInbox(): Promise<JpMiningInbox>
    // "I already know this": files words as review-status cards in a pre-learned
    // lesson, so they count as known everywhere (comprehension, the i+1 feed,
    // coverage) without ever queueing as something to study. Returns how many
    // were new — a word that already has a card anywhere is left alone.
    markWordsKnown(words: { front: string; reading?: string | null }[]): Promise<number>
    // Morphological analysis (kuromoji) of an OCR'd text block; [] on failure
    // so callers fall back to manual selection.
    tokenize(text: string): Promise<JpToken[]>
    // Which of the given card fronts already exist anywhere in jp_card — the
    // reader marks them as already-mined.
    minedFronts(fronts: string[]): Promise<string[]>
    // Pool for the pitch-pattern quiz: learned cards joined against installed
    // pitch data (Kanjium), topped up from frequency rows. Sampled per round —
    // plain await from the Start handler, never cached.
    pitchQuizPool(req: {
      source: 'cards' | 'frequency' | 'both'
      limit: number
    }): Promise<PitchPoolItem[]>
    // Pool for the build-a-kanji drill: kanji + real components + decoys.
    componentQuizPool(req: {
      source: { kind: 'cards' } | { kind: 'level'; level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1' }
      limit: number
    }): Promise<ComponentQuizItem[]>
    // Pool for the look-alike drill: pick the right kanji among visual
    // neighbors (same source shape as componentQuizPool).
    lookalikePool(req: {
      source: { kind: 'cards' } | { kind: 'level'; level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1' }
      limit: number
    }): Promise<LookalikeQuizItem[]>
    // Pool for the homophone drill (same-reading discrimination).
    homophonePool(req: {
      source: 'cards' | 'frequency' | 'both'
      limit: number
    }): Promise<HomophoneQuizItem[]>
    // "You may be confusing X with Y" over the user's lapsing cards.
    confusables(): Promise<JpConfusablePair[]>
    // Ghost reviews: echoes of lapsed cards served inside review sessions.
    // ghostAnswer never touches SM-2 state or the review log.
    ghostQueue(limit: number): Promise<JpGhostCard[]>
    ghostAnswer(cardId: number, correct: boolean): Promise<JpGhostOutcome>
    // The i+1 sentence feed (built ~2-3s cold, cached by knowledge state).
    feed(req: JpFeedRequest): Promise<JpFeed>
    // Knowledge-matched Tatoeba listening: all-known or exactly one unknown,
    // sampled fresh for each guided listening round.
    listeningPool(req: JpListeningRequest): Promise<JpListeningItem[]>
    // Sentence games (/japanese/sentences): pools generated from the sentence
    // bank + kuromoji, sampled fresh per round.
    particlePool(req: SentenceGamePoolRequest): Promise<ParticleQuizItem[]>
    scramblePool(req: SentenceGamePoolRequest): Promise<ScrambleQuizItem[]>
    contextReadingPool(req: SentenceGamePoolRequest): Promise<ContextReadingItem[]>
    // Arcade reading race pool (cards / frequency top-up).
    readingRacePool(req: ReadingRaceRequest): Promise<ReadingRaceWord[]>
    // The JLPT checkpoint built from the offline packs; null = packs missing
    // and the page falls back to its seeded-course sampler.
    jlptTestPool(req: { level: JlptLevel }): Promise<JlptTest | null>
  }
  // Offline Yomitan dictionaries (see src/main/dict/). Every lookup stays local;
  // a missing dictionary or unmatched query returns an empty list.
  dict: {
    list(): Promise<DictInfo[]>
    lookup(query: string): Promise<DictEntry[]>
    kanji(text: string): Promise<KanjiInfo[]>
    // Tag descriptions from the installed dictionaries' tag banks.
    tagInfo(): Promise<DictTagInfo[]>
    // Download + import a freely-hosted preset (JMdict / KANJIDIC / frequency /
    // JMnedict names).
    importPreset(
      key: 'jmdict-en' | 'kanjidic-en' | 'jpdb-freq' | 'bccwj-freq' | 'jmnedict'
    ): Promise<DictImportSummary>
    // Native picker + import of any Yomitan .zip; null when cancelled.
    importZip(): Promise<DictImportSummary | null>
    // Live status of the running download/import (polled while it runs). Shared
    // by the dictionary, sentence-bank and stroke-set imports.
    importStatus(): Promise<DictImportStatus>
    // Installs whichever of the six core Japanese packs are missing, in order,
    // through the importers above. Resolves when the run ends; poll
    // starterStatus meanwhile.
    installStarter(): Promise<StarterInstallStatus>
    starterStatus(): Promise<StarterInstallStatus>
    remove(id: number): Promise<void>
    // Offline example sentences (Tatoeba pairs). [] when no bank is installed.
    sentences(term: string, limit?: number): Promise<SentenceExample[]>
    importSentences(): Promise<SentenceImportSummary>
    sentenceBank(): Promise<SentenceBankInfo | null>
    removeSentences(): Promise<void>
    // KanjiVG stroke order; null when the pack isn't installed or the character
    // isn't covered — every consumer degrades to "no diagram".
    strokes(char: string): Promise<KanjiStrokes | null>
    importStrokes(): Promise<StrokeImportSummary>
    strokeSet(): Promise<StrokeSetInfo | null>
    removeStrokes(): Promise<void>
    // Kanjium pitch accents — imports into the shared pitch table under a dict
    // registry row (shows in list(), removed via remove()).
    importKanjium(): Promise<KanjiumImportSummary>
    // KRADFILE kanji components. Components also ride KanjiInfo.components;
    // these power the by-parts search page and the build-a-kanji drill.
    importKrad(): Promise<KradImportSummary>
    kradSet(): Promise<KradSetInfo | null>
    removeKrad(): Promise<void>
    kradComponents(): Promise<KradComponent[]>
    kradSearch(parts: string[]): Promise<{ character: string; strokeCount: number | null }[]>
    // Grammar library (N5-N1 points). grammarList returns ALL summaries in one
    // call — the renderer filters client-side; grammarRandom feeds the cloze
    // drill (only points with a clozeable example).
    importGrammar(): Promise<GrammarImportSummary>
    grammarBank(): Promise<GrammarBankInfo | null>
    removeGrammar(): Promise<void>
    grammarList(): Promise<GrammarPointSummary[]>
    grammarGet(id: number): Promise<GrammarPoint | null>
    grammarRandom(count: number, levels?: string[] | null): Promise<GrammarPoint[]>
    // Random person names from an installed JMnedict, readings aggregated per
    // expression. [] when the names dictionary isn't installed.
    nameSample(req: { kind: NameKind; limit: number }): Promise<NameQuizItem[]>
    // The app's shiritori reply — a common noun starting with `kana`, not in
    // `exclude`, never ending ん. null = the app is out of words (user wins).
    shiritoriNext(req: {
      kana: string
      exclude: string[]
    }): Promise<{ expression: string; reading: string; gloss: string | null } | null>
    // Visually-similar kanji for the dictionary's kanji breakdown chips.
    similarKanji(char: string): Promise<SimilarKanji[]>
    // IME-ordered kanji candidates for the on-screen keyboard's composed kana:
    // exact-reading matches first (frequency-ranked), then prefix predictions.
    // [] with no dictionary installed — the keyboard degrades to kana commit.
    readingCandidates(kana: string): Promise<ImeCandidate[]>
    // Transitivity-pair drill questions (Tatoeba sentence or authored fallback
    // — never gated on a pack).
    transitivityPool(req: { limit: number }): Promise<TransitivityQuestion[]>
    // Common katakana loanwords for the loanword drill.
    loanwordSample(req: { limit: number }): Promise<LoanwordQuizItem[]>
    // Pitch minimal pairs (kotu.io backup). minimalPairs returns the WHOLE
    // pack (~4k small rows) — the drill filters/samples client-side.
    importPairs(): Promise<PairImportSummary>
    pairSet(): Promise<PairSetInfo | null>
    removePairs(): Promise<void>
    minimalPairs(): Promise<MinimalPair[]>
    // Tatoeba sentence audio: thousands of small throttled downloads
    // (~15-30 min first run; interrupting is safe — a re-run resumes from the
    // files already on disk). Requires the sentence bank. audioSample feeds
    // the dictation drill.
    importSentenceAudio(): Promise<SentenceAudioImportSummary>
    sentenceAudioBank(): Promise<SentenceAudioBankInfo | null>
    removeSentenceAudio(): Promise<void>
    audioSample(req: { limit: number; maxChars?: number }): Promise<AudioSentence[]>
  }
  // English→English dictionary (/english): dictionaryapi.dev lookups (main
  // process — renderer CSP blocks remote fetch) + a flat saved-word list.
  english: {
    // Offline WordNet first when installed, else dictionaryapi.dev. [] for an
    // unknown word; throws on a real network/API failure.
    lookup(query: string): Promise<EnDictEntry[]>
    // The installed offline dictionary (WordNet + CMUdict), null when lookups
    // still go online. Import is long-running — poll dict.importStatus (the
    // shared dictionary-import status) while it runs.
    dictInfo(): Promise<EnglishDictInfo | null>
    importDict(): Promise<EnglishDictInfo>
    removeDict(): Promise<void>
    // Idempotent: re-saving an identical (word, meaning) returns the existing id.
    saveWord(input: EnWordInput): Promise<number>
    // Batch save in one transaction (vocab-quiz misses). Returns rows added.
    saveWords(inputs: EnWordInput[]): Promise<number>
    listWords(search?: string): Promise<EnWord[]>
    removeWord(id: number): Promise<void>
    // ---- SRS (/english/review) — every saved word is a card ----
    reviewQueue(newLimit: number): Promise<EnReviewQueue>
    submitReview(wordId: number, grade: SrsGrade): Promise<EnReviewOutcome>
    srsStats(): Promise<EnSrsStats>
    // ---- test pools (main joins dictionaries.db packs + saved words) ----
    vocabPool(req: EnVocabPoolRequest): Promise<EnVocabQuestion[]>
    spellingPool(req: EnSpellingPoolRequest): Promise<EnSpellingItem[]>
    // ---- frequency pack (OpenSubtitles ranks; enables the band sources) ----
    freqInfo(): Promise<EnFreqInfo | null>
    importFreq(): Promise<EnFreqInfo>
    removeFreq(): Promise<void>
    // ---- writing practice (/english/writing) ----
    // One-shot LLM grading (the shared AI provider settings); resolves with the saved
    // entry. Slow (~10-20s) — plain await, the button disables meanwhile.
    writingFeedback(req: { promptKey: string; text: string }): Promise<EnWritingEntry>
    listWritings(): Promise<EnWritingEntry[]>
    removeWriting(id: number): Promise<void>
    // Graded corrections tallied by mechanics category — the personal error log
    // the writing feature has always produced and never read back.
    errorTally(): Promise<EnErrorTally>
    // Deck hygiene (/english/deck): the saved list with frequency ranks, the
    // leech list, and bulk removal for rank triage.
    deck(): Promise<EnDeckWord[]>
    listLeeches(): Promise<EnWord[]>
    removeWords(ids: number[]): Promise<number>
  }
  // Programming learn section (/programming). Content is code
  // (src/shared/programming/); only lesson completion crosses IPC, keyed by
  // the frozen '<courseKey>/<lessonKey>' strings.
  programming: {
    progress(): Promise<ProgLessonProgress[]>
    complete(lessonKey: string): Promise<void>
    uncomplete(lessonKey: string): Promise<void>
    // Lesson self-check scores, CLI weak commands, sandbox/golf solves — the
    // "track it properly" layer over content that is still code.
    recordAttempt(input: { lessonKey: string; score: number; total: number }): Promise<void>
    attempts(): Promise<ProgAttempt[]>
    recordCliRound(input: ProgCliRoundInput): Promise<void>
    cliMisses(): Promise<ProgCliMiss[]>
    solves(): Promise<ProgSolve[]>
    recordSolve(input: ProgSolveInput): Promise<void>
    // SQL sandbox: runs in a killable utility process (see main/sqlSandbox.ts).
    sqlRun(input: SqlRunInput): Promise<SqlRunResult>
    sqlExpected(exerciseKey: string): Promise<SqlTable>
  }
  manga: {
    // Local manga reader: chapters are page-image folders under the manga
    // library root (settings key manga.dir), attached to a manga media_item.
    attachFolder(mediaId: number): Promise<MangaAttachResult>
    rescan(mediaId: number): Promise<MangaAttachResult>
    detach(mediaId: number): Promise<void>
    chapters(mediaId: number): Promise<MangaLibrary>
    pages(chapterId: number): Promise<MangaPages | null>
    markProgress(chapterId: number, page: number): Promise<void>
    markChapterRead(chapterId: number, read: boolean): Promise<void>
    // Mokuro OCR sidecars (hasOcr:false / null when no sidecar exists yet —
    // run mokuro by hand or via ocrRun below).
    ocrStatus(chapterId: number): Promise<ChapterOcrStatus>
    ocrPage(chapterId: number, pageIndex: number): Promise<MokuroPageOcr | null>
    // In-app mokuro runs (mokuroRun.ts): one spawn of the user-installed
    // binary over every eligible volume missing a sidecar. Fire-and-poll,
    // musicDownload-style; ocrRun throws synchronously on user-fixable
    // problems (already running / nothing to do / no local folder).
    ocrRun(mediaId: number): Promise<{ id: string }>
    ocrRunStatus(): Promise<MangaOcrRunStatus | null>
    ocrRunCancel(id: string): Promise<void>
    ocrDetect(): Promise<MokuroDetectResult>
    ocrOverview(mediaId: number): Promise<ChapterOcrOverview[]>
    // A .cbz/.epub the OS handed us, with no chapter row and no library folder.
    // Same MangaPages shape; chapterId/mediaId come back as 0 so the readers
    // can tell an ad-hoc session from a real one and skip persisting.
    adhocPages(token: string): Promise<MangaPages | null>
  }
  video: {
    // Linked local videos. Episodes are attached PER TITLE, mirroring manga:
    // a folder under the type's video root (video.dir for anime, video.movieDir
    // and video.tvDir falling back to it, each bootstrapped from the first
    // attach) becomes video_file rows on an anime/movie/tv item.
    attachFolder(mediaId: number): Promise<VideoAttachResult>
    // One video file as the whole title (a movie, a one-episode OVA).
    attachFile(mediaId: number): Promise<VideoAttachResult>
    rescan(mediaId: number): Promise<VideoAttachResult>
    detach(mediaId: number): Promise<void>
    files(mediaId: number): Promise<VideoLibrary>
    // Every title of one type with linked video (the Linked page).
    linked(mediaType: MediaType): Promise<LinkedVideoTitle[]>

    // Opens the file in the OS default video application (normally VLC), for
    // any source kind. The in-app player's fallback for undecodable files.
    openExternal(ref: VideoSourceRef): Promise<void>
    // Whether ffmpeg/ffprobe are available for metadata, subtitle extraction
    // and sentence audio. Playback never depends on these tools.
    tools(): Promise<VideoToolsResult>
    // Manual watched tracking. A file id is only unique within its table.
    markWatched(ref: VideoFileRef, watched: boolean): Promise<void>
    // Everything the in-app player needs for one file: its navimg URL, the
    // decode verdict, subtitle tracks (embedded ones listed with url null)
    // and neighbours. Rejects with a sentence when the file is unreachable.
    source(ref: VideoSourceRef): Promise<VideoSource>
    // Extracts one embedded subtitle track on demand; sidecars come back as is.
    subtitleTrack(ref: VideoSourceRef, trackId: string): Promise<VideoSubtitleTrack | null>
    // navimg URLs of the fonts the file attaches (fansub MKVs), extracted once
    // for the styled ASS layer; [] without ffmpeg or attachments.
    subtitleFonts(ref: VideoSourceRef): Promise<string[]>
    // Resume position for library episodes and wrestling files; null clears
    // it. Never logs progress. Ignored for clips and Football media.
    markProgress(ref: VideoSourceRef, seconds: number | null): Promise<void>
    // Sentence audio for a mined card (jpaudio/mining/…); null without ffmpeg.
    clipAudio(input: {
      ref: VideoSourceRef
      startSec: number
      endSec: number
    }): Promise<{ audioPath: string } | null>
  }
  episodeFavorites: {
    // Hearted episode numbers of one title, ascending. Keyed by number, not by
    // a linked file, so they need no folder and survive rescan and Unlink.
    list(mediaId: number): Promise<number[]>
    set(mediaId: number, number: number, favorite: boolean): Promise<void>
  }
  music: {
    // Standalone local-music library (<root>/<Artist>/<Album>/<tracks>).
    // Scanning: pickRoot opens a folder dialog (null when cancelled), scan
    // rescans the stored root; both are long-running — poll scanStatus while
    // the promise is pending.
    pickRoot(): Promise<MusicScanSummary | null>
    scan(): Promise<MusicScanSummary>
    scanStatus(): Promise<MusicScanStatus>
    // browse
    artists(search?: string): Promise<MusicArtist[]>
    albums(search?: string, scope?: MusicBrowseScope | null): Promise<MusicAlbumSummary[]>
    genres(): Promise<MusicGenre[]>
    decades(): Promise<MusicDecade[]>
    // lyrics: a sidecar .lrc wins; fetchLyrics looks up embedded tags, then LRCLIB, and stores the result
    lyrics(trackId: number): Promise<MusicLyrics>
    fetchLyrics(trackId: number): Promise<MusicLyrics>
    // bulk lookup for every track with nothing stored; also runs after each download run
    lyricsFetchMissing(): Promise<MusicLyricsStatus>
    lyricsCancel(): Promise<void>
    lyricsStatus(): Promise<MusicLyricsStatus>
    artist(id: number): Promise<MusicArtistDetail | null>
    album(id: number): Promise<MusicAlbumDetail | null>
    tracks(filter: { search?: string; likedOnly?: boolean }): Promise<MusicTrack[]>
    trackPage(request: MusicTrackPageRequest): Promise<MusicTrackPage>
    playbackQueue(shuffle: boolean, scope?: MusicBrowseScope | null): Promise<MusicPlaybackQueue>
    artistTracks(artistId: number): Promise<MusicTrack[]>
    search(query: string): Promise<MusicSearchResults>
    // tracks whose stored lyrics contain the phrase (3+ characters after normalizing)
    searchLyrics(query: string): Promise<MusicLyricMatch[]>
    stats(): Promise<MusicLibraryStats>
    // Destructive: also deletes the underlying files from disk (artist delete
    // removes the whole artist folder). Gated behind a confirm in the renderer.
    deleteTracks(trackIds: number[]): Promise<MusicDeleteResult>
    deleteAlbum(albumId: number): Promise<MusicDeleteResult>
    deleteArtist(artistId: number): Promise<MusicDeleteResult>
    // playlists
    playlists(): Promise<MusicPlaylistSummary[]>
    playlist(id: number): Promise<MusicPlaylistDetail | null>
    createPlaylist(input: { title: string; description?: string | null }): Promise<number>
    updatePlaylist(
      id: number,
      patch: { title?: string; description?: string | null }
    ): Promise<void>
    removePlaylist(id: number): Promise<void>
    addPlaylistTracks(playlistId: number, trackIds: number[]): Promise<MusicPlaylistAddResult>
    removePlaylistTrack(itemId: number): Promise<void>
    removePlaylistTrackByTrack(playlistId: number, trackId: number): Promise<void>
    reorderPlaylist(playlistId: number, orderedItemIds: number[]): Promise<void>
    queueAdd(input: MusicQueueInput): Promise<SpotifyDownloadQueueAddResult>
    spotifySearchAudio(query: string): Promise<import('./types').SpotifyAudioCandidate[]>
    spotifyPreviewAudio(url: string): Promise<string>
    spotifyPickLocalAudio(): Promise<MusicTrack | null>
    spotifySkipItem(itemId: number, skipped: boolean): Promise<void>
    spotifyRefreshPlaylist(playlistId: number): Promise<SpotifyImportResult>
    spotifyLoadRelease(snapshotId: number, releaseId: number): Promise<SpotifyEntityInspection>
    spotifyImportPlaylist(url: string): Promise<SpotifyImportResult>
    spotifyDownloadPlaylist(input: SpotifyDownloadInput): Promise<{ id: string }>
    spotifyEntityState(input: SpotifyEntityRef): Promise<SpotifyEntityState>
    spotifyFindEntityCandidates(input: SpotifyEntityRef & { query?: string }): Promise<SpotifyEntityCandidate[]>
    spotifyStartEntityInspection(input: SpotifyEntityInspectInput): Promise<SpotifyEntityInspection>
    spotifyInspectionStatus(): Promise<SpotifyEntityInspectionStatus>
    spotifyCancelInspection(jobId?: string): Promise<void>
    spotifyDownloadQueue(): Promise<SpotifyDownloadQueueSnapshot>
    spotifyQueueAddEntity(input: SpotifyEntityDownloadInput): Promise<SpotifyDownloadQueueAddResult>
    spotifyQueueAddPlaylist(input: SpotifyDownloadInput): Promise<SpotifyDownloadQueueAddResult>
    spotifyQueueReorder(orderedCardIds: number[]): Promise<void>
    spotifyQueueRemoveCard(cardId: number): Promise<void>
    spotifyQueueRemoveSelection(selectionId: number): Promise<void>
    spotifyQueueStart(input?: SpotifyDownloadQueueStartInput): Promise<{ id: string | null }>
    spotifyQueueClearCompleted(): Promise<number>
    spotifySetTrackDownloadOptions(input: SpotifyTrackDownloadOptionsInput): Promise<void>
    spotifyMatchPlaylistItem(input: SpotifyPlaylistLocalMatchInput): Promise<void>
    spotifyConfirmDownloadCandidate(input: SpotifyDownloadCandidateInput): Promise<void>
    spotifyRejectDownloadCandidate(input: SpotifyDownloadCandidateInput): Promise<void>
    spotifyForgetEntitySource(input: SpotifyEntityRef): Promise<void>
    spotifyRemoveItem(itemId: number): Promise<void>
    spotifyDetect(): Promise<MusicToolsCheck>
    spotifyPickCookieFile(): Promise<string | null>
    spotifyTestYouTubeAccess(force?: boolean): Promise<SpotifyYouTubeAccessTestResult>
    spotifyInstallDeno(): Promise<MusicToolsCheck>
    playlistsForTracks(trackIds: number[]): Promise<MusicPlaylistMembership[]>
    // liked + play history
    setLiked(trackId: number, liked: boolean): Promise<void>
    logPlay(trackId: number): Promise<void>
    recent(limit?: number): Promise<MusicTrack[]>
    // The /music/stats payload: tiles/charts/top lists for the last N local
    // days, or all time (null). One invoke per period selection.
    statsDetail(days: number | null): Promise<MusicStatsDetail>
    // yt-dlp downloads (one at a time; poll downloadStatus for progress)
    downloadCancel(id: string): Promise<void>
    downloadStatus(): Promise<MusicDownloadEvent | null>
    downloadDetect(): Promise<YtDlpDetectResult>
    // online art fallback (MusicBrainz/CAA, remembered Spotify, Deezer/iTunes)
    artFetchAlbum(albumId: number): Promise<MusicArtResult>
    artFetchArtist(artistId: number): Promise<MusicArtResult>
    artClearAlbum(albumId: number): Promise<void>
    artClearArtist(artistId: number): Promise<void>
    artFetchMissing(): Promise<MusicArtStatus>
    artCancel(): Promise<void>
    artStatus(): Promise<MusicArtStatus>
  }
  wrestling: {
    // Standalone section (/wrestling): a Wikipedia-imported wiki over events,
    // matches, wrestlers and stables. Deliberately NOT a media_item type —
    // ~2,500 events are reference data, not a personal library, so they live in
    // their own wrestling_* tables (the music_* posture). Promotion
    // vocabulary is code: src/shared/wrestling.ts.
    overview(): Promise<WrestlingOverview>
    events(filter: WrestlingEventFilter): Promise<WrestlingEvent[]>
    event(id: number): Promise<WrestlingEventDetail | null>
    // Prev/next in the promotion's calendar AND in the event's own series.
    chronology(id: number): Promise<WrestlingChronology>
    // Imported matches live on event pages; loose matches live in Collection.
    matchLocation(matchId: number): Promise<WrestlingMatchLocation | null>
    // Events per year, for the promotion page's year rail.
    yearCounts(promotion: WrestlingPromotionId): Promise<{ year: number; count: number }[]>
    // Every year the library covers, across all promotions — the year page.
    allYears(): Promise<{ year: number; count: number }[]>
    // Bio + honours + career record in one read — the wrestler page.
    wrestler(id: number): Promise<WrestlingWrestlerDetail | null>
    // Always paginated — a career can run to thousands of matches.
    wrestlerMatches(
      id: number,
      opts?: { limit?: number; offset?: number }
    ): Promise<WrestlingMatchWithEvent[]>
    searchWrestlers(query: string): Promise<WrestlingWrestler[]>
    topRatedMatches(limit?: number): Promise<WrestlingMatchWithEvent[]>
    favorites(limit?: number): Promise<WrestlingFavorites>
    // Batched per prose block, never per row: match participants are already
    // structured, so only free text needs resolving.
    resolveLinks(titles: string[]): Promise<WrestlingLinkTarget[]>

    // The personal layer. stars is 0-5 in half steps; null clears the rating.
    rateMatch(matchId: number, stars: number | null): Promise<void>
    setFavorite(kind: WrestlingFavoriteKind, id: number, favorite: boolean): Promise<void>

    // Wiki install/refresh. Fire-and-poll (the bulkImport singleton): start
    // returns as soon as the crawl is spawned, then poll importStatus.
    // The local collection: per-event folder attach, anime-style. Files play
    // through the shared video pipeline via a { kind: 'wrestling' } ref.
    files(eventId: number): Promise<{ localDir: string | null; files: WrestlingVideo[] }>
    attachFolder(eventId: number): Promise<VideoAttachResult>
    rescan(eventId: number): Promise<VideoAttachResult>
    detach(eventId: number): Promise<void>

    // Loose matches: a rip you own with no PPV behind it. Stored as a match
    // with no event, so ratings/hearts/lists/wrestler pages all apply.
    looseMatches(): Promise<WrestlingMatchWithEvent[]>
    addLooseMatch(input?: Partial<WrestlingLooseMatchInput>): Promise<{
      ok: boolean
      error?: string
      matchId?: number
    }>
    updateLooseMatch(matchId: number, input: WrestlingLooseMatchInput): Promise<void>
    removeLooseMatch(matchId: number): Promise<void>
    recentlyAdded(): Promise<{ events: WrestlingEvent[]; loose: WrestlingMatchWithEvent[] }>

    // Clip shelf: personal footage under wrestling.dir, linked to wiki entities.
    clips(filter?: WrestlingClipFilter): Promise<WrestlingClip[]>
    clipsFor(kind: WrestlingClipEntityKind, id: number | string): Promise<WrestlingClip[]>
    recentClips(limit?: number): Promise<WrestlingClip[]>
    saveClip(input: WrestlingClipInput): Promise<WrestlingClip>
    removeClip(id: number): Promise<void>
    setClipFavorite(id: number, favorite: boolean): Promise<void>
    clipTags(): Promise<{ tag: string; count: number }[]>
    clipTargets(query: string): Promise<WrestlingClipTarget[]>
    pickClipFile(): Promise<{ localPath: string; title: string } | null>
    openClip(id: number): Promise<void>

    startImport(opts?: {
      promotions?: WrestlingPromotionId[]
      refresh?: boolean
    }): Promise<WrestlingImportStatus>
    importStatus(): Promise<WrestlingImportStatus>
    cancelImport(): Promise<void>
  }

  football: {
    overview(): Promise<FootballOverview>
    competitions(): Promise<FootballCompetition[]>
    /** Stored logo path per competition, for chips and marks everywhere. */
    competitionLogos(): Promise<Partial<Record<FootballCompetitionKey, string>>>
    competition(key: FootballCompetitionKey): Promise<FootballCompetitionDetail | null>
    seasons(key?: FootballCompetitionKey | null): Promise<FootballSeason[]>
    season(id: number): Promise<FootballSeasonDetail | null>
    teams(filter?: FootballEntityFilter): Promise<FootballTeamSummary[]>
    team(id: number): Promise<FootballTeamDetail | null>
    people(filter?: FootballEntityFilter): Promise<FootballPersonSummary[]>
    person(id: number): Promise<FootballPersonDetail | null>
    matches(filter?: FootballMatchFilter): Promise<FootballMatchSummary[]>
    match(id: number): Promise<FootballMatchDetail | null>
    /** One club's matches in one season across every competition, oldest first. */
    clubSeason(teamId: number, seasonKey: string): Promise<FootballClubSeason | null>
    current(
      competitionKey?: FootballCompetitionKey | null,
      dateFrom?: string | null,
      dateTo?: string | null
    ): Promise<FootballCurrentSnapshot>
    search(query: string): Promise<FootballSearchResults>

    setFavorite(kind: FootballEntityKind, entityId: number, favorite: boolean): Promise<void>
    saveJournal(matchId: number, input: FootballJournalInput): Promise<void>
    /** Writes only the fields present; a rating also marks the match watched. */
    updateJournal(matchId: number, patch: FootballJournalInput): Promise<void>

    media(filter?: {
      kind?: FootballMedia['kind'] | null
      search?: string | null
      limit?: number
      offset?: number
    }): Promise<FootballMedia[]>
    mediaFor(kind: FootballEntityKind, entityId: number): Promise<FootballMedia[]>
    saveMedia(input: FootballMediaInput): Promise<FootballMedia>
    removeMedia(id: number): Promise<void>
    pickMediaFile(): Promise<string | null>
    openMedia(localPath: string): Promise<void>

    externalLinks(
      kind: FootballEntityKind,
      entityId: number
    ): Promise<FootballExternalLink[]>
    saveExternalLink(input: {
      id?: number
      entityKind: FootballEntityKind
      entityId: number
      provider: FootballExternalProvider
      label?: string | null
      url: string
    }): Promise<FootballExternalLink>
    removeExternalLink(id: number): Promise<void>
    openExternalLink(provider: FootballExternalProvider, url: string): Promise<void>

    syncOverview(): Promise<FootballSyncOverview>
    startSync(request: FootballSyncRequest): Promise<FootballSyncStatus>
    syncStatus(): Promise<FootballSyncStatus>
    pauseSync(): Promise<void>
    resumeSync(): Promise<void>
    cancelSync(): Promise<void>
    resolveConflict(id: number, resolution: FootballConflictResolution): Promise<void>
    repairIdentities(): Promise<FootballIdentityRepair>
  }

  player: {
    // The main window's player is the only audio owner; these channels exist so
    // remote surfaces (Windows SMTC/thumbbar, the pop-out widget) can mirror
    // and drive it. This group carries the app's ONLY main→renderer push
    // channels ('player:cmd', 'player:state' — guarded by tests/pushBridge.test.ts);
    // remote transport buttons need real latency, which polling can't give.

    // Called by the main window's provider whenever track/isPlaying/hasNext/
    // hasPrev change. The snapshot is already display-masked (playerMeta.ts).
    publishState(snapshot: PlayerSnapshot | null): Promise<void>
    // Last published snapshot — the widget's mount-time read; live updates
    // arrive via onState.
    getState(): Promise<PlayerSnapshot | null>
    // Remote surface → main window transport verb (forwarded over 'player:cmd').
    command(cmd: PlayerCommand): Promise<void>
    // Brings the main window forward (restoring it if minimized) — the widget's
    // song title/cover is a shortcut back into the app.
    showMain(): Promise<void>
    // The always-on-top mini player window (gaming overlay). Open focuses the
    // existing one; position persists in settings 'widget.pos'.
    openWidget(): Promise<void>
    closeWidget(): Promise<void>
    // Push subscriptions; both return an unsubscribe. onCommand fires in the
    // MAIN window (thumbbar/widget transport), onState in the WIDGET window.
    onCommand(cb: (cmd: PlayerCommand) => void): () => void
    onState(cb: (snapshot: PlayerSnapshot | null) => void): () => void
  }

  app: {
    // Opens an http(s) URL in the system browser (wrestling, music, guide links). Never
    // navigates the app window; non-http(s) URLs are rejected in main.
    openExternal(url: string): Promise<void>
    // Applies the UI scale (Electron zoom factor) to every window immediately
    // and returns the clamped value. Persist it separately as 'ui.scale' —
    // that's what gets re-applied on the next launch.
    setUiScale(scale: number): Promise<number>
    // Ctrl+wheel zoom: steps ui.scale by 0.1 (clamped), applies live AND
    // persists in main — one call per wheel notch, returns the new factor.
    bumpUiScale(direction: 1 | -1): Promise<number>
    // Shows/hides the native menu bar on every window. Persist 'ui.menuBar'
    // ('1' = shown) separately; hidden menus keep their accelerators.
    setMenuBarVisible(visible: boolean): Promise<void>
    // "Open with NaviHUB": files the OS handed us (startup argv, a
    // second-instance launch, macOS open-file). RETURNS AND CLEARS — this app
    // has no push channel, so the renderer polls, and a peek-without-clear
    // would reopen the same file every tick.
    pendingOpen(): Promise<OpenTarget[]>
    // A route parked by the native Tools menu (Tasks / Logs). RETURNS AND
    // CLEARS, like pendingOpen — main has no way to push a navigation.
    pendingRoute(): Promise<string | null>
    // What startup maintenance did before the window opened (compact,
    // restore). RETURNS AND CLEARS, like pendingOpen.
    startupNotices(): Promise<MaintenanceResult[]>
    // Settings → Backup & about: versions and folders of this build.
    about(): Promise<AppAbout>
  }
  activity: {
    // The current long-running main-process task (imports, theme fetches);
    // poll while one runs to drive progress UI. active:false when idle.
    status(): Promise<ActivityStatus>
  }
  tasks: {
    // Every long-running main-process job (imports, downloads, scans, OCR,
    // conversions, the updater) as one normalized list — the Topbar pill and
    // the Tasks page. Poll with refetchInterval while anything is live; there
    // is no push channel. Each feature's own *Status channel is unaffected and
    // still carries the rich per-kind detail its own panel needs.
    list(): Promise<TaskSnapshot[]>
    get(id: string): Promise<TaskSnapshot | null>
    // All no-ops when the task is finished or lacks the control; check the
    // snapshot's canCancel / canPause before offering the button.
    cancel(id: string): Promise<void>
    pause(id: string): Promise<void>
    resume(id: string): Promise<void>
    clearFinished(): Promise<void>
  }
  logs: {
    // Structured main-process log (src/main/logBus.ts): task lifecycle, HTTP
    // retries and rate-limit waits, DB migrations, child-process output.
    // Cursor-paged like torrents.searchStatus — pass the previous page's
    // nextSeq back as afterSeq. Omit afterSeq to seed with the newest entries.
    tail(req: LogTailRequest): Promise<LogPage>
    // Opens the rolling log file's folder in the OS file manager.
    reveal(): Promise<void>
  }
  storage: {
    // Settings → Folders: the app's own image roots and moving them.
    paths(): Promise<StoragePaths>
    status(): Promise<StorageMoveStatus>
    // Native folder picker; null when cancelled.
    chooseFolder(root: StorageRootKey): Promise<string | null>
    // Starts the move (poll status); throws with a readable reason when refused.
    move(root: StorageRootKey, to: string): Promise<void>
    open(root: StorageRootKey): Promise<void>
    // Settings → Folders & storage: sizes on request, cache clearing, the
    // integrity check, and VACUUM scheduled for the next launch.
    usage(): Promise<StorageUsage>
    clearCache(key: 'thumbnails' | 'subtitles'): Promise<MaintenanceResult>
    checkDatabase(): Promise<MaintenanceResult>
    compactPending(): Promise<boolean>
    setCompactOnLaunch(on: boolean): Promise<boolean>
    openDataFolder(): Promise<void>
  }
  libraryExport: {
    preview(options: LibraryExportOptions): Promise<LibraryExportPreview>
    start(options: LibraryExportOptions): Promise<LibraryExportStartResult>
    status(): Promise<LibraryExportStatus>
    cancel(): Promise<void>
    reveal(): Promise<void>
  }
  // Full, restorable backups (src/main/libraryBackup.ts). Unlike exports they
  // keep everything; a restore replaces the library after keeping it as a
  // safety copy, then restarts the app.
  backup: {
    estimate(): Promise<LibraryBackupEstimate>
    // Native folder picker, then the backup runs as a task (poll status).
    start(options: LibraryBackupOptions): Promise<{ started: boolean }>
    status(): Promise<LibraryBackupStatus>
    cancel(): Promise<void>
    reveal(): Promise<void>
    // Native file picker; checks the backup and stages its database. null on cancel.
    chooseRestore(): Promise<RestorePreview | null>
    // Copies images, keeps this machine's settings, then restarts the app.
    startRestore(): Promise<void>
    discardRestore(): Promise<void>
    safetyCopies(): Promise<SafetyCopy[]>
    restoreSafetyCopy(id: string): Promise<void>
    deleteSafetyCopy(id: string): Promise<void>
  }
  updates: {
    // In-app updates from GitHub Releases (src/main/updater.ts). Online work is
    // button-only — nothing checks automatically. The mutations all resolve the
    // fresh status (like the sync trio) and the renderer polls status() with
    // refetchInterval while a check/download runs, like music downloads.
    status(): Promise<UpdateStatus>
    check(): Promise<UpdateStatus>
    download(): Promise<UpdateStatus>
    cancel(): Promise<UpdateStatus>
    // Quits and relaunches into the downloaded update — resolves only on failure.
    install(): Promise<void>
  }
  settings: {
    all(): Promise<SettingsMap>
    secretStorage(): Promise<SecretStorageState>
    set(key: string, value: string): Promise<void>
    // One free request with the SAVED credential (see @shared/keyTests).
    testKey(key: TestableKey): Promise<KeyTestResult>
  }
  // Library Refresh: re-run each title's importer writing only the chosen
  // aspects. See @shared/refresh.ts — a partial refresh never touches child
  // rows, so it cannot prune cast or relations.
  refresh: {
    preview(req: RefreshRequest): Promise<RefreshPreview>
    start(req: RefreshRequest): Promise<RefreshRunStatus>
    status(): Promise<RefreshRunStatus>
    cancel(): Promise<void>
    // Starts a new run over the last run's failed titles, same aspects.
    retryFailed(): Promise<RefreshRunStatus>
    // One title, from its detail page. Plain await — no run, no poll.
    one(mediaId: number, aspects: RefreshAspect[]): Promise<void>
  }
  files: {
    // Opens a native picker, copies the chosen image into userData/media,
    // returns the stored relative path (or null if cancelled).
    pickImage(): Promise<string | null>
    // Resolves a stored relative path to a file:// URL the renderer can show.
    resolveUrl(relPath: string | null): Promise<string | null>
    // Writes raw image bytes (a pasted screenshot, a frame grabbed off the
    // video player) into userData/media and returns the stored relative path.
    // `subdir` keeps a caller's output in its own folder.
    saveBytes(bytes: Uint8Array, ext: string, subdir?: string): Promise<string>
    // Saves rendered bytes through a native SAVE dialog (tier-board PNG export).
    // The parent window is attached so focus returns to the app. Returns the
    // path written, or null if cancelled. The '.png' extension is appended.
    saveImageAs(bytes: Uint8Array, defaultName: string): Promise<string | null>
    // Settings folder fields: a parented folder picker (null on cancel) and a
    // check that a saved folder still exists.
    chooseFolder(title: string, defaultPath?: string): Promise<string | null>
    folderStatus(path: string): Promise<FolderStatus>
  }
}
