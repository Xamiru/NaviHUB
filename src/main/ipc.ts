import * as storageUsage from './storageUsage'
import * as startupMaintenance from './startupMaintenance'
import * as keyTest from './keyTest'
import { isTestableKey } from '@shared/keyTests'
import * as playthroughs from './repos/playthroughRepo'
import * as musicJournal from './repos/musicJournalRepo'
import * as musicSmart from './repos/musicSmartRepo'
import * as musicLinks from './repos/musicLinkRepo'
import * as vnExplore from './vndbExplore'
import * as vnCapture from './repos/vnCaptureRepo'
import * as journeys from './repos/wrestlingJourneyRepo'
import * as journeyFiles from './wrestling/journeyFiles'
import * as vnReading from './repos/vnReadingRepo'
import * as spotifyRecovery from './musicSpotifyRecovery'
import { app, ipcMain, shell, BrowserWindow, type IpcMainInvokeEvent } from 'electron'
import { clampUiScale, parseUiScale } from '@shared/uiScale'
import * as mediaRepo from './repos/mediaRepo'
import * as tvRepo from './repos/tvRepo'
import * as episodeFavoriteRepo from './repos/episodeFavoriteRepo'
import * as libraryRefresh from './libraryRefresh'
import * as peopleRepo from './repos/peopleRepo'
import * as companyRepo from './repos/companyRepo'
import * as imageOverrideRepo from './repos/imageOverrideRepo'
import * as characterRepo from './repos/characterRepo'
import * as linkRepo from './repos/linkRepo'
import * as tagRepo from './repos/tagRepo'
import * as settingsRepo from './repos/settingsRepo'
import * as secretStorage from './secretStorage'
import { isSecretSettingKey } from '@shared/secretSettings'
import * as searchRepo from './repos/searchRepo'
import * as quizRepo from './repos/quizRepo'
import * as quizAvailability from './quizAvailabilityCache'
import { callQuizPools } from './quizPools'
import { timeIpcHandlers } from './ipcTiming'
import * as themeRepo from './repos/themeRepo'
import * as tournamentRepo from './repos/tournamentRepo'
import * as listRepo from './repos/listRepo'
import * as quoteRepo from './repos/quoteRepo'
import * as kindleRepo from './repos/kindleRepo'
import * as kindle from './kindle/kindle'
import * as kindleSend from './kindle/kindleSend'
import * as tierListRepo from './repos/tierListRepo'
import * as checklistRepo from './repos/checklistRepo'
import * as japaneseRepo from './repos/japaneseRepo'
import * as japaneseSeedLoader from './db/japaneseSeedLoader'
import * as ttsPaths from './tts/ttsPaths'
import * as english from './english'
import * as wordnet from './dict/wordnet'
import * as enFreq from './dict/enFreq'
import * as englishDrills from './englishDrills'
import * as dictKanjium from './dict/kanjium'
import * as dictKrad from './dict/krad'
import * as dictGrammar from './dict/grammar'
import * as dictNames from './dict/names'
import * as dictPairs from './dict/minimalPairs'
import * as dictAudio from './dict/tatoebaAudio'
import * as jpDrills from './jpDrills'
import * as jpConfusables from './jpConfusables'
import * as jpFeed from './jpFeed'
import * as jpListening from './jpListening'
import * as jpGrammarDeck from './jpGrammarDeck'
import * as dictSimilarKanji from './dict/similarKanji'
import * as imeCandidates from './dict/imeCandidates'
import * as englishRepo from './repos/englishRepo'
import * as sqlSandbox from './sqlSandbox'
import * as englishDeck from './englishDeck'
import * as jpSentenceGames from './jpSentenceGames'
import * as jpJlpt from './jpJlpt'
import * as anilist from './anilist'
import * as tmdb from './tmdb'
import * as vndb from './vndb'
import * as rawg from './rawg'
import * as igdb from './igdb'
import * as steam from './steam'
import * as gamesCatalog from './gamesCatalog'
import * as launchboxCatalog from './launchboxCatalog'
import * as gameLinks from './gameLinks'
import * as gamesUpgrade from './gamesUpgrade'
import * as bulkImport from './bulkImport'
import * as openlibrary from './openlibrary'
import * as hardcover from './hardcover'
import * as bookEditions from './bookEditions'
import * as themes from './themes'
import * as themeVideos from './themeVideos'
import * as themeVideoRepo from './repos/themeVideoRepo'
import { deleteSavedVideoFiles } from './themeVideoFiles'
import * as pictures from './pictures'
import * as pictureLibrary from './pictureLibrary'
import * as storageMove from './storageMove'
import * as franchiseArt from './franchiseArt'
import * as jackett from './jackett'
import * as qbittorrent from './qbittorrent'
import * as hltb from './hltb'
import * as gameLaunch from './gameLaunch'
import * as emulation from './emulation'
import * as romScan from './romScan'
import * as gamebanana from './gamebanana'
import * as mods from './mods'
import * as gameSessionRepo from './repos/gameSessionRepo'
import * as achievements from './achievements'
import * as achievementHealth from './achievementHealth'
import * as achievementWatcher from './achievementWatcher'
import * as achievementRepo from './repos/achievementRepo'
import * as goldbergInstall from './goldbergInstall'
import * as files from './files'
import * as manga from './manga'
import * as video from './video'
import * as openFile from './openFile'
import { getActivity, withActivity } from './progress'
import * as logBus from './logBus'
import * as logFile from './logFile'
import * as libraryExport from './libraryExport'
import * as libraryBackup from './libraryBackup'
import * as tasks from './tasks'
import * as appMenu from './appMenu'
import * as updater from './updater'
import * as music from './music'
import * as musicRepo from './repos/musicRepo'
import { detectBinary as detectYtDlp } from './musicTools'
import { findEntityCandidates } from './musicCatalogue'
import * as musicToolSetup from './musicToolSetup'
import { cancelLyricsFetch, fetchLyrics, fetchMissingLyrics, getLyrics, getLyricsStatus } from './musicLyrics'
import * as musicSpotify from './musicSpotify'
import * as musicSpotifyRepo from './repos/musicSpotifyRepo'
import * as musicArt from './musicArt'
import * as mokuro from './mokuro'
import * as mokuroRun from './mokuroRun'
import * as wrestlingRepo from './repos/wrestlingRepo'
import * as wrestlingImport from './wrestling/importRun'
import * as playerBridge from './playerBridge'
import * as widget from './widget'
import * as looseMatch from './wrestling/looseMatch'
import * as wrestlingClips from './wrestling/clips'
import * as wrestlingClipRepo from './repos/wrestlingClipRepo'
import * as footballRepo from './repos/footballRepo'
import * as footballSync from './football/sync'
import * as footballMedia from './football/media'
import * as scan from './video/scan'
import type { HistoryQuizRequest, HistoryQuizScope, VideoFileRef, VideoSourceRef } from '@shared/types'
import { VIDEO_SCOPES, type VideoScope } from './video/scope'
import * as tokenizer from './tokenizer'
import * as dictImporter from './dict/importer'
import * as starterInstall from './dict/starterInstall'
import * as dictLookup from './dict/lookup'
import * as dictTagInfo from './dict/tagInfo'
import * as dictSentences from './dict/sentences'
import * as dictStrokes from './dict/strokes'
import * as prepDeck from './prepDeck'
import * as coreDeck from './coreDeck'
import * as kanjiDeck from './kanjiDeck'
import * as coverage from './coverage'
import * as coverageRepo from './repos/coverageRepo'
import * as analyzeText from './analyzeText'
// History archive IO stays eager: it imports no content, and index.ts needs its quit hook.
import * as historyJobs from './history/historyJobs'

// These feature modules carry large offline content catalogs. Their IPC
// channels are always registered, but the implementation is parsed only on
// first use. import() is module-cached, so later calls reuse the same instance.
const loadEnglishWriting = (): Promise<typeof import('./englishWriting')> =>
  import('./englishWriting')
const loadProgrammingRepo = (): Promise<typeof import('./repos/programmingRepo')> =>
  import('./repos/programmingRepo')
const loadHistory = (): Promise<typeof import('./history/historyService')> => import('./history/historyService')
// The voice runtime (worker thread + Open JTalk engine) loads on first use.
const loadTts = (): Promise<typeof import('./tts/ttsRuntime')> => import('./tts/ttsRuntime')
// Japanese course/review channels wait for the built-in course seed, which
// loads its ~0.8 MB of content only when that content changed (fresh library or
// a new release) — so a first launch never answers with an empty course list.
const seeded =
  (fn: (e: IpcMainInvokeEvent, ...args: any[]) => unknown) =>
  async (e: IpcMainInvokeEvent, ...args: any[]): Promise<unknown> => {
    await japaneseSeedLoader.japaneseSeedReady()
    return fn(e, ...args)
  }
// The map's borders (1.6 MB of CShapes outlines) load only when the map opens.
const loadHistoryMap = (): Promise<typeof import('./history/historyMap')> => import('./history/historyMap')

// Each channel name mirrors the NaviApi surface in src/shared/api.ts.
// Handlers are thin: validate nothing exotic, delegate to a repo, return data.
// Deleting a title. Its image rows cascade, but their copies in the
// desktop-slideshow folder do not (Windows would keep showing wallpapers for a
// deleted title), and neither do saved theme video files.
function removeMedia(id: number): void {
  pictures.forgetSlideshowForMedia(id)
  const savedVideos = themeVideoRepo.savedFilesForMedia(id)
  mediaRepo.remove(id)
  void deleteSavedVideoFiles(savedVideos)
}

export function registerIpc(): void {
  timeIpcHandlers(ipcMain)

  // ---- playthroughs ----
  ipcMain.handle('playthroughs:list', (_e, mediaId) => playthroughs.list(mediaId))
  ipcMain.handle('playthroughs:save', (_e, mediaId, id, input) => playthroughs.save(mediaId, id, input))
  ipcMain.handle('playthroughs:remove', (_e, mediaId, id) => playthroughs.remove(mediaId, id))
  ipcMain.handle('playthroughs:history', (_e, mediaId, runId, page) => playthroughs.history(mediaId, runId, page))
  ipcMain.handle('playthroughs:assignSession', (_e, mediaId, sessionId, runId) => playthroughs.assignSession(mediaId, sessionId, runId))
  ipcMain.handle('playthroughs:saveNote', (_e, mediaId, runId, id, input) => playthroughs.saveNote(mediaId, runId, id, input))
  ipcMain.handle('playthroughs:removeNote', (_e, mediaId, runId, id) => playthroughs.removeNote(mediaId, runId, id))
  // ---- musicJournal ----
  ipcMain.handle('musicJournal:track', (_e, id) => musicJournal.track(id))
  ipcMain.handle('musicJournal:saveTrack', (_e, input) => musicJournal.saveTrack(input))
  ipcMain.handle('musicJournal:standouts', (_e, albumId) => musicJournal.standouts(albumId))
  ipcMain.handle('musicJournal:tags', (_e) => musicJournal.tags())
  // ---- musicSmart ----
  ipcMain.handle('musicSmart:list', (_e) => musicSmart.list())
  ipcMain.handle('musicSmart:save', (_e, id, input) => musicSmart.save(id, input))
  ipcMain.handle('musicSmart:remove', (_e, id) => musicSmart.remove(id))
  ipcMain.handle('musicSmart:preview', (_e, rules, page) => musicSmart.preview(rules, page))
  ipcMain.handle('musicSmart:queue', (_e, id) => musicSmart.queue(id))
  // ---- musicLinks ----
  ipcMain.handle('musicLinks:forOwner', (_e, owner) => musicLinks.listForOwner(owner))
  ipcMain.handle('musicLinks:forMediaIds', (_e, mediaIds) => musicLinks.listForMediaIds(mediaIds))
  ipcMain.handle('musicLinks:labels', (_e) => musicLinks.labels())
  ipcMain.handle('musicLinks:search', (_e, query) => musicLinks.searchCandidates(query))
  ipcMain.handle('musicLinks:create', (_e, input) => musicLinks.create(input))
  ipcMain.handle('musicLinks:update', (_e, id, patch) => musicLinks.update(id, patch))
  ipcMain.handle('musicLinks:reorder', (_e, owner, orderedIds) => musicLinks.reorder(owner, orderedIds))
  ipcMain.handle('musicLinks:remove', (_e, id) => musicLinks.remove(id))
  ipcMain.handle('musicLinks:browse', (_e) => musicLinks.browse())
  ipcMain.handle('musicLinks:usages', (_e, target) => musicLinks.usages(target))
  ipcMain.handle('musicLinks:searchOwners', (_e, query) => musicLinks.searchOwners(query))
  ipcMain.handle('musicLinks:linkTracks', (_e, input) => musicLinks.linkTracks(input))

  // ---- VN captured text ----
  // ---- VN discovery and editions ----
  ipcMain.handle('vnExplore:discover', (_e, input) => vnExplore.discover(input))
  ipcMain.handle('vnExplore:tags', (_e, query) => vnExplore.tags(query))
  ipcMain.handle('vnExplore:edition', (_e, mediaId) => vnExplore.edition(mediaId))
  ipcMain.handle('vnExplore:refreshReleases', (_e, mediaId) => withActivity('Fetching VN releases', () => vnExplore.refreshReleases(mediaId)))
  ipcMain.handle('vnExplore:saveEdition', (_e, mediaId, releaseId, notes) => vnExplore.saveEdition(mediaId, releaseId, notes))
  ipcMain.handle('vnCapture:list', (_e, mediaId) => vnCapture.list(mediaId))
  ipcMain.handle('vnCapture:get', (_e, mediaId, id) => vnCapture.get(mediaId, id))
  ipcMain.handle('vnCapture:save', (_e, mediaId, id, input) => vnCapture.save(mediaId, id, input))
  ipcMain.handle('vnCapture:remove', (_e, mediaId, id) => vnCapture.remove(mediaId, id))

  // ---- Wrestling journeys ----
  ipcMain.handle('journeys:list', (_e) => journeys.list())
  ipcMain.handle('journeys:detail', (_e, id) => journeyFiles.detail(id))
  ipcMain.handle('journeys:save', (_e, id, input) => journeys.save(id, input))
  ipcMain.handle('journeys:remove', (_e, id) => journeys.remove(id))
  ipcMain.handle('journeys:saveStep', (_e, journeyId, id, input) => journeys.saveStep(journeyId, id, input))
  ipcMain.handle('journeys:removeStep', (_e, journeyId, id) => journeys.removeStep(journeyId, id))
  ipcMain.handle('journeys:reorder', (_e, journeyId, ids) => journeys.reorder(journeyId, ids))
  ipcMain.handle('journeys:logViewing', (_e, journeyId, stepId, watchedOn, notes) => journeys.logViewing(journeyId, stepId, watchedOn, notes))
  ipcMain.handle('journeys:removeViewing', (_e, journeyId, viewingId) => journeys.removeViewing(journeyId, viewingId))
  ipcMain.handle('journeys:instantiate', (_e, key) => journeys.instantiate(key))
  ipcMain.handle('journeys:targets', (_e, kind, search) => journeys.targets(kind, search))
  ipcMain.handle('journeys:pickFile', (_e, journeyId, stepId) => journeyFiles.pick(journeyId, stepId))
  ipcMain.handle('journeys:detachFile', (_e, journeyId, stepId) => journeyFiles.detach(journeyId, stepId))
  ipcMain.handle('journeys:openFile', (_e, journeyId, stepId) => journeyFiles.open(journeyId, stepId))

  // ---- VN reading ----
  ipcMain.handle('vnReading:overview', (_e, id) => vnReading.overview(id))
  ipcMain.handle('vnReading:saveNode', (_e, mediaId, id, input) => vnReading.saveNode(mediaId, id, input))
  ipcMain.handle('vnReading:removeNode', (_e, mediaId, id) => vnReading.removeNode(mediaId, id))
  ipcMain.handle('vnReading:reorder', (_e, mediaId, ids) => vnReading.reorder(mediaId, ids))
  ipcMain.handle('vnReading:saveResume', (_e, mediaId, input) => vnReading.saveResume(mediaId, input))
  ipcMain.handle('vnReading:notes', (_e, mediaId, page) => vnReading.notes(mediaId, page))
  ipcMain.handle('vnReading:saveNote', (_e, mediaId, id, input) => vnReading.saveNote(mediaId, id, input))
  ipcMain.handle('vnReading:removeNote', (_e, mediaId, id) => vnReading.removeNote(mediaId, id))

  // Hands the video scanner its real ffprobe implementation. scan.ts keeps the
  // injectable seam (the music.ts:TagReader pattern) so its tests never spawn
  // a binary; this is the one place the two halves meet.
  video.installProber()
  musicSpotify.initializeDownloadQueue()

  // The app's one "today": the LOCAL calendar day. Recurring features
  // (checklist periods, the TV air-date cutoff) take it as a parameter so the renderer never
  // derives a date and tests can pin one.
  const todayLocal = (): string => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  // ---- media ----
  ipcMain.handle('media:list', (_e, filter) => mediaRepo.list(filter))
  ipcMain.handle('media:listPage', (_e, request) => mediaRepo.listPage(request))
  ipcMain.handle('media:homeOverview', () => mediaRepo.homeOverview(todayLocal()))
  ipcMain.handle('media:seasonalAnime', (_e, year, includeUnknown) =>
    mediaRepo.seasonalAnime(year, includeUnknown)
  )
  ipcMain.handle('media:get', (_e, id) => mediaRepo.get(id))
  ipcMain.handle('media:create', (_e, input) => mediaRepo.create(input))
  ipcMain.handle('media:update', (_e, id, input) => mediaRepo.update(id, input))
  ipcMain.handle('media:logProgress', (_e, id) => checklistRepo.logProgress(id, todayLocal()))
  ipcMain.handle('media:remove', (_e, id) => removeMedia(id))
  ipcMain.handle('media:removeCharacter', (_e, mediaId, characterId) =>
    linkRepo.removeMediaCharacter(mediaId, characterId)
  )
  ipcMain.handle('media:statusCounts', (_e, mediaType) => mediaRepo.statusCounts(mediaType))
  ipcMain.handle('media:facets', (_e, mediaType) => mediaRepo.facets(mediaType))
  ipcMain.handle('media:timeStats', () => mediaRepo.timeStats())
  ipcMain.handle('media:timeStatsType', (_e, mediaType) => mediaRepo.timeStatsForType(mediaType))
  ipcMain.handle('media:libraryInsights', () => mediaRepo.libraryInsights())
  // Every credit of every consumed title: off main, like the library-wide quiz reads.
  ipcMain.handle('media:creditTime', () =>
    callQuizPools('creditTime', mediaRepo.timeStatsConfig())
  )
  ipcMain.handle('media:jpMilestones', () => mediaRepo.jpMilestones())
  ipcMain.handle('media:resumePoints', () => mediaRepo.resumePoints())
  ipcMain.handle('media:activityHeatmap', () => mediaRepo.activityHeatmap())

  // ---- tv episode catalogue ----
  // Ticking an episode is a media-progress event, so a FIRST-time watch goes
  // through checklistRepo.logProgress — the app's one "I watched another one"
  // write — exactly as video:markWatched does. tvRepo itself never touches
  // media_item.progress. A season toggle logs once per newly-watched episode,
  // so ticking a season credits the same as ticking each episode by hand.
  // Un-ticking retracts what the tick logged (checklistRepo.retractEpisodeProgress),
  // so toggling an episode back and forth cannot stack progress.
  ipcMain.handle('tv:seasons', (_e, mediaId: number) => tvRepo.listSeasons(mediaId, todayLocal()))
  ipcMain.handle('tv:setWatched', (_e, episodeId: number, watched: boolean) => {
    const res = tvRepo.setWatched(episodeId, watched)
    if (!res) return
    if (res.firstTime) {
      tvRepo.setProgressUndo(episodeId, checklistRepo.logEpisodeProgress(res.mediaId, todayLocal()))
    } else if (!watched) {
      const undo = tvRepo.takeProgressUndo(episodeId)
      if (undo) checklistRepo.retractEpisodeProgress(res.mediaId, undo)
    }
  })
  ipcMain.handle(
    'tv:setSeasonWatched',
    (_e, mediaId: number, season: number, watched: boolean) => {
      const today = todayLocal()
      const { newlyWatched, undos } = tvRepo.setSeasonWatched(mediaId, season, watched, today)
      // noRewatch: a season toggle back-fills a catalogue, so it must not wrap
      // an already-finished show into a fresh pass. A single tick holds a
      // finished show too unless the user has set it back to the in-progress
      // status (logEpisodeProgress's keepStatus).
      for (const episodeId of newlyWatched) {
        const undo = checklistRepo.logEpisodeProgress(mediaId, today, { noRewatch: true })
        tvRepo.setProgressUndo(episodeId, undo)
      }
      for (const undo of undos) checklistRepo.retractEpisodeProgress(mediaId, undo)
    }
  )

  // ---- library refresh ----
  ipcMain.handle('refresh:preview', (_e, req) => libraryRefresh.preview(req))
  ipcMain.handle('refresh:start', (_e, req) => libraryRefresh.start(req))
  ipcMain.handle('refresh:status', () => libraryRefresh.getStatus())
  ipcMain.handle('refresh:cancel', () => libraryRefresh.cancel())
  ipcMain.handle('refresh:retryFailed', () => libraryRefresh.retryFailed())
  ipcMain.handle('refresh:one', (_e, mediaId: number, aspects) =>
    withActivity('Refreshing title', () => libraryRefresh.refreshMedia(mediaId, aspects))
  )

  // ---- people ----
  ipcMain.handle('people:list', (_e, search, role, mediaType, limit) =>
    peopleRepo.list(search, role, mediaType, limit)
  )
  ipcMain.handle('people:get', (_e, id) => peopleRepo.get(id))
  ipcMain.handle('people:credits', (_e, id) => peopleRepo.credits(id))
  ipcMain.handle('people:costars', (_e, id, limit) => peopleRepo.costars(id, limit))
  ipcMain.handle('people:directory', (_e, query) => callQuizPools('personDirectory', query))
  ipcMain.handle('people:upsert', (_e, input) => peopleRepo.upsert(input))
  ipcMain.handle('people:remove', (_e, id) => peopleRepo.remove(id))

  // ---- companies ----
  ipcMain.handle('companies:list', (_e, search, mediaType, limit) =>
    companyRepo.list(search, mediaType, limit)
  )
  ipcMain.handle('companies:directory', (_e, query) => callQuizPools('companyDirectory', query))
  ipcMain.handle('companies:get', (_e, id) => companyRepo.get(id))
  ipcMain.handle('companies:media', (_e, id) => companyRepo.media(id))
  ipcMain.handle('companies:collaborators', (_e, id, limit) => companyRepo.collaborators(id, limit))
  ipcMain.handle('companies:upsert', (_e, input) => companyRepo.upsert(input))
  ipcMain.handle('companies:remove', (_e, id) => companyRepo.remove(id))

  // ---- characters ----
  ipcMain.handle('characters:list', (_e, search) => characterRepo.list(search))
  ipcMain.handle('characters:get', (_e, id) => characterRepo.get(id))
  ipcMain.handle('characters:roles', (_e, id) => characterRepo.roles(id))
  ipcMain.handle('characters:upsert', (_e, input) => characterRepo.upsert(input))
  ipcMain.handle('characters:remove', (_e, id) => characterRepo.remove(id))

  // ---- images (hand-picked covers, photos, character images) ----
  ipcMain.handle('images:overrideState', (_e, kind, id) => imageOverrideRepo.getState(kind, id))
  ipcMain.handle('images:setManual', (_e, kind, id, path) =>
    imageOverrideRepo.setManual(kind, id, path)
  )
  ipcMain.handle('images:revert', (_e, kind, id) => imageOverrideRepo.revert(kind, id))
  ipcMain.handle('images:fromUrl', (_e, url) => pictures.importImageFromUrl(url))
  ipcMain.handle('images:fromArt', (_e, imageId) => pictures.importImageFromArt(imageId))

  // ---- credits & media-company links ----
  ipcMain.handle('credits:remove', (_e, id) => linkRepo.removeCredit(id))
  ipcMain.handle('mediaCompanies:remove', (_e, id) => linkRepo.removeMediaCompany(id))

  // ---- tags ----
  ipcMain.handle('tags:list', () => tagRepo.list())
  ipcMain.handle('tags:get', (_e, id) => tagRepo.get(id))
  ipcMain.handle('tags:listWithCounts', () => tagRepo.listWithCounts())
  ipcMain.handle('tags:media', (_e, id) => tagRepo.media(id))
  ipcMain.handle('tags:upsert', (_e, input) => tagRepo.upsert(input))
  ipcMain.handle('tags:remove', (_e, id) => tagRepo.remove(id))

  // ---- global search ----
  ipcMain.handle('search:global', (_e, query) => searchRepo.globalAll(query))

  // ---- quiz ----
  // Library-wide quiz reads run in the quiz pool process (quizPools.ts).
  ipcMain.handle('quiz:availability', (_e, request) => quizAvailability.availability(request))
  ipcMain.handle('quiz:footballAvailability', () => quizAvailability.footballAvailability())
  ipcMain.handle('quiz:challengePool', (_e, request) => callQuizPools('challengePool', request))
  ipcMain.handle('quiz:songPool', (_e, filter) => callQuizPools('songPool', filter))
  ipcMain.handle('quiz:castPool', (_e, filter) => callQuizPools('castPool', filter))
  ipcMain.handle('quiz:vaQuestions', (_e, filter, count, seed) =>
    callQuizPools('vaQuestions', filter, count, seed)
  )
  ipcMain.handle('quiz:vaNameQuestions', (_e, filter, count, seed) =>
    callQuizPools('vaNameQuestions', filter, count, seed)
  )
  ipcMain.handle('quiz:synopsisPool', (_e, filter) => callQuizPools('synopsisPool', filter))
  ipcMain.handle('quiz:tournamentPool', (_e, source) => tournamentRepo.tournamentPool(source))
  ipcMain.handle('quiz:logSession', (_e, input) => quizRepo.logSession(input))
  ipcMain.handle('quiz:history', (_e, kind, limit, playMode) =>
    quizRepo.history(kind, limit ?? 15, playMode)
  )

  // ---- HowLongToBeat times (games + VNs) ----
  ipcMain.handle('hltb:fetch', (_e, mediaId) => hltb.fetchForMedia(mediaId))

  // ---- games (launch + playtime) ----
  ipcMain.handle('games:overview', (_e, mediaId) => ({
    supported: process.platform === 'win32',
    ...gameSessionRepo.overview(mediaId)
  }))
  ipcMain.handle('games:pickExe', (_e, mediaId) => gameLaunch.pickExeFor(mediaId))
  ipcMain.handle('games:clearExe', (_e, mediaId) => gameLaunch.clearExe(mediaId))
  ipcMain.handle('games:launch', (_e, mediaId, choice) => gameLaunch.startSession(mediaId, choice ?? null))
  ipcMain.handle('games:sessionStatus', () => gameLaunch.getLaunchStatus())
  ipcMain.handle('games:installed', () => achievementRepo.installedGames())
  ipcMain.handle('games:playOptions', (_e, mediaId) => emulation.playOptions(mediaId))
  ipcMain.handle('games:pickRom', (_e, mediaId) => emulation.pickAndLinkRom(mediaId))
  ipcMain.handle('games:unlinkRom', (_e, romId) => emulation.unlinkRom(romId))
  ipcMain.handle('games:setPreferredRom', (_e, mediaId, romId) => emulation.setPreferred(mediaId, romId))
  ipcMain.handle('games:updateRom', (_e, romId, upd) => emulation.updateRom(romId, upd ?? {}))
  ipcMain.handle('games:importSessionShots', (_e, sessionId) => gameLaunch.importSessionShots(sessionId))
  ipcMain.handle('games:romScanStart', (_e, platform) => romScan.start(platform))
  ipcMain.handle('games:romScanStatus', () => romScan.status())
  ipcMain.handle('games:romScanCancel', () => romScan.cancel())
  ipcMain.handle('games:romScanAccept', (_e, items) => romScan.accept(items ?? []))
  ipcMain.handle('games:emulationStats', () => emulation.stats())

  // ---- mods (GameBanana) ----
  ipcMain.handle('mods:searchGames', (_e, query) => gamebanana.searchGames(String(query ?? '')))
  ipcMain.handle('mods:link', (_e, mediaId) => gamebanana.getLink(mediaId))
  ipcMain.handle('mods:setLink', (_e, mediaId, gameId) => gamebanana.setLink(mediaId, gameId ?? null))
  ipcMain.handle('mods:list', (_e, gameId, sort, page) => gamebanana.mods(gameId, sort, page))
  ipcMain.handle('mods:detail', (_e, modId) => gamebanana.modDetail(modId))
  ipcMain.handle('mods:targets', (_e, mediaId) => mods.targets(mediaId))
  ipcMain.handle('mods:install', (_e, req) => mods.start(req))
  ipcMain.handle('mods:status', () => mods.status())
  ipcMain.handle('mods:confirm', (_e, jobId, variantIndex) => mods.confirm(jobId, variantIndex ?? 0))
  ipcMain.handle('mods:cancel', (_e, jobId) => mods.cancel(jobId))
  ipcMain.handle('mods:installed', (_e, mediaId) => mods.installed(mediaId))
  ipcMain.handle('mods:uninstall', (_e, installId) => mods.uninstall(installId))
  ipcMain.handle('mods:setEnabled', (_e, installId, enabled) => mods.setEnabled(installId, enabled === true))
  ipcMain.handle('mods:checkUpdates', (_e, mediaId) => mods.checkUpdates(mediaId))
  ipcMain.handle('mods:sevenZip', () => mods.sevenZipPath())

  // ---- emulators ----
  ipcMain.handle('emulators:list', () => emulation.listEmulators())
  ipcMain.handle('emulators:add', (_e, platform) => emulation.pickAndAddEmulator(platform))
  ipcMain.handle('emulators:icon', (_e, id) => emulation.emulatorIcon(id))
  ipcMain.handle('emulators:update', (_e, id, upd) => emulation.updateEmulatorFromRenderer(id, upd ?? {}))
  ipcMain.handle('emulators:remove', (_e, id) => emulation.removeEmulator(id))
  ipcMain.handle('emulators:setDefault', (_e, platform, emulatorId) =>
    emulation.setDefaultEmulator(platform, emulatorId ?? null)
  )
  ipcMain.handle('emulators:locate', (_e, id) => emulation.pickEmulatorExe(id))
  ipcMain.handle('emulators:pickCore', (_e, id) => emulation.pickEmulatorCore(id))
  ipcMain.handle('emulators:pickFolder', (_e, id, which) =>
    emulation.pickEmulatorFolder(id, which === 'screenshots' ? 'screenshots' : 'data')
  )

  // ---- achievements ----
  // Steam sets come from the Web API and their unlocks off disk (whatever
  // emulator the crack ships); retro sets and unlocks both come from a
  // RetroAchievements account. Setup/refresh run inside withActivity so the
  // import pill covers the icon downloads.
  ipcMain.handle('achievements:list', (_e, mediaId) => achievementRepo.listPayload(mediaId))
  ipcMain.handle('achievements:resolveSteam', (_e, mediaId, localOnly) =>
    achievements.resolveSteamCandidates(mediaId, localOnly === true)
  )
  ipcMain.handle('achievements:setupSteam', (_e, mediaId, appid) =>
    withActivity('Fetching achievements', () => achievements.fetchSteamSchema(mediaId, appid))
  )
  ipcMain.handle('achievements:raConsoles', async () =>
    (await import('./retroAchievements')).consoles()
  )
  ipcMain.handle('achievements:raSearch', async (_e, query, consoleId) =>
    (await import('./retroAchievements')).searchGames(query, consoleId)
  )
  ipcMain.handle('achievements:setupRa', (_e, mediaId, raGameId) =>
    withActivity('Fetching achievements', async () =>
      (await import('./retroAchievements')).fetchRaGame(mediaId, raGameId)
    )
  )
  ipcMain.handle('achievements:refresh', (_e, mediaId) =>
    withActivity('Refreshing achievements', () => achievements.refresh(mediaId))
  )
  ipcMain.handle('achievements:importEmu', (_e, mediaId) => achievements.sweepEmuFiles(mediaId))
  ipcMain.handle('achievements:toggleManual', (_e, achievementId, unlocked) =>
    achievements.toggleManual(achievementId, unlocked)
  )
  ipcMain.handle('achievements:markEarnedMany', (_e, achievementIds, unlockedAtMs) =>
    achievementRepo.setManualMany(achievementIds, unlockedAtMs ?? Date.now())
  )
  ipcMain.handle('achievements:swapNames', (_e, firstId, secondId) =>
    achievementRepo.swapNames(firstId, secondId)
  )
  ipcMain.handle('achievements:launchCheck', (_e, mediaId) => achievements.launchCheck(mediaId))
  ipcMain.handle('achievements:health', (_e, mediaId) => achievementHealth.checkHealth(mediaId))
  ipcMain.handle('achievements:openGameFolder', (_e, mediaId) =>
    achievementHealth.openGameFolder(mediaId)
  )
  ipcMain.handle('achievements:createGroups', (_e, mediaId, groups) =>
    achievementRepo.createGroups(mediaId, groups)
  )
  ipcMain.handle('achievements:renameGroup', (_e, groupId, name) =>
    achievementRepo.renameGroup(groupId, name)
  )
  ipcMain.handle('achievements:deleteGroup', (_e, groupId) => achievementRepo.deleteGroup(groupId))
  ipcMain.handle('achievements:goldbergState', (_e, mediaId) =>
    goldbergInstall.goldbergState(mediaId)
  )
  ipcMain.handle('achievements:goldbergInstall', (_e, mediaId) =>
    goldbergInstall.installConfig(mediaId)
  )
  ipcMain.handle('achievements:goldbergRestore', (_e, mediaId) =>
    goldbergInstall.restore(mediaId)
  )
  ipcMain.handle('achievements:disable', (_e, mediaId) => achievements.disableTracking(mediaId))
  ipcMain.handle('achievements:watchStatus', () => achievementWatcher.getWatchStatus())
  ipcMain.handle('achievements:testPopup', () => achievementWatcher.requestPopupTest())
  ipcMain.handle('achievements:overview', () => achievementRepo.overview())
  ipcMain.handle('achievements:recent', (_e, limit) => achievementRepo.recentUnlocks(limit ?? 12))
  ipcMain.handle('achievements:cardSummaries', () => achievementRepo.cardSummaries())
  ipcMain.handle('achievements:generateGoldberg', (_e, mediaId) =>
    achievements.generateGoldbergConfig(mediaId)
  )

  // ---- lists ----
  ipcMain.handle('lists:list', (_e, kind) => listRepo.list(kind))
  ipcMain.handle('lists:get', (_e, id) => listRepo.get(id))
  ipcMain.handle('lists:create', (_e, input) => listRepo.create(input))
  ipcMain.handle('lists:update', (_e, id, input) => listRepo.update(id, input))
  ipcMain.handle('lists:remove', (_e, id) => listRepo.remove(id))
  ipcMain.handle('lists:addItem', (_e, listId, entityId, note) =>
    listRepo.addItem(listId, entityId, note)
  )
  ipcMain.handle('lists:removeItem', (_e, itemId) => listRepo.removeItem(itemId))
  ipcMain.handle('lists:removeItemByEntity', (_e, listId, entityId) =>
    listRepo.removeItemByEntity(listId, entityId)
  )
  ipcMain.handle('lists:updateItem', (_e, itemId, patch) => listRepo.updateItem(itemId, patch))
  ipcMain.handle('lists:reorder', (_e, listId, orderedItemIds) =>
    listRepo.reorder(listId, orderedItemIds)
  )
  ipcMain.handle('lists:forEntity', (_e, kind, entityId) => listRepo.forEntity(kind, entityId))

  // ---- quotes ----
  ipcMain.handle('quotes:list', (_e, filter) => quoteRepo.list(filter ?? {}))
  ipcMain.handle('quotes:get', (_e, id) => quoteRepo.get(id))
  ipcMain.handle('quotes:save', (_e, input, id) => quoteRepo.save(input, id))
  ipcMain.handle('quotes:setFavorite', (_e, id, favorite) => quoteRepo.setFavorite(id, favorite))
  ipcMain.handle('quotes:remove', (_e, id) => quoteRepo.remove(id))

  // ---- kindle (KOReader bridge) ----
  // Eager like index.ts, which imports it for the before-quit killer.
  ipcMain.handle('kindle:status', () => kindle.status())
  ipcMain.handle('kindle:check', () => kindle.check())
  ipcMain.handle('kindle:preview', () => kindle.preview())
  ipcMain.handle('kindle:apply', (_e, selection) => kindle.apply(selection))
  ipcMain.handle('kindle:undoLastImport', () => kindle.undoLastImport())
  ipcMain.handle('kindle:link', (_e, md5, mediaId) => kindle.link(md5, mediaId))
  ipcMain.handle('kindle:unlink', (_e, md5) => kindle.unlink(md5))
  ipcMain.handle('kindle:linkSeries', (_e, key, mediaId) => kindle.linkSeries(key, mediaId))
  ipcMain.handle('kindle:unlinkSeries', (_e, key) => kindle.unlinkSeries(key))
  ipcMain.handle('kindle:bookReading', (_e, mediaId) => kindleRepo.bookReading(mediaId))
  ipcMain.handle('kindle:sendPreview', (_e, items) => kindleSend.preview(items))
  ipcMain.handle('kindle:send', (_e, items) => kindleSend.start(items))
  ipcMain.handle('kindle:sendStatus', () => kindleSend.status())
  ipcMain.handle('kindle:unfinishedSends', () => kindleSend.unfinished())
  ipcMain.handle('kindle:resolveUnfinished', (_e, id) => kindleSend.resolveUnfinished(id))
  // Lazy: the graded-reading content loads only when a book is made.
  ipcMain.handle('kindle:makeBook', async (_e, request) => (await import('./kindle/kindleBooks')).makeBook(request))
  ipcMain.handle('kindle:madeBooks', async () => (await import('./kindle/kindleBooks')).listBooks())
  ipcMain.handle('kindle:revealMadeBook', async (_e, fileName) =>
    (await import('./kindle/kindleBooks')).revealBook(fileName)
  )

  // ---- tierlists (TierMaker-style boards) ----
  ipcMain.handle('tierLists:list', (_e, kind) => tierListRepo.list(kind))
  ipcMain.handle('tierLists:get', (_e, id) => tierListRepo.get(id))
  ipcMain.handle('tierLists:create', (_e, input) => tierListRepo.create(input))
  ipcMain.handle('tierLists:update', (_e, id, input) => tierListRepo.update(id, input))
  ipcMain.handle('tierLists:remove', (_e, id) => tierListRepo.remove(id))
  ipcMain.handle('tierLists:setRows', (_e, listId, rows) => tierListRepo.setRows(listId, rows))
  ipcMain.handle('tierLists:persistBoard', (_e, listId, placements) =>
    tierListRepo.persistBoard(listId, placements)
  )
  ipcMain.handle('tierLists:addItem', (_e, listId, entityId) =>
    tierListRepo.addItem(listId, entityId)
  )
  ipcMain.handle('tierLists:removeItem', (_e, itemId) => tierListRepo.removeItem(itemId))

  // ---- checklist (daily / weekly recurring board) ----
  ipcMain.handle('checklist:status', (_e, day) => checklistRepo.status(todayLocal(), day))
  ipcMain.handle('checklist:addTask', (_e, key, cadence) =>
    checklistRepo.addTask(key, cadence, todayLocal())
  )
  ipcMain.handle('checklist:removeTask', (_e, id) => checklistRepo.removeTask(id, todayLocal()))
  ipcMain.handle('checklist:setTarget', (_e, id, target) =>
    checklistRepo.setTarget(id, target, todayLocal())
  )
  ipcMain.handle('checklist:setDays', (_e, id, days) =>
    checklistRepo.setDays(id, days, todayLocal())
  )
  ipcMain.handle('checklist:reorder', (_e, cadence, orderedIds) =>
    checklistRepo.reorder(cadence, orderedIds)
  )
  ipcMain.handle('checklist:logMedia', (_e, taskKey, cadence, mediaId, day) =>
    checklistRepo.logProgress(mediaId, todayLocal(), { key: taskKey, cadence }, { day })
  )
  ipcMain.handle('checklist:logSession', (_e, taskKey, cadence, mediaId, day) =>
    checklistRepo.logSession(taskKey, cadence, mediaId, todayLocal(), day)
  )
  ipcMain.handle('checklist:undoLog', (_e, logId) => checklistRepo.undoLog(logId))
  ipcMain.handle('checklist:tick', (_e, taskKey, cadence, day) =>
    checklistRepo.tick(taskKey, cadence, todayLocal(), day)
  )
  ipcMain.handle('checklist:untick', (_e, taskKey, cadence, day) =>
    checklistRepo.untick(taskKey, cadence, todayLocal(), day)
  )
  ipcMain.handle('checklist:credit', (_e, taskKey, cadence, amount, day) =>
    checklistRepo.credit(taskKey, cadence, todayLocal(), amount ?? 1, day)
  )
  ipcMain.handle('checklist:skip', (_e, taskId, cadence, skipped, day) =>
    checklistRepo.skip(taskId, cadence, skipped, todayLocal(), day)
  )
  ipcMain.handle('checklist:createCustom', (_e, input, cadence, days) =>
    checklistRepo.createCustom(input, cadence, days, todayLocal())
  )
  ipcMain.handle('checklist:updateCustom', (_e, id, input) => checklistRepo.updateCustom(id, input))
  ipcMain.handle('checklist:deleteCustom', (_e, id) => checklistRepo.deleteCustom(id))

  // ---- Japanese learning ----
  ipcMain.handle('japanese:listCourses', seeded(() => japaneseRepo.listCourses()))
  ipcMain.handle('japanese:getCourse', seeded((_e, id) => japaneseRepo.getCourse(id)))
  ipcMain.handle('japanese:createCourse', seeded((_e, input) => japaneseRepo.createCourse(input)))
  ipcMain.handle('japanese:updateCourse', seeded((_e, id, input) => japaneseRepo.updateCourse(id, input)))
  ipcMain.handle('japanese:removeCourse', seeded((_e, id) => japaneseRepo.removeCourse(id)))
  ipcMain.handle('japanese:getLesson', seeded((_e, id) => japaneseRepo.getLesson(id)))
  ipcMain.handle('japanese:createLesson', seeded((_e, input) => japaneseRepo.createLesson(input)))
  ipcMain.handle('japanese:updateLesson', seeded((_e, id, patch) => japaneseRepo.updateLesson(id, patch)))
  ipcMain.handle('japanese:removeLesson', seeded((_e, id) => japaneseRepo.removeLesson(id)))
  ipcMain.handle('japanese:setLessonLearned', seeded((_e, id, learned) =>
    japaneseRepo.setLessonLearned(id, learned)
  ))
  ipcMain.handle('japanese:markCardKnown', seeded((_e, cardId) => japaneseRepo.markCardKnown(cardId)))
  ipcMain.handle('japanese:markLessonKnown', seeded((_e, lessonId) => japaneseRepo.markLessonKnown(lessonId)))
  ipcMain.handle('japanese:createCard', seeded((_e, lessonId, input) =>
    japaneseRepo.createCard(lessonId, input)
  ))
  ipcMain.handle('japanese:updateCard', seeded((_e, id, patch) => japaneseRepo.updateCard(id, patch)))
  ipcMain.handle('japanese:removeCard', seeded((_e, id) => japaneseRepo.removeCard(id)))
  ipcMain.handle('japanese:reviewQueue', seeded((_e, newLimit) => japaneseRepo.reviewQueue(newLimit)))
  ipcMain.handle('japanese:submitReview', seeded((_e, cardId, grade, direction) =>
    japaneseRepo.submitReview(cardId, grade, direction)
  ))
  ipcMain.handle('japanese:quizPool', seeded((_e, scope) => japaneseRepo.quizPool(scope)))
  ipcMain.handle('japanese:lessonQuizPool', seeded((_e, lessonId) =>
    japaneseRepo.lessonQuizPool(lessonId)
  ))
  ipcMain.handle('japanese:buildPrepDeck', seeded((_e, mediaId) => prepDeck.buildPrepDeck(mediaId)))
  ipcMain.handle('japanese:prepDeckStatus', () => prepDeck.getPrepDeckStatus())
  ipcMain.handle('japanese:buildCoreDeck', seeded((_e, limit) => coreDeck.buildCoreDeck(limit)))
  ipcMain.handle('japanese:coreDeckStatus', () => coreDeck.getCoreDeckStatus())
  ipcMain.handle('japanese:buildKanjiDeck', seeded((_e, limit) => kanjiDeck.buildKanjiDeck(limit)))
  ipcMain.handle('japanese:kanjiDeckStatus', () => kanjiDeck.getKanjiDeckStatus())
  ipcMain.handle('japanese:scanCoverage', (_e, mediaId) => coverage.scanCoverage(mediaId))
  ipcMain.handle('japanese:coverageScanStatus', () => coverage.getCoverageScanStatus())
  ipcMain.handle('japanese:coverage', (_e, mediaId) => coverageRepo.coverageForMedia(mediaId))
  ipcMain.handle('japanese:coverageList', () => coverageRepo.coverageList())
  ipcMain.handle('japanese:analyzeText', (_e, text) => analyzeText.analyzeText(text))
  ipcMain.handle('japanese:roadmap', seeded(() => japaneseRepo.roadmap()))
  ipcMain.handle('japanese:cardsForFronts', seeded((_e, fronts) => japaneseRepo.cardsForFronts(fronts)))
  ipcMain.handle('japanese:grammarIndex', seeded(() => japaneseRepo.grammarIndex()))
  ipcMain.handle('japanese:voiceInfo', () => ({ installed: ttsPaths.voicePackInstalled() }))
  ipcMain.handle('japanese:speak', async (_e, text, reading) => (await loadTts()).speak(text, reading))
  ipcMain.handle('japanese:installVoice', async () => (await loadTts()).installVoice())
  ipcMain.handle('japanese:removeVoice', async () => (await loadTts()).removeVoice())
  ipcMain.handle('japanese:builtInStatus', () => japaneseSeedLoader.builtInStatus())
  ipcMain.handle('japanese:builtInHeldBack', () => japaneseSeedLoader.builtInHeldBack())
  ipcMain.handle('japanese:restoreBuiltIn', () => japaneseSeedLoader.restoreBuiltIn())
  ipcMain.handle('japanese:listLeeches', seeded(() => japaneseRepo.listLeeches()))
  ipcMain.handle('japanese:resetCard', seeded((_e, id) => japaneseRepo.resetCard(id)))
  ipcMain.handle('japanese:stats', seeded(() => japaneseRepo.stats()))
  ipcMain.handle('japanese:jlptLadder', seeded(() => japaneseRepo.jlptLadder()))
  ipcMain.handle('japanese:statsDetail', seeded(() => japaneseRepo.statsDetail()))
  ipcMain.handle('japanese:saveTutorDebrief', seeded((_e, input) => japaneseRepo.saveTutorDebrief(input)))
  ipcMain.handle('japanese:tutorDays', seeded((_e, limit) => japaneseRepo.listTutorDays(limit)))
  ipcMain.handle('japanese:addTutorError', seeded((_e, input) => japaneseRepo.addTutorError(input)))
  ipcMain.handle('japanese:tutorErrors', seeded((_e, limit) => japaneseRepo.listTutorErrors(limit)))
  ipcMain.handle('japanese:resolveTutorError', seeded((_e, id, resolved) =>
    japaneseRepo.resolveTutorError(id, resolved)
  ))
  ipcMain.handle('japanese:ensureMiningInbox', seeded(() => japaneseRepo.ensureMiningInbox()))
  ipcMain.handle('japanese:markWordsKnown', seeded((_e, words) => japaneseRepo.markWordsKnown(words)))
  ipcMain.handle('japanese:addGrammarPoints', seeded((_e, ids) => jpGrammarDeck.addGrammarPoints(ids)))
  ipcMain.handle('japanese:addGrammarLevel', seeded((_e, level) => jpGrammarDeck.addGrammarLevel(level)))
  ipcMain.handle('japanese:tokenize', (_e, text) => tokenizer.tokenize(text))
  ipcMain.handle('japanese:minedFronts', seeded((_e, fronts) => japaneseRepo.minedFronts(fronts)))
  ipcMain.handle('japanese:pitchQuizPool', (_e, req) => jpDrills.pitchQuizPool(req))
  ipcMain.handle('japanese:componentQuizPool', (_e, req) => jpDrills.componentQuizPool(req))
  ipcMain.handle('japanese:lookalikePool', (_e, req) => jpDrills.lookalikePool(req))
  ipcMain.handle('japanese:homophonePool', (_e, req) => jpDrills.homophonePool(req))
  ipcMain.handle('japanese:confusables', () => jpConfusables.listConfusables())
  ipcMain.handle('japanese:ghostQueue', seeded((_e, limit) => japaneseRepo.ghostQueue(limit)))
  ipcMain.handle('japanese:ghostAnswer', seeded((_e, cardId, correct) =>
    japaneseRepo.ghostAnswer(cardId, correct)
  ))
  ipcMain.handle('japanese:feed', (_e, req) => jpFeed.getFeed(req))
  ipcMain.handle('japanese:listeningPool', (_e, req) => jpListening.listeningPool(req))
  ipcMain.handle('japanese:particlePool', (_e, req) => jpSentenceGames.particlePool(req))
  ipcMain.handle('japanese:scramblePool', (_e, req) => jpSentenceGames.scramblePool(req))
  ipcMain.handle('japanese:contextReadingPool', (_e, req) => jpSentenceGames.contextReadingPool(req))
  ipcMain.handle('japanese:readingRacePool', (_e, req) => jpDrills.readingRacePool(req))
  ipcMain.handle('japanese:jlptTestPool', (_e, req) => jpJlpt.jlptTestPool(req))

  // ---- offline dictionaries ----
  ipcMain.handle('dict:list', () => dictImporter.listDictionaries())
  ipcMain.handle('dict:lookup', (_e, query) => dictLookup.lookupWord(query))
  ipcMain.handle('dict:kanji', (_e, text) => dictLookup.lookupKanji(text))
  ipcMain.handle('dict:tagInfo', () => dictTagInfo.listTagInfo())
  // Any change to the installed dictionaries can change the frequency bank the
  // known-word baseline is built from, and that bank is not part of its cache
  // key — so drop it and let the next read rebuild.
  ipcMain.handle('dict:importPreset', async (_e, key) => {
    const res = await dictImporter.importPreset(key)
    coverageRepo.invalidateBaseline()
    return res
  })
  ipcMain.handle('dict:importZip', () => dictImporter.importZipViaDialog())
  ipcMain.handle('dict:importStatus', () => dictImporter.getImportStatus())
  ipcMain.handle('dict:installStarter', () =>
    starterInstall.runStarterInstall({
      facts: () => ({
        dicts: dictImporter.listDictionaries(),
        krad: dictKrad.getKradSetInfo() != null,
        grammar: dictGrammar.getGrammarBankInfo() != null,
        sentences: dictSentences.getSentenceBankInfo() != null,
        voice: ttsPaths.voicePackInstalled()
      }),
      install: async (key) => {
        if (key === 'jmdict') await dictImporter.importPreset('jmdict-en')
        else if (key === 'freq') await dictImporter.importPreset('jpdb-freq')
        else if (key === 'kanjidic') await dictImporter.importPreset('kanjidic-en')
        else if (key === 'krad') await dictKrad.importKrad()
        else if (key === 'grammar') await dictGrammar.importGrammar()
        else if (key === 'voice') await (await loadTts()).installVoice()
        else await dictSentences.importSentences()
        // Same as the single-pack handlers: the frequency bank feeds the
        // known-word baseline, which is not part of its cache key.
        coverageRepo.invalidateBaseline()
      }
    })
  )
  ipcMain.handle('dict:starterStatus', () => starterInstall.getStarterInstallStatus())
  ipcMain.handle('dict:remove', (_e, id) => {
    const res = dictImporter.removeDictionary(id)
    coverageRepo.invalidateBaseline()
    return res
  })
  ipcMain.handle('dict:sentences', (_e, term, limit) => dictSentences.querySentences(term, limit))
  ipcMain.handle('dict:importSentences', () => dictSentences.importSentences())
  ipcMain.handle('dict:sentenceBank', () => dictSentences.getSentenceBankInfo())
  ipcMain.handle('dict:removeSentences', () => dictSentences.removeSentenceBank())
  ipcMain.handle('dict:strokes', (_e, char) => dictStrokes.getStrokes(char))
  ipcMain.handle('dict:importStrokes', () => dictStrokes.importStrokes())
  ipcMain.handle('dict:strokeSet', () => dictStrokes.getStrokeSetInfo())
  ipcMain.handle('dict:removeStrokes', () => dictStrokes.removeStrokeSet())
  ipcMain.handle('dict:importKanjium', () => dictKanjium.importKanjium())
  ipcMain.handle('dict:importKrad', () => dictKrad.importKrad())
  ipcMain.handle('dict:kradSet', () => dictKrad.getKradSetInfo())
  ipcMain.handle('dict:removeKrad', () => dictKrad.removeKradSet())
  ipcMain.handle('dict:kradComponents', () => dictKrad.kradComponents())
  ipcMain.handle('dict:kradSearch', (_e, parts) => dictKrad.kradSearch(parts))
  ipcMain.handle('dict:importGrammar', () => dictGrammar.importGrammar())
  ipcMain.handle('dict:grammarBank', () => dictGrammar.getGrammarBankInfo())
  ipcMain.handle('dict:removeGrammar', () => dictGrammar.removeGrammarBank())
  ipcMain.handle('dict:grammarList', () => dictGrammar.listGrammar())
  ipcMain.handle('dict:grammarGet', (_e, id) => dictGrammar.getGrammarPoint(id))
  ipcMain.handle('dict:grammarRandom', (_e, count, levels) =>
    dictGrammar.randomGrammar(count, levels)
  )
  ipcMain.handle('dict:nameSample', (_e, req) => dictNames.nameSample(req))
  ipcMain.handle('dict:shiritoriNext', (_e, req) => jpDrills.shiritoriNext(req))
  ipcMain.handle('dict:similarKanji', (_e, char) => dictSimilarKanji.similarKanji(char))
  ipcMain.handle('dict:readingCandidates', (_e, kana) => imeCandidates.readingCandidates(kana))
  ipcMain.handle('dict:transitivityPool', (_e, req) => jpDrills.transitivityPool(req))
  ipcMain.handle('dict:loanwordSample', (_e, req) => jpDrills.loanwordSample(req))
  ipcMain.handle('dict:importPairs', () => dictPairs.importPairs())
  ipcMain.handle('dict:pairSet', () => dictPairs.getPairSetInfo())
  ipcMain.handle('dict:removePairs', () => dictPairs.removePairSet())
  ipcMain.handle('dict:minimalPairs', () => dictPairs.listMinimalPairs())
  ipcMain.handle('dict:importSentenceAudio', () => dictAudio.importSentenceAudio())
  ipcMain.handle('dict:sentenceAudioBank', () => dictAudio.getAudioBankInfo())
  ipcMain.handle('dict:removeSentenceAudio', () => dictAudio.removeAudioBank())
  ipcMain.handle('dict:audioSample', (_e, req) => dictAudio.sampleAudioSentences(req))

  // ---- english dictionary ----
  ipcMain.handle('english:lookup', (_e, query) => english.lookup(query))
  ipcMain.handle('english:dictInfo', () => wordnet.getEnglishDictInfo())
  ipcMain.handle('english:importDict', () => wordnet.importEnglishDict())
  ipcMain.handle('english:removeDict', () => wordnet.removeEnglishDict())
  ipcMain.handle('english:saveWord', (_e, input) => englishRepo.saveWord(input))
  ipcMain.handle('english:saveWords', (_e, inputs) => englishRepo.saveWords(inputs))
  ipcMain.handle('english:listWords', (_e, search) => englishRepo.listWords(search))
  ipcMain.handle('english:removeWord', (_e, id) => englishRepo.removeWord(id))
  ipcMain.handle('english:reviewQueue', (_e, newLimit) => englishRepo.reviewQueue(newLimit))
  ipcMain.handle('english:submitReview', (_e, wordId, grade) =>
    englishRepo.submitReview(wordId, grade)
  )
  ipcMain.handle('english:srsStats', () => englishRepo.srsStats())
  ipcMain.handle('english:vocabPool', (_e, req) => englishDrills.vocabQuizPool(req))
  ipcMain.handle('english:spellingPool', (_e, req) => englishDrills.spellingPool(req))
  ipcMain.handle('english:freqInfo', () => enFreq.getEnFreqInfo())
  ipcMain.handle('english:importFreq', () => enFreq.importEnFreq())
  ipcMain.handle('english:removeFreq', () => enFreq.removeEnFreq())
  ipcMain.handle('english:writingFeedback', async (_e, req) =>
    (await loadEnglishWriting()).getWritingFeedback(req)
  )
  ipcMain.handle('english:listWritings', () => englishRepo.listWritings())
  ipcMain.handle('english:removeWriting', (_e, id) => englishRepo.removeWriting(id))
  ipcMain.handle('english:errorTally', () => englishRepo.writingErrorTally())
  ipcMain.handle('english:deck', () => englishDeck.deckOverview())
  ipcMain.handle('english:listLeeches', () => englishRepo.listLeeches())
  ipcMain.handle('english:removeWords', (_e, ids) => englishRepo.removeWords(ids))

  // ---- programming (learn section; content is code, only completion is data) ----
  ipcMain.handle('programming:progress', async () => (await loadProgrammingRepo()).progress())
  ipcMain.handle('programming:complete', async (_e, lessonKey) =>
    (await loadProgrammingRepo()).complete(lessonKey)
  )
  ipcMain.handle('programming:uncomplete', async (_e, lessonKey) =>
    (await loadProgrammingRepo()).uncomplete(lessonKey)
  )
  ipcMain.handle('programming:recordAttempt', async (_e, input) =>
    (await loadProgrammingRepo()).recordAttempt(input)
  )
  ipcMain.handle('programming:attempts', async () => (await loadProgrammingRepo()).attempts())
  ipcMain.handle('programming:recordCliRound', async (_e, input) =>
    (await loadProgrammingRepo()).recordCliRound(input)
  )
  ipcMain.handle('programming:cliMisses', async () => (await loadProgrammingRepo()).cliMisses())
  ipcMain.handle('programming:solves', async () => (await loadProgrammingRepo()).solves())
  ipcMain.handle('programming:recordSolve', async (_e, input) =>
    (await loadProgrammingRepo()).recordSolve(input)
  )
  ipcMain.handle('programming:sqlRun', (_e, input) => sqlSandbox.runExercise(input))
  ipcMain.handle('programming:sqlExpected', (_e, key) => sqlSandbox.expectedTable(key))

  // ---- local manga reader ----
  ipcMain.handle('manga:attachFolder', (_e, mediaId) => manga.attachFolder(mediaId))
  ipcMain.handle('manga:rescan', (_e, mediaId) => manga.rescan(mediaId))
  ipcMain.handle('manga:detach', (_e, mediaId) => manga.detach(mediaId))
  ipcMain.handle('manga:chapters', (_e, mediaId) => manga.chapters(mediaId))
  ipcMain.handle('manga:pages', (_e, chapterId) => manga.pages(chapterId))
  // Finishing a chapter credits the checklist, but does NOT log progress:
  // manga.ts owns media_item.progress via its monotonic sync, and logProgress
  // would additionally wrap a finished series into a fresh pass — silently, on
  // an autosave the user never asked for. See manga.ts:markProgress.
  ipcMain.handle('manga:markProgress', (_e, chapterId, page) => {
    const res = manga.markProgress(chapterId, page)
    if (res?.firstTime) checklistRepo.creditMediaLog(res.mediaId, todayLocal())
  })
  ipcMain.handle('manga:markChapterRead', (_e, chapterId, read) => {
    const res = manga.markChapterRead(chapterId, read)
    if (res?.firstTime) checklistRepo.creditMediaLog(res.mediaId, todayLocal())
  })
  ipcMain.handle('manga:ocrStatus', (_e, chapterId) => mokuro.status(chapterId))
  ipcMain.handle('manga:ocrPage', (_e, chapterId, pageIndex) => mokuro.page(chapterId, pageIndex))
  ipcMain.handle('manga:ocrRun', (_e, mediaId) => mokuroRun.startOcr(mediaId))
  ipcMain.handle('manga:ocrRunStatus', () => mokuroRun.getOcrStatus())
  ipcMain.handle('manga:ocrRunCancel', (_e, id) => mokuroRun.cancelOcr(id))
  ipcMain.handle('manga:ocrDetect', () => mokuroRun.detectBinary())
  ipcMain.handle('manga:ocrOverview', (_e, mediaId) => mokuroRun.ocrOverview(mediaId))
  ipcMain.handle('manga:adhocPages', (_e, token) => manga.adhocPages(token))

  // ---- linked local videos ----
  const videoScopeFor = (ref: VideoFileRef): VideoScope =>
    ref.kind === 'file' ? VIDEO_SCOPES.video : VIDEO_SCOPES.wrestling
  const isFileRef = (ref: VideoSourceRef): ref is VideoFileRef =>
    ref.kind === 'file' || ref.kind === 'wrestling'

  ipcMain.handle('video:attachFolder', (_e, mediaId) => video.attachFolder(mediaId))
  ipcMain.handle('video:attachFile', (_e, mediaId) => video.attachFile(mediaId))
  ipcMain.handle('video:rescan', (_e, mediaId) => video.rescan(mediaId))
  ipcMain.handle('video:detach', (_e, mediaId) => video.detach(mediaId))
  ipcMain.handle('video:files', (_e, mediaId) => video.files(mediaId))
  ipcMain.handle('video:linked', (_e, mediaType) => video.linkedTitles(mediaType))
  // One external-open call for every source kind, so the player's fallback
  // never branches per kind. Clips and Football media keep their own guards.
  ipcMain.handle('video:openExternal', (_e, ref: VideoSourceRef) => video.openExternal(ref))
  ipcMain.handle('video:tools', () => video.detectTools())
  ipcMain.handle('video:source', (_e, ref) => video.source(ref))
  ipcMain.handle('video:subtitleTrack', (_e, ref, trackId) => video.subtitleTrack(ref, trackId))
  ipcMain.handle('video:subtitleFonts', (_e, ref) => video.subtitleFonts(ref))
  ipcMain.handle('video:clipAudio', (_e, input) => video.clipAudio(input))
  // A resume position only. It never logs progress: that happens once, on the
  // watched transition below.
  ipcMain.handle('video:markProgress', (_e, ref: VideoSourceRef, seconds: number | null) => {
    if (!isFileRef(ref)) return
    video.markProgressIn(videoScopeFor(ref), ref.fileId, seconds)
  })
  // Finishing an episode is a media-progress event, so the FIRST time a file
  // becomes watched it goes through checklistRepo.logProgress — the app's one
  // "I watched another one" write (status promotion, rewatch wrap, checklist
  // credit). markWatched itself never touches media_item.progress. Un-ticking
  // retracts what that log did, so toggling cannot stack progress.
  //
  // The scope guard is load-bearing: a wrestling row's owner is an EVENT id,
  // and handing that to logProgress would silently advance whatever media_item
  // happens to share the number. Wrestling events are not media items and log
  // nothing.
  ipcMain.handle('video:markWatched', (_e, ref, watched) => {
    const scope = videoScopeFor(ref)
    const res = video.markWatchedIn(scope, ref.fileId, watched)
    if (!res || scope.id !== 'video') return
    if (res.firstTime) {
      video.setProgressUndo(ref.fileId, checklistRepo.logEpisodeProgress(res.ownerId, todayLocal()))
    } else if (!watched) {
      const undo = video.takeProgressUndo(ref.fileId)
      if (undo) checklistRepo.retractEpisodeProgress(res.ownerId, undo)
    }
  })

  // ---- favorite episodes (anime Episodes tab) ----
  ipcMain.handle('episodeFavorite:list', (_e, mediaId) => episodeFavoriteRepo.list(mediaId))
  ipcMain.handle('episodeFavorite:set', (_e, mediaId, number, favorite) =>
    episodeFavoriteRepo.set(mediaId, number, favorite)
  )

  // ---- AniList import (anime + manga) ----
  // Imports run inside withActivity so the renderer can poll activity:status
  // for a live progress bar (phases: fetching → images → writing).
  ipcMain.handle('anilist:search', (_e, query) => anilist.search(query))
  ipcMain.handle('anilist:import', (_e, anilistId) =>
    withActivity('Importing from AniList', () => anilist.importAnime(anilistId))
  )
  ipcMain.handle('anilistManga:search', (_e, query) => anilist.searchManga(query))
  ipcMain.handle('anilistManga:import', (_e, anilistId) =>
    withActivity('Importing from AniList', () => anilist.importManga(anilistId))
  )

  // ---- TMDB import (movies + TV) ----
  ipcMain.handle('tmdb:search', (_e, query) => tmdb.search(query))
  ipcMain.handle('tmdb:import', (_e, tmdbId) =>
    withActivity('Importing from TMDB', () => tmdb.importMovie(tmdbId))
  )
  ipcMain.handle('tmdbTv:search', (_e, query) => tmdb.searchTv(query))
  ipcMain.handle('tmdbTv:import', (_e, tmdbId) =>
    withActivity('Importing from TMDB', () => tmdb.importTv(tmdbId))
  )

  // ---- VNDB import (visual novels) ----
  ipcMain.handle('vndb:search', (_e, query) => vndb.search(query))
  ipcMain.handle('vndb:import', (_e, vndbId) =>
    withActivity('Importing from VNDB', () => vndb.importVisualNovel(vndbId))
  )

  // ---- Steam import (games) ----
  ipcMain.handle('steam:search', (_e, query) => steam.search(query))
  ipcMain.handle('steam:import', (_e, appId) =>
    withActivity('Importing from Steam', () => steam.importGame(appId))
  )
  ipcMain.handle('steam:backfillMetacritic', () =>
    withActivity('Filling Metacritic scores from Steam', () => steam.backfillMetacritic())
  )
  // ---- offline games catalog (RAWG's final dump; console coverage) ----
  ipcMain.handle('rawgCatalog:search', (_e, query) => gamesCatalog.search(query))
  ipcMain.handle('rawgCatalog:import', (_e, catalogId) =>
    withActivity('Importing from the games catalog', () => gamesCatalog.importGame(catalogId))
  )
  ipcMain.handle('rawgCatalog:status', () => gamesCatalog.status())
  ipcMain.handle('rawgCatalog:install', () =>
    withActivity('Downloading the games catalog', () => gamesCatalog.install())
  )
  // ---- games catalog v2 (LaunchBox works + Bangumi cast) ----
  ipcMain.handle('gameCatalog:search', (_e, query) => launchboxCatalog.search(query))
  ipcMain.handle('gameCatalog:import', (_e, workId) =>
    withActivity('Importing from the games catalog', () => gameLinks.importWithCast(workId))
  )
  ipcMain.handle('gameCatalog:status', () => launchboxCatalog.status())
  ipcMain.handle('gameCatalog:install', () =>
    withActivity('Downloading the games catalog', () => launchboxCatalog.install())
  )
  ipcMain.handle('gameLinks:get', (_e, mediaId) => gameLinks.get(mediaId))
  ipcMain.handle('gameLinks:searchWorks', (_e, query) => gameLinks.searchWorks(query))
  ipcMain.handle('gameLinks:setWork', (_e, mediaId, workId) =>
    withActivity('Linking the game to the catalog', () => gameLinks.setWork(mediaId, workId))
  )
  ipcMain.handle('gameLinks:unlinkWork', (_e, mediaId) => gameLinks.unlinkWork(mediaId))
  ipcMain.handle('gameLinks:searchBangumi', (_e, query) => gameLinks.searchBangumi(query))
  ipcMain.handle('gameLinks:setBangumi', (_e, mediaId, subjectId) =>
    withActivity('Reading the cast from Bangumi', () => gameLinks.setBangumi(mediaId, subjectId))
  )
  ipcMain.handle('gameLinks:unlinkBangumi', (_e, mediaId) => gameLinks.unlinkBangumi(mediaId))
  ipcMain.handle('gameLinks:unlinkWiki', (_e, mediaId) => gameLinks.unlinkWiki(mediaId))
  ipcMain.handle('gameLinks:reset', (_e, mediaId, source) => gameLinks.reset(mediaId, source))
  ipcMain.handle('gameLinks:refreshCast', (_e, mediaId) =>
    withActivity('Reading the cast from Bangumi', () => gameLinks.refreshCast(mediaId))
  )
  ipcMain.handle('gameUpgrade:plan', () => gamesUpgrade.plan())
  ipcMain.handle('gameUpgrade:start', () => gamesUpgrade.start())
  ipcMain.handle('gameUpgrade:status', () => gamesUpgrade.getStatus())
  ipcMain.handle('gameUpgrade:cancel', () => gamesUpgrade.cancel())
  ipcMain.handle('igdb:search', (_e, query) => igdb.search(query))
  ipcMain.handle('igdb:import', (_e, igdbId) =>
    withActivity('Importing from IGDB', () => igdb.importGame(igdbId))
  )
  ipcMain.handle('rawg:search', (_e, query) => rawg.search(query))
  ipcMain.handle('rawg:import', (_e, rawgId) =>
    withActivity('Importing from RAWG', () => rawg.importGame(rawgId))
  )

  // ---- Hardcover import (books) + the chosen edition ----
  ipcMain.handle('hardcover:search', (_e, query) => hardcover.search(query))
  ipcMain.handle('hardcover:import', (_e, bookId) =>
    withActivity('Importing from Hardcover', () => hardcover.importBook(bookId))
  )
  ipcMain.handle('books:editions', (_e, mediaId) => bookEditions.list(mediaId))
  ipcMain.handle('books:edition', (_e, mediaId) => bookEditions.get(mediaId))
  ipcMain.handle('books:chooseEdition', (_e, mediaId, editionId) => bookEditions.choose(mediaId, editionId))
  ipcMain.handle('books:clearEdition', (_e, mediaId) => bookEditions.clear(mediaId))

  // ---- Open Library import (books) ----
  ipcMain.handle('openlibrary:search', (_e, query) => openlibrary.search(query))
  ipcMain.handle('openlibrary:import', (_e, olId) =>
    withActivity('Importing from Open Library', () => openlibrary.importBook(olId))
  )

  // ---- bulk import (/bulk — top-N lists per media type) ----
  // start is NOT withActivity: the run has its own polled status (with cancel),
  // and each title's importer still feeds the activity pill on its own.
  ipcMain.handle('bulk:preview', (_e, params) => bulkImport.preview(params))
  ipcMain.handle('bulk:start', (_e, payload) => bulkImport.start(payload))
  ipcMain.handle('bulk:status', () => bulkImport.getStatus())
  ipcMain.handle('bulk:cancel', () => bulkImport.cancel())
  ipcMain.handle('bulk:retryFailed', () => bulkImport.retryFailed())
  ipcMain.handle('bulk:undoLast', () => {
    // Same removal as media:remove, per title the last run created and nobody
    // has tracked since.
    const { removable, kept } = bulkImport.takeUndoable()
    for (const id of removable) removeMedia(id)
    return { removed: removable.length, kept }
  })

  // ---- AnimeThemes import (anime OP/ED songs) + the Songs library ----
  ipcMain.handle('themes:import', (_e, mediaId) =>
    withActivity('Fetching theme songs', () => themes.importThemes(mediaId))
  )
  ipcMain.handle('themes:list', (_e, filter) => themeRepo.list(filter))
  ipcMain.handle('themes:counts', () => ({ ...themeRepo.counts(), ...themeVideos.savedSummary() }))
  ipcMain.handle('themes:favorite', (_e, themeId) => themeRepo.favorite(themeId))
  ipcMain.handle('themes:setFavorite', (_e, themeId, favorite) =>
    themeRepo.setFavorite(themeId, favorite)
  )
  ipcMain.handle('themes:videos', (_e, themeId) => themeVideos.list(themeId))
  ipcMain.handle('themes:fetchVideos', (_e, themeId) => themeVideos.fetchForTheme(themeId))
  ipcMain.handle('themes:saveVideo', (_e, videoId) => themeVideos.save(videoId))
  ipcMain.handle('themes:removeSavedVideo', (_e, videoId) => themeVideos.removeSaved(videoId))
  ipcMain.handle('themes:streamVideo', (_e, videoId) => themeVideos.stream(videoId))
  ipcMain.handle('themes:stopVideoStream', (_e, videoId) => themeVideos.stopStream(videoId))
  ipcMain.handle('themes:videoJob', (_e, videoId) => themeVideos.jobStatus(videoId))

  // ---- pictures (wallpapers + fan art) ----
  ipcMain.handle('pictures:list', (_e, mediaId, kind) => pictures.listImages(mediaId, kind))
  ipcMain.handle('pictures:sources', (_e, mediaId, kind) => pictures.listSources(mediaId, kind))
  ipcMain.handle('pictures:search', (_e, mediaId, source, query, page, minSize) =>
    pictures.searchSource(mediaId, source, query, page, minSize)
  )
  ipcMain.handle('pictures:addFromSearch', (_e, mediaId, kind, result) =>
    pictures.addFromSearch(mediaId, kind, result)
  )
  ipcMain.handle('pictures:addFromUrl', (_e, mediaId, kind, url) =>
    pictures.addFromUrl(mediaId, kind, url)
  )
  ipcMain.handle('pictures:addFromFiles', (_e, mediaId, kind) =>
    pictures.addFromFiles(mediaId, kind)
  )
  ipcMain.handle('pictures:addFromPaths', (_e, mediaId, kind, paths) =>
    pictures.addFromPaths(mediaId, kind, paths)
  )
  ipcMain.handle('pictures:replace', (_e, imageId, result) => pictures.replaceImage(imageId, result))
  ipcMain.handle('pictures:fileInfo', (_e, imageId) => pictures.imageFileInfo(imageId))
  ipcMain.handle('pictures:showInFolder', (_e, imageId) =>
    shell.showItemInFolder(pictures.imageAbsolutePath(imageId))
  )
  ipcMain.handle('pictures:remove', (_e, imageId) => pictures.removeImage(imageId))
  ipcMain.handle('pictures:toggleSlideshow', (_e, imageId) => pictures.toggleSlideshow(imageId))
  ipcMain.handle('pictures:setBackground', (_e, mediaId, imageId) =>
    pictures.setBackground(mediaId, imageId)
  )
  ipcMain.handle('pictures:openSlideshowFolder', async () => {
    await shell.openPath(files.ensureSlideshowDir())
  })
  ipcMain.handle('pictures:gallery', (_e, filter) => {
    pictureLibrary.backfillDims()
    return pictureLibrary.listGallery(filter)
  })
  ipcMain.handle('pictures:homePick', () => pictureLibrary.homePick())
  ipcMain.handle('pictures:setFavorite', (_e, imageIds, favorite) =>
    pictureLibrary.setFavorite(imageIds, favorite)
  )
  ipcMain.handle('pictures:move', (_e, imageIds, mediaId, kind) =>
    pictureLibrary.moveImages(imageIds, mediaId, kind)
  )
  ipcMain.handle('pictures:albums', () => pictureLibrary.listAlbums())
  ipcMain.handle('pictures:album', (_e, albumId) => pictureLibrary.getAlbum(albumId))
  ipcMain.handle('pictures:albumCreate', (_e, name, imageIds) =>
    pictureLibrary.createAlbum(name, imageIds)
  )
  ipcMain.handle('pictures:albumRename', (_e, albumId, name) =>
    pictureLibrary.renameAlbum(albumId, name)
  )
  ipcMain.handle('pictures:albumDelete', (_e, albumId) => pictureLibrary.deleteAlbum(albumId))
  ipcMain.handle('pictures:albumAdd', (_e, albumId, imageIds) =>
    pictureLibrary.addToAlbum(albumId, imageIds)
  )
  ipcMain.handle('pictures:albumRemove', (_e, albumId, imageIds) =>
    pictureLibrary.removeFromAlbum(albumId, imageIds)
  )
  ipcMain.handle('pictures:albumReorder', (_e, albumId, orderedIds) =>
    pictureLibrary.reorderAlbum(albumId, orderedIds)
  )
  ipcMain.handle('pictures:tags', () => pictureLibrary.listTags())
  ipcMain.handle('pictures:tag', (_e, imageIds, name) => pictureLibrary.tagImages(imageIds, name))
  ipcMain.handle('pictures:untag', (_e, imageIds, tagId) =>
    pictureLibrary.untagImages(imageIds, tagId)
  )
  ipcMain.handle('pictures:tagRename', (_e, tagId, name) => pictureLibrary.renameTag(tagId, name))
  ipcMain.handle('pictures:tagDelete', (_e, tagId) => pictureLibrary.deleteTag(tagId))
  ipcMain.handle('pictures:slideshowSource', () => pictures.getSlideshowSource())
  ipcMain.handle('pictures:setSlideshowSource', (_e, source) =>
    pictureLibrary.setSlideshowSource(source)
  )

  // ---- history (curated content loaded on first use + personal layer) ----
  ipcMain.handle('history:overview', async () => (await loadHistory()).overview())
  ipcMain.handle('history:borders', async () => (await loadHistoryMap()).borders())
  ipcMain.handle('history:bordersAncient', async () => (await loadHistoryMap()).ancientBorders())
  ipcMain.handle('history:mapPins', async () => (await loadHistory()).mapPins())
  ipcMain.handle('history:mapPolities', async () => (await loadHistory()).mapPolities())
  ipcMain.handle('history:themes', async () => (await loadHistory()).themes())
  ipcMain.handle('history:browse', async () => (await loadHistory()).browse())
  ipcMain.handle('history:onThisDay', async (_e, month: number, day: number) => (await loadHistory()).onThisDay(month, day))
  ipcMain.handle('history:decade', async (_e, start: number) => (await loadHistory()).decade(start))
  ipcMain.handle('history:quizDeal', async (_e, request: HistoryQuizRequest) => (await loadHistory()).quizDeal(request))
  ipcMain.handle('history:quizCounts', async (_e, scope: HistoryQuizScope) => (await loadHistory()).quizCounts(scope))
  ipcMain.handle('history:year', async (_e, year: number) => {
    if (!Number.isInteger(year) || Math.abs(year) > 9999) throw new Error('A year is a whole number')
    return (await loadHistory()).year(year)
  })
  ipcMain.handle('history:article', async (_e, ref: string) => (await loadHistory()).article(ref))
  ipcMain.handle('history:sources', async () => (await loadHistory()).sources())
  ipcMain.handle('history:source', async (_e, id: string) => (await loadHistory()).source(id))
  ipcMain.handle('history:search', async (_e, query: string) => (await loadHistory()).search(query))
  ipcMain.handle('history:backlinks', async (_e, mediaId: number) =>
    (await import('./history/historyBacklinkGate')).mayHaveBacklinks(mediaId) ? (await loadHistory()).backlinks(mediaId) : []
  )
  ipcMain.handle('history:setMark', async (_e, ref, field, value) => (await loadHistory()).setMark(ref, field, value))
  ipcMain.handle('history:saveNote', async (_e, ref, body, kind) => (await loadHistory()).saveNote(ref, body, kind))
  ipcMain.handle('history:notes', async (_e, kind) => (await loadHistory()).notes(kind))
  ipcMain.handle('history:requests', async () => (await loadHistory()).requests())
  ipcMain.handle('history:addRequest', async (_e, query: string, body: string) => (await loadHistory()).addRequest(query, body))
  ipcMain.handle('history:setRequestDone', async (_e, id: number, done: boolean) => (await loadHistory()).setRequestDone(id, done))
  ipcMain.handle('history:removeRequest', async (_e, id: number) => (await loadHistory()).removeRequest(id))
  ipcMain.handle('history:linkMedia', async (_e, ref, mediaId, kind) => (await loadHistory()).linkMedia(ref, mediaId, kind))
  ipcMain.handle('history:unlinkMedia', async (_e, id: number) => (await loadHistory()).unlinkMedia(id))
  ipcMain.handle('history:userEntities', async () => (await loadHistory()).userEntities())
  ipcMain.handle('history:userEntity', async (_e, id: string) => (await loadHistory()).userEntity(id))
  ipcMain.handle('history:saveUserEntity', async (_e, entity) => (await loadHistory()).saveUserEntity(entity))
  ipcMain.handle('history:removeUserEntity', async (_e, id: string) => (await loadHistory()).removeUserEntity(id))
  ipcMain.handle('history:imageStatus', async () => (await import('./history/historyImages')).imageStatus())
  ipcMain.handle('history:attachFile', (_e, ref: string) => historyJobs.attachFile(ref))
  ipcMain.handle('history:downloadSuggestion', (_e, ref: string, id: string) => historyJobs.downloadSuggestion(ref, id))
  ipcMain.handle('history:archiveJobs', () => historyJobs.archiveJobs())
  ipcMain.handle('history:cancelArchiveJob', (_e, id: string) => historyJobs.cancelJob(id))
  ipcMain.handle('history:openArchive', (_e, rowId: number) => historyJobs.openArchive(rowId))
  ipcMain.handle('history:removeArchive', (_e, rowId: number, deleteFile: boolean) => historyJobs.removeArchive(rowId, deleteFile))

  // ---- franchise (curated pages' art cache) ----
  ipcMain.handle('franchise:ensureArt', (_e, franchiseId) => franchiseArt.ensureArt(franchiseId))
  ipcMain.handle('franchise:artMap', (_e, franchiseId) => franchiseArt.artMap(franchiseId))
  ipcMain.handle('franchise:ensureHeroes', () => franchiseArt.ensureHeroes())
  ipcMain.handle('franchise:heroMap', () => franchiseArt.heroMap())
  ipcMain.handle('franchise:artStatus', () => franchiseArt.getArtStatus())

  // ---- torrents (Jackett search + qBittorrent hand-off) ----
  // Button-triggered quick fetches — deliberately NOT withActivity.
  // Progressive: start a fan-out job, then poll status (no push channel).
  ipcMain.handle('torrents:startSearch', (_e, query, categories) =>
    jackett.startSearch(query, categories)
  )
  ipcMain.handle('torrents:searchStatus', (_e, offset) => jackett.searchStatus(offset))
  ipcMain.handle('torrents:cancelSearch', (_e, id) => jackett.cancelSearch(id))
  ipcMain.handle('torrents:add', (_e, input) => qbittorrent.addTorrent(input))
  ipcMain.handle('torrents:testJackett', () => jackett.testJackett())
  ipcMain.handle('torrents:ensureJackett', () => jackett.ensureJackettRunning())
  ipcMain.handle('torrents:testQbittorrent', () => qbittorrent.testQbittorrent())

  // ---- global activity (import progress, polled by the Topbar pill) ----
  ipcMain.handle('activity:status', () => getActivity())

  // ---- tasks ----
  // Every long-running main-process job in one list. list() IS the tick: it
  // pulls each subsystem's projection and prunes finished rows, so there is no
  // timer behind this. Rich per-feature detail still lives on that feature's
  // own *Status channel — this is the normalized view plus the controls.
  ipcMain.handle('tasks:list', () => tasks.list())
  ipcMain.handle('tasks:get', (_e, id) => tasks.get(String(id)))
  ipcMain.handle('tasks:cancel', (_e, id) => tasks.cancel(String(id)))
  // No-ops unless the snapshot says canPause; pauseNote says why not.
  ipcMain.handle('tasks:pause', (_e, id) => tasks.pause(String(id)))
  ipcMain.handle('tasks:resume', (_e, id) => tasks.resume(String(id)))
  ipcMain.handle('tasks:clearFinished', () => tasks.clearFinished())

  // ---- logs ----
  // Cursor-paged tail of the main-process log ring (src/main/logBus.ts). No
  // push channel, so the viewer polls with the previous page's nextSeq.
  ipcMain.handle('logs:tail', (_e, req) => logBus.readLog(req ?? {}))
  ipcMain.handle('logs:reveal', () => shell.openPath(logFile.logDir()))

  // ---- sanitized library export ----
  ipcMain.handle('libraryExport:preview', (_e, options) => libraryExport.preview(options))
  ipcMain.handle('libraryExport:start', (event, options) =>
    libraryExport.start(options, BrowserWindow.fromWebContents(event.sender))
  )
  ipcMain.handle('libraryExport:status', () => libraryExport.getStatus())
  ipcMain.handle('libraryExport:cancel', () => libraryExport.cancel())
  ipcMain.handle('libraryExport:reveal', () => libraryExport.reveal())

  // ---- backup ----
  ipcMain.handle('backup:estimate', () => libraryBackup.estimate())
  ipcMain.handle('backup:start', (event, options: { includePictures?: unknown }) =>
    libraryBackup.startBackup(
      { includePictures: options?.includePictures === true },
      BrowserWindow.fromWebContents(event.sender)
    )
  )
  ipcMain.handle('backup:status', () => libraryBackup.getStatus())
  ipcMain.handle('backup:cancel', () => libraryBackup.cancel())
  ipcMain.handle('backup:reveal', () => libraryBackup.revealBackup())
  ipcMain.handle('backup:chooseRestore', (event) =>
    libraryBackup.chooseRestore(BrowserWindow.fromWebContents(event.sender))
  )
  ipcMain.handle('backup:startRestore', () => libraryBackup.startRestore())
  ipcMain.handle('backup:discardRestore', () => libraryBackup.discardRestore())
  ipcMain.handle('backup:safetyCopies', () => libraryBackup.safetyCopies())
  ipcMain.handle('backup:restoreSafetyCopy', (_e, id: string) => libraryBackup.restoreSafetyCopy(id))
  ipcMain.handle('backup:deleteSafetyCopy', (_e, id: string) => libraryBackup.deleteSafetyCopy(id))

  // ---- storage (moving the pictures/media roots) ----
  ipcMain.handle('storage:paths', () => storageMove.paths())
  ipcMain.handle('storage:status', () => storageMove.getStatus())
  ipcMain.handle('storage:chooseFolder', (event, root) =>
    storageMove.chooseFolder(root, BrowserWindow.fromWebContents(event.sender))
  )
  ipcMain.handle('storage:move', (_e, root, to) => storageMove.start(root, to))
  ipcMain.handle('storage:open', async (_e, root) => {
    await shell.openPath(await storageMove.ensureRoot(root))
  })
  ipcMain.handle('storage:usage', () => storageUsage.usage())
  ipcMain.handle('storage:clearCache', (_e, key: 'thumbnails' | 'subtitles') =>
    storageUsage.clearCache(key)
  )
  ipcMain.handle('storage:checkDatabase', () => storageUsage.checkDatabase())
  ipcMain.handle('storage:compactPending', () =>
    startupMaintenance.compactPending(app.getPath('userData'))
  )
  ipcMain.handle('storage:setCompactOnLaunch', (_e, on: boolean) => {
    const dir = app.getPath('userData')
    if (on) startupMaintenance.requestCompact(dir)
    else startupMaintenance.cancelCompact(dir)
    return startupMaintenance.compactPending(dir)
  })
  ipcMain.handle('storage:openDataFolder', async () => {
    await shell.openPath(app.getPath('userData'))
  })

  // ---- in-app updates ----
  // Deliberately NOT withActivity: the shared slot has no terminal states and
  // clears on completion, but the updater must keep 'ready'/'error' readable
  // after the renderer stops polling. Own status channel, like music downloads.
  ipcMain.handle('update:status', () => updater.getStatus())
  ipcMain.handle('update:check', () => updater.checkForUpdate())
  ipcMain.handle('update:download', () => updater.downloadUpdate())
  ipcMain.handle('update:cancel', () => updater.cancelUpdate())
  ipcMain.handle('update:install', () => updater.installUpdate())

  // ---- music library ----
  ipcMain.handle('music:pickRoot', () => music.pickRootAndScan())
  ipcMain.handle('music:scan', () => music.startScan())
  ipcMain.handle('music:scanStatus', () => music.getScanStatus())
  ipcMain.handle('music:artists', (_e, search) => musicRepo.listArtists(search))
  ipcMain.handle('music:albums', (_e, search, scope) => musicRepo.listAlbums(search, scope))
  ipcMain.handle('music:genres', () => musicRepo.listGenres())
  ipcMain.handle('music:decades', () => musicRepo.listDecades())
  ipcMain.handle('music:lyrics', (_e, trackId) => getLyrics(trackId))
  ipcMain.handle('music:fetchLyrics', (_e, trackId) => fetchLyrics(trackId))
  ipcMain.handle('music:lyricsFetchMissing', () => fetchMissingLyrics())
  ipcMain.handle('music:lyricsCancel', () => cancelLyricsFetch())
  ipcMain.handle('music:lyricsStatus', () => getLyricsStatus())
  ipcMain.handle('music:artist', (_e, id) => musicRepo.getArtist(id))
  ipcMain.handle('music:album', (_e, id) => musicRepo.getAlbum(id))
  ipcMain.handle('music:tracks', (_e, filter) => musicRepo.listTracks(filter))
  ipcMain.handle('music:trackPage', (_e, request) => musicRepo.listTrackPage(request))
  ipcMain.handle('music:playbackQueue', (_e, shuffle, scope) => musicRepo.playbackQueue(shuffle, scope))
  ipcMain.handle('music:artistTracks', (_e, artistId) => musicRepo.artistTracks(artistId))
  ipcMain.handle('music:search', (_e, query) => musicRepo.searchAll(query))
  ipcMain.handle('music:searchLyrics', (_e, query) => musicRepo.searchLyrics(query))
  ipcMain.handle('music:stats', () => musicRepo.stats())
  // Destructive deletes (rows + files on disk).
  ipcMain.handle('music:deleteTracks', (_e, ids: number[]) => music.deleteTracks(ids))
  ipcMain.handle('music:deleteAlbum', (_e, id: number) => music.deleteAlbum(id))
  ipcMain.handle('music:deleteArtist', (_e, id: number) => music.deleteArtist(id))
  ipcMain.handle('music:playlists', () => musicRepo.listPlaylists())
  ipcMain.handle('music:playlist', (_e, id) => musicRepo.getPlaylist(id))
  ipcMain.handle('music:createPlaylist', (_e, input) => musicRepo.createPlaylist(input))
  ipcMain.handle('music:updatePlaylist', (_e, id, patch) => musicRepo.updatePlaylist(id, patch))
  ipcMain.handle('music:removePlaylist', (_e, id) => musicRepo.removePlaylist(id))
  ipcMain.handle('music:addPlaylistTracks', (_e, playlistId, trackIds) =>
    musicRepo.addPlaylistTracks(playlistId, trackIds)
  )
  ipcMain.handle('music:removePlaylistTrack', (_e, itemId) =>
    musicRepo.removePlaylistTrack(itemId)
  )
  ipcMain.handle('music:removePlaylistTrackByTrack', (_e, playlistId, trackId) =>
    musicRepo.removePlaylistTrackByTrack(playlistId, trackId)
  )
  ipcMain.handle('music:reorderPlaylist', (_e, playlistId, orderedItemIds) =>
    musicRepo.reorderPlaylist(playlistId, orderedItemIds)
  )
  ipcMain.handle('music:spotifySearchAudio', (_e, query) => withActivity('Finding audio', () => spotifyRecovery.searchAudio(query)))
  ipcMain.handle('music:spotifyPreviewAudio', (_e, url) => withActivity('Preparing audio preview', () => spotifyRecovery.previewAudio(url)))
  ipcMain.handle('music:spotifyPickLocalAudio', () => spotifyRecovery.pickLocalAudio())
  ipcMain.handle('music:spotifySkipItem', (_e, itemId, skipped) => musicSpotify.skipPlaylistDownload(itemId, skipped))
  ipcMain.handle('music:spotifyRefreshPlaylist', (_e, playlistId) => withActivity('Refreshing Spotify playlist', () => musicSpotify.refreshPlaylist(playlistId)))
  ipcMain.handle('music:spotifyLoadRelease', (_e, snapshotId, releaseId) => musicSpotify.loadReleaseTracks(snapshotId, releaseId))
  ipcMain.handle('music:spotifyImportPlaylist', (_e, url) =>
    withActivity('Importing Spotify playlist', () => musicSpotify.importPlaylist(url))
  )
  ipcMain.handle('music:spotifyDownloadPlaylist', (_e, input) =>
    musicSpotify.startPlaylistDownload(input)
  )
  ipcMain.handle('music:spotifyEntityState', (_e, input) => musicSpotify.entityState(input))
  ipcMain.handle('music:spotifyFindEntityCandidates', (_e, input) =>
    findEntityCandidates(input)
  )
  ipcMain.handle('music:spotifyStartEntityInspection', (_e, input) =>
    musicSpotify.inspectEntity(input)
  )
  ipcMain.handle('music:spotifyInspectionStatus', () => musicSpotify.getInspectionStatus())
  ipcMain.handle('music:spotifyCancelInspection', (_e, jobId) => musicSpotify.cancelInspection(jobId))
  ipcMain.handle('music:spotifyDownloadQueue', () => musicSpotify.getDownloadQueue())
  ipcMain.handle('music:spotifyQueueAddEntity', (_e, input) =>
    musicSpotify.addEntityDownloadQueue(input)
  )
  ipcMain.handle('music:spotifyQueueAddPlaylist', (_e, input) =>
    musicSpotify.addPlaylistDownloadQueue(input)
  )
  ipcMain.handle('music:spotifyQueueReorder', (_e, orderedCardIds) =>
    musicSpotify.reorderDownloadQueue(orderedCardIds)
  )
  ipcMain.handle('music:spotifyQueueRemoveCard', (_e, cardId) =>
    musicSpotify.removeDownloadQueueCard(cardId)
  )
  ipcMain.handle('music:spotifyQueueRemoveSelection', (_e, selectionId) =>
    musicSpotify.removeDownloadQueueSelection(selectionId)
  )
  ipcMain.handle('music:spotifyQueueStart', (_e, input) =>
    musicSpotify.startDownloadQueue(input)
  )
  ipcMain.handle('music:spotifyQueueClearCompleted', () =>
    musicSpotify.clearCompletedDownloadQueue()
  )
  ipcMain.handle('music:spotifySetTrackDownloadOptions', (_e, input) =>
    musicSpotify.setTrackDownloadOptions(input)
  )
  ipcMain.handle('music:spotifyMatchPlaylistItem', (_e, input) =>
    musicSpotifyRepo.matchPlaylistItemToLocalTrack(input)
  )
  ipcMain.handle('music:spotifyConfirmDownloadCandidate', (_e, input) =>
    musicSpotifyRepo.confirmDownloadCandidate(input)
  )
  ipcMain.handle('music:spotifyRejectDownloadCandidate', (_e, input) =>
    musicSpotifyRepo.rejectDownloadCandidate(input.sourceKind, input.trackId)
  )
  ipcMain.handle('music:spotifyForgetEntitySource', (_e, input) =>
    musicSpotify.forgetEntitySource(input)
  )
  ipcMain.handle('music:spotifyRemoveItem', (_e, itemId) =>
    musicSpotifyRepo.removeSpotifyItem(itemId)
  )
  ipcMain.handle('music:spotifyDetect', () => musicToolSetup.detectMusicTools())
  ipcMain.handle('music:spotifyPickCookieFile', () => musicToolSetup.pickCookieFile())
  ipcMain.handle('music:spotifyTestYouTubeAccess', (_e, force) => musicToolSetup.testYoutubeAccess(Boolean(force)))
  ipcMain.handle('music:spotifyInstallDeno', () => musicToolSetup.installDeno())
  ipcMain.handle('music:playlistsForTracks', (_e, trackIds) => musicRepo.playlistsForTracks(trackIds))
  ipcMain.handle('music:setLiked', (_e, trackId, liked) => musicRepo.setLiked(trackId, liked))
  ipcMain.handle('music:logPlay', (_e, trackId) => musicRepo.logPlay(trackId))
  ipcMain.handle('music:recent', (_e, limit) => musicRepo.recentlyPlayed(limit))
  ipcMain.handle('music:statsDetail', (_e, days) => musicRepo.statsDetail(days))
  ipcMain.handle('music:queueAdd', (_e, input) => musicSpotify.addMusicQueue(input))
  ipcMain.handle('music:downloadCancel', (_e, id) => musicSpotify.cancelDownload(id))
  ipcMain.handle('music:downloadStatus', () => musicSpotify.getStatus())
  ipcMain.handle('music:downloadDetect', () => detectYtDlp())
  ipcMain.handle('music:artFetchAlbum', (_e, albumId) => musicArt.fetchAlbumArt(albumId))
  ipcMain.handle('music:artFetchArtist', (_e, artistId) => musicArt.fetchArtistImage(artistId))
  ipcMain.handle('music:artClearAlbum', (_e, albumId) => musicArt.clearAlbumArt(albumId))
  ipcMain.handle('music:artClearArtist', (_e, artistId) => musicArt.clearArtistArt(artistId))
  ipcMain.handle('music:artFetchMissing', () => musicArt.fetchMissingArt())
  ipcMain.handle('music:artCancel', () => musicArt.cancelArtFetch())
  ipcMain.handle('music:artStatus', () => musicArt.getArtStatus())

  // ---- wrestling (Wikipedia-sourced wiki + per-event local video) ----
  // Standalone section: NOT media_item rows. startImport is fire-and-forget and
  // deliberately NOT withActivity — the run needs a cancel button and a
  // readable done state, so it brackets itself with begin/endActivity instead.
  ipcMain.handle('wrestling:overview', () => wrestlingRepo.overview())
  ipcMain.handle('wrestling:events', (_e, filter) => wrestlingRepo.listEvents(filter ?? {}))
  ipcMain.handle('wrestling:event', (_e, id) => wrestlingRepo.getEvent(id))
  ipcMain.handle('wrestling:matchLocation', (_e, id) => wrestlingRepo.matchLocation(id))
  ipcMain.handle('wrestling:chronology', (_e, id) => wrestlingRepo.chronology(id))
  ipcMain.handle('wrestling:yearCounts', (_e, promotion) => wrestlingRepo.yearCounts(promotion))
  ipcMain.handle('wrestling:allYears', () => wrestlingRepo.allYears())
  ipcMain.handle('wrestling:wrestler', (_e, id) => wrestlingRepo.getWrestlerDetail(id))
  ipcMain.handle('wrestling:wrestlerMatches', (_e, id, opts) =>
    wrestlingRepo.wrestlerMatches(id, opts ?? {})
  )
  ipcMain.handle('wrestling:searchWrestlers', (_e, q) => wrestlingRepo.searchWrestlers(q))
  ipcMain.handle('wrestling:topRatedMatches', (_e, limit) =>
    wrestlingRepo.topRatedMatches(limit ?? 50)
  )
  ipcMain.handle('wrestling:favorites', (_e, limit) => wrestlingRepo.favorites(limit ?? 20))
  ipcMain.handle('wrestling:resolveLinks', (_e, titles) => wrestlingRepo.resolveLinks(titles ?? []))
  ipcMain.handle('wrestling:rateMatch', (_e, matchId, stars) =>
    wrestlingRepo.rateMatch(matchId, stars)
  )
  ipcMain.handle('wrestling:setFavorite', (_e, kind, id, favorite) =>
    wrestlingRepo.setFavorite(kind, id, favorite)
  )
  // The collection half: per-event folder attach, straight into the generalized
  // scanner. There is no wrestling-specific file code.
  ipcMain.handle('wrestling:files', (_e, eventId) => ({
    localDir: scan.localDirFor(VIDEO_SCOPES.wrestling, eventId),
    files: wrestlingRepo.videosFor(eventId)
  }))
  ipcMain.handle('wrestling:attachFolder', (_e, eventId) =>
    scan.attachFolderIn(VIDEO_SCOPES.wrestling, eventId)
  )
  ipcMain.handle('wrestling:rescan', (_e, eventId) =>
    scan.rescanIn(VIDEO_SCOPES.wrestling, eventId)
  )
  ipcMain.handle('wrestling:detach', (_e, eventId) =>
    scan.detachIn(VIDEO_SCOPES.wrestling, eventId)
  )
  ipcMain.handle('wrestling:looseMatches', () => wrestlingRepo.looseMatches())
  ipcMain.handle('wrestling:addLooseMatch', (_e, input) => looseMatch.pickAndCreate(input))
  ipcMain.handle('wrestling:updateLooseMatch', (_e, id, input) =>
    wrestlingRepo.updateLooseMatch(id, input)
  )
  ipcMain.handle('wrestling:removeLooseMatch', (_e, id) => wrestlingRepo.removeLooseMatch(id))
  ipcMain.handle('wrestling:recentlyAdded', () => wrestlingRepo.recentlyAdded())
  // ---- wrestling clip shelf ----
  ipcMain.handle('wrestling:clips', (_e, filter) => wrestlingClips.list(filter ?? {}))
  ipcMain.handle('wrestling:clipsFor', (_e, kind, id) => wrestlingClips.forEntity(kind, id))
  ipcMain.handle('wrestling:recentClips', (_e, limit) => wrestlingClips.recent(limit))
  ipcMain.handle('wrestling:saveClip', (_e, input) => wrestlingClips.save(input))
  ipcMain.handle('wrestling:removeClip', (_e, id) => wrestlingClips.remove(id))
  ipcMain.handle('wrestling:setClipFavorite', (_e, id, favorite) =>
    wrestlingClipRepo.setFavorite(id, favorite)
  )
  ipcMain.handle('wrestling:clipTags', () => wrestlingClipRepo.allTags())
  ipcMain.handle('wrestling:clipTargets', (_e, query) => wrestlingClipRepo.linkTargets(query ?? ''))
  ipcMain.handle('wrestling:pickClipFile', () => wrestlingClips.pickFile())
  ipcMain.handle('wrestling:openClip', (_e, id) => wrestlingClips.open(id))
  ipcMain.handle('wrestling:startImport', (_e, opts) => wrestlingImport.start(opts ?? {}))
  ipcMain.handle('wrestling:importStatus', () => wrestlingImport.getStatus())
  ipcMain.handle('wrestling:cancelImport', () => wrestlingImport.cancel())

  // ---- football (local archive + current snapshots + private journal) ----
  // Every long operation goes through the one footballSync singleton and is
  // polled. FotMob is stored/opened only as a validated user-pasted link.
  ipcMain.handle('football:overview', () => footballRepo.overview())
  ipcMain.handle('football:competitions', () => footballRepo.listCompetitions())
  ipcMain.handle('football:competitionLogos', () => footballRepo.competitionLogos())
  ipcMain.handle('football:competition', (_e, key) => footballRepo.getCompetition(key))
  ipcMain.handle('football:seasons', (_e, key) => footballRepo.listSeasons(key))
  ipcMain.handle('football:season', (_e, id) => footballRepo.getSeason(id))
  ipcMain.handle('football:teams', (_e, filter) => footballRepo.listTeams(filter ?? {}))
  ipcMain.handle('football:team', (_e, id) => footballRepo.getTeam(id))
  ipcMain.handle('football:people', (_e, filter) => footballRepo.listPeople(filter ?? {}))
  ipcMain.handle('football:person', (_e, id) => footballRepo.getPerson(id))
  ipcMain.handle('football:matches', (_e, filter) => footballRepo.listMatches(filter ?? {}))
  ipcMain.handle('football:match', (_e, id) => footballRepo.getMatch(id))
  ipcMain.handle('football:clubSeason', (_e, teamId, seasonKey) => footballRepo.clubSeason(teamId, seasonKey))
  ipcMain.handle('football:current', (_e, key, from, to) =>
    footballRepo.currentSnapshot(key, from, to)
  )
  ipcMain.handle('football:search', (_e, query) => footballRepo.search(query))
  ipcMain.handle('football:setFavorite', (_e, kind, entityId, favorite) =>
    footballRepo.setFavorite(kind, entityId, favorite)
  )
  ipcMain.handle('football:saveJournal', (_e, matchId, input) =>
    footballRepo.saveJournal(matchId, input)
  )
  ipcMain.handle('football:updateJournal', (_e, matchId, patch) => footballRepo.updateJournal(matchId, patch))
  ipcMain.handle('football:media', (_e, filter) => footballRepo.listMedia(filter ?? {}))
  ipcMain.handle('football:mediaFor', (_e, kind, entityId) =>
    footballRepo.mediaForEntity(kind, entityId)
  )
  ipcMain.handle('football:saveMedia', (_e, input) => footballRepo.saveMedia(input))
  ipcMain.handle('football:removeMedia', (_e, id) => footballRepo.removeMedia(id))
  ipcMain.handle('football:pickMediaFile', () => footballMedia.pickFile())
  ipcMain.handle('football:openMedia', (_e, localPath) => footballMedia.openLocal(localPath))
  ipcMain.handle('football:externalLinks', (_e, kind, entityId) =>
    footballRepo.listExternalLinks(kind, entityId)
  )
  ipcMain.handle('football:saveExternalLink', (_e, input) =>
    footballRepo.saveExternalLink(input)
  )
  ipcMain.handle('football:removeExternalLink', (_e, id) =>
    footballRepo.removeExternalLink(id)
  )
  ipcMain.handle('football:openExternalLink', (_e, provider, url) =>
    footballMedia.openExternal(provider, url)
  )
  ipcMain.handle('football:syncOverview', () => footballSync.getOverview())
  ipcMain.handle('football:startSync', (_e, request) => footballSync.start(request))
  ipcMain.handle('football:syncStatus', () => footballSync.getStatus())
  ipcMain.handle('football:pauseSync', () => footballSync.pause())
  ipcMain.handle('football:resumeSync', () => footballSync.resume())
  ipcMain.handle('football:cancelSync', () => footballSync.cancel())
  ipcMain.handle('football:resolveConflict', (_e, id, resolution) =>
    footballRepo.resolveConflict(id, resolution)
  )
  ipcMain.handle('football:repairIdentities', () => footballSync.repairIdentities())

  // ---- player (remote transport: thumbbar + pop-out widget) ----
  ipcMain.handle('player:publishState', (_e, snapshot) => playerBridge.publishState(snapshot))
  ipcMain.handle('player:getState', () => playerBridge.getState())
  ipcMain.handle('player:command', (_e, cmd) => playerBridge.dispatchCommand(cmd))
  ipcMain.handle('player:showMain', () => playerBridge.activateMainWindow())
  ipcMain.handle('player:openWidget', () => widget.openWidget(playerBridge.getState))
  ipcMain.handle('player:closeWidget', () => widget.closeWidget())

  // ---- app (system browser for external links + text-file picker) ----
  ipcMain.handle('app:openExternal', (_e, url) => {
    if (!/^https?:\/\//i.test(String(url))) throw new Error('Only http(s) links can be opened')
    return shell.openExternal(String(url))
  })
  // Applies the UI scale live to every window. Persisting it is the caller's
  // job (settings:set 'ui.scale'); index.ts re-applies the stored value on load.
  ipcMain.handle('app:pendingOpen', () => openFile.takePending())
  // Navigation parked by the native Tools menu. Same returns-AND-clears
  // contract as pendingOpen, and drained by the same poll in OpenFileHandler —
  // a menu item cannot push to the renderer (tests/pushBridge.test.ts).
  ipcMain.handle('app:pendingRoute', () => appMenu.takePendingRoute())
  ipcMain.handle('app:startupNotices', () => startupMaintenance.takeStartupNotices())
  ipcMain.handle('app:about', () => ({
    version: app.getVersion(),
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
    platform: process.platform,
    arch: process.arch,
    dataFolder: app.getPath('userData'),
    logFolder: logFile.logDir()
  }))
  ipcMain.handle('app:setUiScale', (_e, scale) => {
    const factor = clampUiScale(Number(scale))
    // The pop-out player widget is excluded from UI zoom (and the menu bar
    // below): its 320x64 pill is fixed-size, so scaling would clip it.
    for (const win of BrowserWindow.getAllWindows())
      if (win !== widget.getWidgetWindow()) win.webContents.setZoomFactor(factor)
    return factor
  })
  // Ctrl+wheel UI zoom (App.tsx global listener): steps the SAME persisted
  // ui.scale the Settings pills write — applied live AND persisted here, so
  // the two controls can't drift and the zoom survives a restart.
  ipcMain.handle('app:bumpUiScale', (_e, direction) => {
    const cur = parseUiScale(settingsRepo.get('ui.scale'))
    const next = clampUiScale(Math.round((cur + (Number(direction) > 0 ? 0.1 : -0.1)) * 100) / 100)
    for (const win of BrowserWindow.getAllWindows())
      if (win !== widget.getWidgetWindow()) win.webContents.setZoomFactor(next)
    settingsRepo.set('ui.scale', String(next))
    return next
  })
  // Native menu bar (File/Edit/View…), hidden by default — the menu object
  // stays the application menu either way, so its accelerators (Ctrl+R, F11,
  // Ctrl+Shift+I, Ctrl+= / Ctrl+-) keep working while the bar is invisible.
  // Persisting ui.menuBar is the caller's job (the setUiScale contract).
  ipcMain.handle('app:setMenuBarVisible', (_e, visible) => {
    for (const win of BrowserWindow.getAllWindows())
      if (win !== widget.getWidgetWindow()) win.setMenuBarVisibility(!!visible)
  })

  // ---- settings ----
  ipcMain.handle('settings:all', () => secretStorage.settingsForRenderer())
  ipcMain.handle('settings:secretStorage', () => secretStorage.secretStorageState())
  ipcMain.handle('settings:set', (_e, key: string, value: string) =>
    isSecretSettingKey(key) ? secretStorage.setSecret(key, value) : settingsRepo.set(key, value)
  )
  ipcMain.handle('settings:testKey', (_e, key: string) => {
    if (!isTestableKey(key)) throw new Error(`Not a testable key: ${key}`)
    return keyTest.testKey(key)
  })

  // ---- files ----
  ipcMain.handle('files:pickImage', () => files.pickImage())
  ipcMain.handle('files:resolveUrl', (_e, relPath) => files.resolveUrl(relPath))
  ipcMain.handle('files:saveBytes', (_e, bytes, ext, subdir) =>
    files.saveMediaBytes(bytes, ext, subdir)
  )
  ipcMain.handle('files:chooseFolder', (e, title: string, defaultPath?: string) =>
    files.chooseFolder(BrowserWindow.fromWebContents(e.sender), title, defaultPath)
  )
  ipcMain.handle('files:folderStatus', (_e, path: string) => files.folderStatus(path))
  ipcMain.handle('files:saveImageAs', (_e, bytes, defaultName) =>
    files.saveImageAs(BrowserWindow.fromWebContents(_e.sender), bytes, defaultName)
  )
}
