import type {
  WrestlingEventFilter,
  CreditRole,
  ImageKind,
  PictureGalleryFilter,
  ImageOverrideKind,
  JpFeedRequest,
  JpQuizScope,
  ListKind,
  MediaListFilter,
  MediaType,
  MusicBrowseScope,
  MusicTrackBrowseFilter,
  MusicTrackBrowseSort,
  QuizKind,
  QuoteFilter,
  QuizAvailabilityRequest,
  QuizSongFilter,
  ThemeSongFilter,
  WallpaperSource
} from '@shared/types'

// Central registry of every React Query key in the app.
//
// TanStack Query matches invalidations by key PREFIX: invalidating qk.media.all
// (['media']) also refetches qk.media.detail(42) (['media', 'detail', 42]) and
// the home-page key (['media', { … }]). So each group's `all` key MUST remain a
// prefix of every specific key in that group — reshape them together or not at
// all.

// People / companies / characters share one key shape ([ns], [ns, 'get', id],
// [ns, 'list', …]). EntityListView picks the namespace at runtime, so the shared
// part is a factory keyed by the namespace string.
export type EntityNamespace = 'people' | 'companies' | 'characters'

const entity = (ns: EntityNamespace) => ({
  all: [ns] as const,
  get: (id: number) => [ns, 'get', id] as const,
  list: (search: string, role: CreditRole | null, mediaType: MediaType | MediaType[] | null) =>
    [ns, 'list', search, role, mediaType] as const
})

export const qk = {
  vnExplore: {
    all: ['vnExplore'] as const,
    edition: (id: number) => ['vnExplore', 'edition', id] as const
  },
  vnCapture: {
    all: ['vnCapture'] as const,
    list: (id: number) => ['vnCapture', 'list', id] as const,
    get: (mediaId: number, id: number) => ['vnCapture', 'get', mediaId, id] as const
  },
  journeys: {
    all: ['journeys'] as const,
    list: ['journeys', 'list'] as const,
    detail: (id: number) => ['journeys', 'detail', id] as const,
    targets: (kind: string, search: string) => ['journeys', 'targets', kind, search] as const
  },
  vnReading: {
    all: ['vnReading'] as const,
    overview: (id: number) => ['vnReading', 'overview', id] as const,
    notes: (id: number, page: number) => ['vnReading', 'notes', id, page] as const
  },
  // Hardcover's edition list for a book: a network read, deliberately outside
  // the ['media'] prefix so library mutations never refetch it.
  books: {
    all: ['books'] as const,
    editions: (mediaId: number) => ['books', 'editions', mediaId] as const
  },
  media: {
    all: ['media'] as const,
    lists: ['media', 'list'] as const,
    list: (filter: MediaListFilter) => ['media', 'list', filter] as const,
    detail: (mediaId: number) => ['media', 'detail', mediaId] as const,
    home: (mediaType: MediaType) => ['media', { mediaType, home: true }] as const,
    homeOverview: ['media', 'homeOverview'] as const,
    seasonalAnime: (year: number, includeUnknown: boolean) =>
      ['media', 'seasonalAnime', year, includeUnknown] as const,
    // Under the ['media'] prefix on purpose: every media mutation invalidates it.
    timeStats: ['media', 'timeStats'] as const,
    timeStatsType: (mediaType: string) => ['media', 'timeStatsType', mediaType] as const,
    libraryInsights: ['media', 'libraryInsights'] as const,
    creditTime: ['media', 'creditTime'] as const,
    // Same rationale — logging an episode should refresh the roadmap milestones.
    jpMilestones: ['media', 'jpMilestones'] as const,
    resumePoints: ['media', 'resumePoints'] as const,
    activityHeatmap: ['media', 'activityHeatmap'] as const,
    // Under ['media'] on purpose: ticking an episode logs media progress, so the
    // detail page's own invalidation has to reach the season grid too.
    tvSeasons: (mediaId: number) => ['media', 'tvSeasons', mediaId] as const,
    // The user's chosen edition of a book (book_edition) — personal state that
    // a media mutation may change (choosing one rewrites the page total).
    bookEdition: (mediaId: number) => ['media', 'bookEdition', mediaId] as const,
    // Under ['media'] so a Kindle import's media invalidation refreshes it.
    kindleReading: (mediaId: number) => ['media', 'kindleReading', mediaId] as const
  },
  mediaCounts: {
    all: ['media-counts'] as const,
    byType: (mediaType: MediaType) => ['media-counts', mediaType] as const,
    facets: (mediaType: MediaType) => ['media-counts', 'facets', mediaType] as const
  },
  lists: {
    all: ['lists'] as const,
    index: (kind: ListKind | null) => ['lists', kind] as const,
    detail: (listId: number) => ['lists', 'detail', listId] as const,
    forEntity: (kind: ListKind, entityId: number) => ['lists', 'forEntity', kind, entityId] as const
  },
  kindle: {
    all: ['kindle'] as const,
    status: ['kindle', 'status'] as const,
    madeBooks: ['kindle', 'madeBooks'] as const,
    sendStatus: ['kindle', 'sendStatus'] as const,
    unfinishedSends: ['kindle', 'unfinishedSends'] as const,
    // The preview reads the device, so it is keyed by what is being sent.
    sendPreview: (keys: string) => ['kindle', 'sendPreview', keys] as const,
    preview: (scanId: string) => ['kindle', 'preview', scanId] as const
  },
  quotes: {
    all: ['quotes'] as const,
    list: (filter: QuoteFilter) => ['quotes', 'list', filter] as const
  },
  // Outside the quotes group on purpose: readings depend only on the text, so
  // saving or favoriting a quote must not re-tokenize every Japanese line.
  quoteFurigana: (text: string) => ['quoteFurigana', text] as const,
  tierLists: {
    all: ['tierLists'] as const,
    index: (kind: ListKind | null) => ['tierLists', kind] as const,
    detail: (listId: number) => ['tierLists', 'detail', listId] as const
  },
  checklist: {
    all: ['checklist'] as const,
    // null = today, whatever day main says that is.
    status: (day: string | null) => ['checklist', 'status', day ?? 'today'] as const
  },
  entity,
  people: {
    ...entity('people'),
    homeTop: ['people', 'homeTop'] as const,
    credits: (personId: number) => ['people', 'credits', personId] as const,
    costars: (personId: number) => ['people', 'costars', personId] as const,
    directory: (query: import('@shared/types').PersonDirectoryQuery) =>
      ['people', 'directory', query] as const
  },
  companies: {
    ...entity('companies'),
    homeTop: ['companies', 'homeTop'] as const,
    directory: (query: import('@shared/types').CompanyDirectoryQuery) =>
      ['companies', 'directory', query] as const,
    media: (companyId: number) => ['companies', 'media', companyId] as const,
    collaborators: (companyId: number) => ['companies', 'collaborators', companyId] as const
  },
  characters: {
    ...entity('characters'),
    roles: (characterId: number) => ['characters', 'roles', characterId] as const
  },
  tags: {
    all: ['tags'] as const,
    withCounts: ['tags', 'withCounts'] as const,
    get: (id: number) => ['tags', 'get', id] as const,
    media: (id: number) => ['tags', 'media', id] as const
  },
  settings: {
    all: ['settings'] as const,
    values: ['settings', 'values'] as const,
    secretStorage: ['settings', 'secretStorage'] as const
  },
  storage: {
    // Settings → Folders: the pictures/media roots and a running move.
    all: ['storage'] as const,
    paths: ['storage', 'paths'] as const,
    status: ['storage', 'status'] as const,
    // Measured on request only (enabled: false + refetch), never on mount.
    usage: ['storage', 'usage'] as const,
    compactPending: ['storage', 'compactPending'] as const
  },
  backup: {
    // Settings → Backup & about. Status polls while a backup or restore runs.
    all: ['backup'] as const,
    estimate: ['backup', 'estimate'] as const,
    status: ['backup', 'status'] as const,
    safetyCopies: ['backup', 'safetyCopies'] as const
  },
  libraryExport: {
    all: ['libraryExport'] as const,
    preview: (options: import('@shared/types').LibraryExportOptions) =>
      ['libraryExport', 'preview', options] as const,
    status: ['libraryExport', 'status'] as const
  },
  quiz: {
    all: ['quiz'] as const,
    availability: (request: QuizAvailabilityRequest) => ['quiz', 'availability', request] as const,
    footballAvailability: () => ['quiz', 'footballAvailability'] as const,
    challengePool: (request: import('@shared/types').QuizChallengeRequest) =>
      ['quiz', 'challengePool', request] as const,
    songPool: (filter: QuizSongFilter) => ['quiz', 'songPool', filter] as const,
    castPool: (filter: import('@shared/types').QuizLibFilter) =>
      ['quiz', 'castPool', filter] as const,
    synopsisPool: (filter: import('@shared/types').QuizSynopsisFilter) =>
      ['quiz', 'synopsisPool', filter] as const,
    history: (kind: QuizKind, playMode: 'solo' | 'party' = 'solo') =>
      ['quiz', 'history', kind, playMode] as const,
    // A longer window of the same history (under the history(kind) prefix so
    // one invalidation refreshes both).
    historyAll: (kind: QuizKind, playMode: 'solo' | 'party' = 'solo') =>
      ['quiz', 'history', kind, playMode, 'all'] as const
  },
  themes: {
    // Anime OP/ED library (/anime/songs). Hearting a song invalidates the `all`
    // prefix: `favorite` is denormalized into every row-returning query here and
    // into the anime detail page's theme rows.
    all: ['themes'] as const,
    list: (filter: ThemeSongFilter) => ['themes', 'list', filter] as const,
    counts: ['themes', 'counts'] as const,
    favorite: (themeId: number) => ['themes', 'favorite', themeId] as const,
    videos: (themeId: number) => ['themes', 'videos', themeId] as const,
    videoJob: (videoId: number) => ['themes', 'videoJob', videoId] as const
  },
  torrents: {
    // Jackett searches only — results are ephemeral, nothing invalidates this
    // group. `status` is the poll key while a fan-out job is running.
    all: ['torrents'] as const,
    status: (jobId: string) => ['torrents', 'status', jobId] as const
  },
  franchise: {
    // Curated franchise pages: the art cache map + its download poll. The
    // canon itself is bundled data (@shared/franchises) — no query needed.
    all: ['franchise'] as const,
    artMap: (id: string) => ['franchise', 'artMap', id] as const,
    heroMap: ['franchise', 'heroMap'] as const,
    artStatus: ['franchise', 'artStatus'] as const
  },
  pictures: {
    // Wallpapers + fan art per media item, plus the Browse dialog's searches.
    all: ['pictures'] as const,
    list: (mediaId: number, kind: ImageKind) => ['pictures', 'list', mediaId, kind] as const,
    // Prefix of list() — invalidates BOTH kinds for one item, which the
    // background/slideshow toggles need (flagging a wallpaper clears a marker
    // that may be sitting on a fan-art tile).
    lists: (mediaId: number) => ['pictures', 'list', mediaId] as const,
    // mediaId null = the gallery's Unsorted bucket.
    sources: (mediaId: number | null, kind: ImageKind) =>
      ['pictures', 'sources', mediaId, kind] as const,
    // minSize: the "find a larger version" search's Wallhaven floor.
    search: (
      mediaId: number | null,
      source: WallpaperSource,
      q: string,
      page: number,
      minSize: { width: number; height: number } | null = null
    ) => ['pictures', 'search', mediaId, source, q, page, minSize] as const,
    // The Pictures gallery. Its own actions invalidate the whole `all` prefix
    // (favorite, tag and album state ride on every image row); the Browse
    // dialog invalidates only galleryAll, so it never refetches its searches.
    galleryAll: ['pictures', 'gallery'] as const,
    gallery: (filter: PictureGalleryFilter) => ['pictures', 'gallery', filter] as const,
    albums: ['pictures', 'albums'] as const,
    album: (albumId: number) => ['pictures', 'albums', albumId] as const,
    tags: ['pictures', 'tags'] as const,
    homePick: ['pictures', 'homePick'] as const,
    slideshowSource: ['pictures', 'slideshowSource'] as const,
    // Size and format for the Lightbox caption.
    fileInfo: (imageId: number) => ['pictures', 'fileInfo', imageId] as const
  },
  images: {
    // Hand-picked cover/photo lock state per entity (ImagePickerDialog).
    all: ['images'] as const,
    override: (kind: ImageOverrideKind, id: number) => ['images', 'override', kind, id] as const
  },
  manga: {
    // Local manga reader: attached chapters + page lists + mokuro OCR.
    all: ['manga'] as const,
    chapters: (mediaId: number) => ['manga', 'chapters', mediaId] as const,
    pages: (chapterId: number) => ['manga', 'pages', chapterId] as const,
    // One EPUB spine document's raw XHTML (fetched from navimg://, immutable).
    bookDoc: (chapterId: number, page: number) => ['manga', 'bookDoc', chapterId, page] as const,
    // A .cbz/.epub opened from outside the library ("open with"), keyed by its
    // session token rather than a chapter id.
    adhocPages: (token: string) => ['manga', 'adhocPages', token] as const,
    ocrStatus: (chapterId: number) => ['manga', 'ocrStatus', chapterId] as const,
    ocrPage: (chapterId: number, pageIndex: number) =>
      ['manga', 'ocrPage', chapterId, pageIndex] as const,
    // The in-app mokuro run poll + per-chapter sidecar presence. Both live
    // under the ['manga'] prefix on purpose: MangaChaptersSection's refresh()
    // invalidates qk.manga.all, which kicks these too.
    ocrRunStatus: ['manga', 'ocrRunStatus'] as const,
    ocrOverview: (mediaId: number) => ['manga', 'ocrOverview', mediaId] as const
  },
  video: {
    // Linked local videos and their manual watched marks.
    all: ['video'] as const,
    library: (mediaId: number) => ['video', 'library', mediaId] as const,
    linked: (mediaType: string) => ['video', 'linked', mediaType] as const,
    scanStatus: ['video', 'scanStatus'] as const,
    // The in-app player's source for one /watch/:kind/:id route.
    source: (kind: string, id: number) => ['video', 'source', kind, id] as const,
    // An embedded track extracted on demand, then its parsed cues by URL.
    subtitleTrack: (kind: string, id: number, trackId: string) =>
      ['video', 'subtitleTrack', kind, id, trackId] as const,
    cues: (url: string) => ['video', 'cues', url] as const
  },
  episodeFavorites: {
    // Hearted episode numbers, shown only on the title's Episodes tab.
    all: ['episodeFavorites'] as const,
    forMedia: (mediaId: number) => ['episodeFavorites', mediaId] as const
  },
  japanese: {
    all: ['japanese'] as const,
    // "You may be confusing X with Y" (stats page) — under the ['japanese']
    // prefix so reviews/card edits invalidate it.
    confusables: ['japanese', 'confusables'] as const,
    // The i+1 sentence feed; main caches by knowledge fingerprint, the page
    // pins staleTime so mining mid-session never triggers a rebuild.
    feed: (req: JpFeedRequest) => ['japanese', 'feed', req] as const,
    courses: ['japanese', 'courses'] as const,
    // The JLPT ladder on the roadmap. Under the ['japanese'] prefix so a review
    // session's invalidation moves the level bars too.
    jlptLadder: ['japanese', 'jlptLadder'] as const,
    // Mining page: the flattened vocab-lesson list + ensured inbox target.
    mineTargets: ['japanese', 'mineTargets'] as const,
    course: (id: number) => ['japanese', 'course', id] as const,
    lesson: (id: number) => ['japanese', 'lesson', id] as const,
    roadmap: ['japanese', 'roadmap'] as const,
    cardsForFronts: (fronts: string) => ['japanese', 'cardsForFronts', fronts] as const,
    grammarIndex: ['japanese', 'grammarIndex'] as const,
    builtInStatus: ['japanese', 'builtInStatus'] as const,
    builtInHeldBack: ['japanese', 'builtInHeldBack'] as const,
    voiceInfo: ['japanese', 'voiceInfo'] as const,
    leeches: ['japanese', 'leeches'] as const,
    stats: ['japanese', 'stats'] as const,
    statsDetail: ['japanese', 'statsDetail'] as const,
    tutorDays: ['japanese', 'tutorDays'] as const,
    tutorErrors: ['japanese', 'tutorErrors'] as const,
    quizPool: (scope: JpQuizScope) => ['japanese', 'quizPool', scope] as const,
    lessonQuizPool: (lessonId: number) => ['japanese', 'lessonQuizPool', lessonId] as const,
    prepDeckStatus: ['japanese', 'prepDeckStatus'] as const,
    coreDeckStatus: ['japanese', 'coreDeckStatus'] as const,
    kanjiDeckStatus: ['japanese', 'kanjiDeckStatus'] as const,
    // A graded passage's words, tiered against the decks (keyed by the frozen passage key,
    // never by the text).
    passageWords: (key: string) => ['japanese', 'passageWords', key] as const,
    // Comprehension. No key for analyzeText: its argument is up to 200KB of
    // pasted text and must never become a cache key — it runs as a plain await.
    coverage: (mediaId: number) => ['japanese', 'coverage', mediaId] as const,
    coverageList: ['japanese', 'coverageList'] as const,
    coverageScanStatus: ['japanese', 'coverageScanStatus'] as const,
    // Manga reader mining: tokenized OCR block text + already-mined word check.
    tokens: (text: string) => ['japanese', 'tokens', text] as const,
    minedFronts: (fronts: string[]) => ['japanese', 'minedFronts', fronts] as const
  },
  english: {
    // English dictionary (/english). Saving/removing a word invalidates the
    // `all` prefix; lookups are keyed by query like qk.dict.lookup.
    all: ['english'] as const,
    lookup: (query: string) => ['english', 'lookup', query] as const,
    words: (search: string) => ['english', 'words', search] as const,
    // Installed offline dictionary (WordNet). Import/remove invalidate the
    // `all` prefix, which also drops cached lookups (results changed source).
    dictInfo: ['english', 'dictInfo'] as const,
    // Installed frequency pack (powers the vocab/spelling band sources).
    freqInfo: ['english', 'freqInfo'] as const,
    // SRS deck (/english/review): queue + the hub/review header stats.
    reviewQueue: ['english', 'reviewQueue'] as const,
    srsStats: ['english', 'srsStats'] as const,
    // Writing practice history (/english/writing).
    writings: ['english', 'writings'] as const,
    // Graded corrections tallied by category — drives the mechanics weighting.
    errorTally: ['english', 'errorTally'] as const,
    deck: ['english', 'deck'] as const,
    leeches: ['english', 'leeches'] as const
  },
  history: {
    // History section (/history): curated content resolved in main plus this
    // machine's marks, notes, links and files. Global search hits ride qk.search.
    all: ['history'] as const,
    overview: ['history', 'overview'] as const,
    decade: (start: number) => ['history', 'decade', start] as const,
    year: (year: number) => ['history', 'year', year] as const,
    quizCounts: (scope: string) => ['history', 'quizCounts', scope] as const,
    article: (ref: string) => ['history', 'article', ref] as const,
    sources: ['history', 'sources'] as const,
    source: (id: string) => ['history', 'source', id] as const,
    notes: (kind: string) => ['history', 'notes', kind] as const,
    requests: ['history', 'requests'] as const,
    userEntities: ['history', 'userEntities'] as const,
    userEntity: (id: string) => ['history', 'userEntity', id] as const,
    backlinks: (mediaId: number) => ['history', 'backlinks', mediaId] as const,
    imageStatus: ['history', 'imageStatus'] as const,
    borders: ['history', 'borders'] as const,
    bordersAncient: ['history', 'borders', 'ancient'] as const,
    mapPins: ['history', 'mapPins'] as const,
    mapPolities: ['history', 'mapPolities'] as const,
    themes: ['history', 'themes'] as const,
    browse: ['history', 'browse'] as const,
    onThisDay: (monthDay: string) => ['history', 'onThisDay', monthDay] as const,
    archiveJobs: ['history', 'archiveJobs'] as const,
    search: (q: string) => ['history', 'search', q] as const
  },
  programming: {
    // Programming learn section (/programming): lesson completion only — the
    // course/cheatsheet content is code, never fetched.
    all: ['programming'] as const,
    progress: ['programming', 'progress'] as const,
    attempts: ['programming', 'attempts'] as const,
    cliMisses: ['programming', 'cliMisses'] as const,
    solves: ['programming', 'solves'] as const,
    sqlExpected: (key: string) => ['programming', 'sqlExpected', key] as const
  },
  dict: {
    // Offline dictionaries. Import/delete invalidate the `all` prefix, which also
    // drops cached lookups (definitions changed).
    all: ['dict'] as const,
    list: ['dict', 'list'] as const,
    lookup: (query: string) => ['dict', 'lookup', query] as const,
    kanji: (text: string) => ['dict', 'kanji', text] as const,
    tagInfo: ['dict', 'tagInfo'] as const,
    importStatus: ['dict', 'importStatus'] as const,
    starterStatus: ['dict', 'starterStatus'] as const,
    // Example sentences + stroke order live under `dict` on purpose: installing
    // or removing a pack invalidates the prefix and drops their caches too.
    sentences: (term: string) => ['dict', 'sentences', term] as const,
    sentenceBank: ['dict', 'sentenceBank'] as const,
    strokes: (char: string) => ['dict', 'strokes', char] as const,
    strokeSet: ['dict', 'strokeSet'] as const,
    // KRADFILE components. kanjiByComponents callers pass a SORTED copy of the
    // parts array or every toggle-order permutation caches separately.
    kradSet: ['dict', 'kradSet'] as const,
    kradComponents: ['dict', 'kradComponents'] as const,
    kanjiByComponents: (parts: string[]) => ['dict', 'kanjiByComponents', parts] as const,
    // Grammar library (hanabira N5-N1 points).
    grammarBank: ['dict', 'grammarBank'] as const,
    grammarList: ['dict', 'grammarList'] as const,
    grammarPoint: (id: number) => ['dict', 'grammarPoint', id] as const,
    // Audio packs.
    sentenceAudioBank: ['dict', 'sentenceAudioBank'] as const,
    pairSet: ['dict', 'pairSet'] as const,
    minimalPairs: ['dict', 'minimalPairs'] as const,
    // Visually-similar kanji chips (kradfile × KANJIDIC, computed on demand).
    similar: (char: string) => ['dict', 'similar', char] as const,
    imeCandidates: (kana: string) => ['dict', 'imeCandidates', kana] as const
  },
  music: {
    personalAlbum: (id: number) => ['music', 'personalAlbum', id] as const,
    personalTrack: (id: number) => ['music', 'personalTrack', id] as const,
    personalTags: ['music', 'personalTags'] as const,
    smart: ['music', 'smart'] as const,
    smartPreview: (rules: import('@shared/types').MusicSmartRules, page: number) => ['music', 'smartPreview', rules, page] as const,
    // Local music library. Mutations (scan, like, playlist edits) invalidate
    // the `all` prefix; the polled statuses sit under it too but refetch on
    // their own intervals while something runs.
    all: ['music'] as const,
    // Music linked to titles and wrestlers. Under the `music` prefix on purpose:
    // a scan (re-attach), a like or a tag edit refreshes the linked rows too.
    // Link mutations invalidate `links.all`.
    links: {
      all: ['music', 'links'] as const,
      owner: (owner: import('@shared/types').MusicLinkOwner) =>
        ['music', 'links', 'owner', 'mediaId' in owner ? 'media' : 'wrestler',
          'mediaId' in owner ? owner.mediaId : owner.wrestlerId] as const,
      franchise: (mediaIds: number[]) => ['music', 'links', 'franchise', mediaIds] as const,
      labels: ['music', 'links', 'labels'] as const,
      search: (query: string) => ['music', 'links', 'search', query] as const,
      browse: ['music', 'links', 'browse'] as const,
      usages: (target: import('@shared/types').MusicLinkTarget) =>
        ['music', 'links', 'usages', 'trackId' in target ? 'track' : 'album',
          'trackId' in target ? target.trackId : target.albumId] as const,
      owners: (query: string) => ['music', 'links', 'owners', query] as const
    },
    artists: (search: string) => ['music', 'artists', search] as const,
    albums: (search: string, scope: MusicBrowseScope = {}) =>
      ['music', 'albums', search, scope.genre ?? null, scope.decade ?? null] as const,
    genres: ['music', 'genres'] as const,
    decades: ['music', 'decades'] as const,
    lyrics: (trackId: number) => ['music', 'lyrics', trackId] as const,
    artist: (id: number) => ['music', 'artist', id] as const,
    artistTracks: (id: number) => ['music', 'artistTracks', id] as const,
    album: (id: number) => ['music', 'album', id] as const,
    tracks: (filter: { search?: string; likedOnly?: boolean }) =>
      ['music', 'tracks', filter] as const,
    trackPage: (sort: MusicTrackBrowseSort, filter: MusicTrackBrowseFilter, scope: MusicBrowseScope = {}) =>
      ['music', 'trackPage', sort, filter, scope.genre ?? null, scope.decade ?? null] as const,
    trackLead: ['music', 'trackLead'] as const,
    search: (q: string) => ['music', 'search', q] as const,
    lyricsSearch: (q: string) => ['music', 'lyricsSearch', q] as const,
    playlists: ['music', 'playlists'] as const,
    playlist: (id: number) => ['music', 'playlist', id] as const,
    playlistsForTracks: (trackIds: number[]) => ['music', 'playlistsForTracks', trackIds] as const,
    recent: (limit: number) => ['music', 'recent', limit] as const,
    statsDetail: (days: number | null) => ['music', 'statsDetail', days] as const,
    statsDetailAll: ['music', 'statsDetail'] as const, // prefix, for invalidation
    stats: ['music', 'stats'] as const,
    scanStatus: ['music', 'scanStatus'] as const,
    downloadStatus: ['music', 'downloadStatus'] as const,
    spotifyAudioSearch: (query: string) => ['music', 'spotifyAudioSearch', query] as const,
    spotifyDetect: ['music', 'spotifyDetect'] as const,
    spotifyInspectionStatus: ['music', 'spotifyInspectionStatus'] as const,
    spotifyQueue: ['music', 'spotifyQueue'] as const,
    spotifyEntityState: (kind: 'artist' | 'album', id: number) =>
      ['music', 'spotifyEntityState', kind, id] as const,
    artStatus: ['music', 'artStatus'] as const,
    lyricsStatus: ['music', 'lyricsStatus'] as const
  },
  wrestling: {
    // Wiki + personal layer. Ratings/favorites are denormalized into every
    // row-returning query, so mutations invalidate the `all` prefix — the
    // music posture.
    all: ['wrestling'] as const,
    overview: ['wrestling', 'overview'] as const,
    events: (filter: WrestlingEventFilter) => ['wrestling', 'events', filter] as const,
    event: (id: number) => ['wrestling', 'event', id] as const,
    matchLocation: (id: number) => ['wrestling', 'matchLocation', id] as const,
    chronology: (id: number) => ['wrestling', 'chronology', id] as const,
    yearCounts: (promotion: string) => ['wrestling', 'yearCounts', promotion] as const,
    allYears: ['wrestling', 'allYears'] as const,
    wrestler: (id: number) => ['wrestling', 'wrestler', id] as const,
    wrestlerMatches: (id: number) => ['wrestling', 'wrestlerMatches', id] as const,
    searchWrestlers: (q: string) => ['wrestling', 'searchWrestlers', q] as const,
    topRated: (limit: number) => ['wrestling', 'topRated', limit] as const,
    favorites: (limit: number) => ['wrestling', 'favorites', limit] as const,
    // Callers pass a SORTED title list or every ordering caches separately.
    links: (titles: string[]) => ['wrestling', 'links', titles] as const,
    files: (eventId: number) => ['wrestling', 'files', eventId] as const,
    loose: ['wrestling', 'loose'] as const,
    recent: ['wrestling', 'recent'] as const,
    clips: (filter: import('@shared/types').WrestlingClipFilter) =>
      ['wrestling', 'clips', filter] as const,
    clipsFor: (kind: import('@shared/types').WrestlingClipEntityKind, id: number | string) =>
      ['wrestling', 'clipsFor', kind, id] as const,
    recentClips: (limit: number) => ['wrestling', 'recentClips', limit] as const,
    clipTags: ['wrestling', 'clipTags'] as const,
    clipTargets: (q: string) => ['wrestling', 'clipTargets', q] as const,
    importStatus: ['wrestling', 'importStatus'] as const
  },
  football: {
    all: ['football'] as const,
    overview: ['football', 'overview'] as const,
    competitions: ['football', 'competitions'] as const,
    competitionLogos: ['football', 'competitionLogos'] as const,
    competition: (key: import('@shared/types').FootballCompetitionKey) =>
      ['football', 'competition', key] as const,
    competitionPending: (routeParam: string) =>
      ['football', 'competitionPending', routeParam] as const,
    seasons: (key?: import('@shared/types').FootballCompetitionKey | null) =>
      ['football', 'seasons', key ?? null] as const,
    season: (id: number) => ['football', 'season', id] as const,
    teams: (filter: import('@shared/types').FootballEntityFilter) =>
      ['football', 'teams', filter] as const,
    team: (id: number) => ['football', 'team', id] as const,
    people: (filter: import('@shared/types').FootballEntityFilter) =>
      ['football', 'people', filter] as const,
    person: (id: number) => ['football', 'person', id] as const,
    matches: (filter: import('@shared/types').FootballMatchFilter) =>
      ['football', 'matches', filter] as const,
    match: (id: number) => ['football', 'match', id] as const,
    clubSeason: (teamId: number, seasonKey: string) => ['football', 'clubSeason', teamId, seasonKey] as const,
    current: (
      key?: import('@shared/types').FootballCompetitionKey | null,
      from?: string | null,
      to?: string | null
    ) => ['football', 'current', key ?? null, from ?? null, to ?? null] as const,
    search: (query: string) => ['football', 'search', query] as const,
    media: (filter?: { kind?: string | null; search?: string | null }) =>
      ['football', 'media', filter ?? {}] as const,
    mediaFor: (kind: import('@shared/types').FootballEntityKind, id: number) =>
      ['football', 'mediaFor', kind, id] as const,
    sync: ['football', 'sync'] as const,
    syncStatus: ['football', 'syncStatus'] as const
  },
  update: {
    // In-app updater (Settings → Tools). Status polls while checking/downloading.
    all: ['update'] as const,
    status: ['update', 'status'] as const
  },
  app: {
    // Settings → Backup & about: versions and folders of the running build.
    all: ['app'] as const,
    about: ['app', 'about'] as const
  },
  games: {
    runs: (id: number) => ['games', 'runs', id] as const,
    runHistory: (id: number, runId: number | null, page: number) => ['games', 'runHistory', id, runId, page] as const,
    // Game/VN launcher + playtime tracking. sessionStatus polls while a
    // tracked session runs (useGameSession).
    all: ['games'] as const,
    sessionStatus: ['games', 'sessionStatus'] as const,
    overview: (mediaId: number) => ['games', 'overview', mediaId] as const,
    installed: ['games', 'installed'] as const,
    // Linked game files and emulators. Emulators sit inside the games group
    // so a session or link change refreshes every launcher surface at once.
    playOptions: (mediaId: number) => ['games', 'playOptions', mediaId] as const,
    emulators: ['games', 'emulators'] as const,
    emulatorIcon: (id: number) => ['games', 'emulatorIcon', id] as const,
    romScan: ['games', 'romScan'] as const,
    emulationStats: ['games', 'emulationStats'] as const,
    // GameBanana: the link is local. The lists and pages are network reads
    // and live in qk.gamebanana, outside this group, so a games-wide
    // invalidation (a session ending, a link change) never re-fetches them.
    modLink: (mediaId: number) => ['games', 'modLink', mediaId] as const,
    modTargets: (mediaId: number) => ['games', 'modTargets', mediaId] as const,
    modInstalled: (mediaId: number) => ['games', 'modInstalled', mediaId] as const,
    modJob: ['games', 'modJob'] as const
  },
  // GameBanana network reads (ModsSection). Only a user action fetches them:
  // nothing outside this group's own queries invalidates it.
  gamebanana: {
    all: ['gamebanana'] as const,
    modList: (gameId: number, sort: string) => ['gamebanana', 'modList', gameId, sort] as const,
    modDetail: (modId: number) => ['gamebanana', 'modDetail', modId] as const
  },
  achievements: {
    // Steam-emulator + RetroAchievements tracking. `watch` polls only while a
    // game session is running (useAchievementWatch).
    all: ['achievements'] as const,
    list: (mediaId: number) => ['achievements', 'list', mediaId] as const,
    watch: ['achievements', 'watch'] as const,
    overview: ['achievements', 'overview'] as const,
    recent: (limit: number) => ['achievements', 'recent', limit] as const,
    cardSummaries: ['achievements', 'cardSummaries'] as const,
    resolveSteam: (mediaId: number) => ['achievements', 'resolveSteam', mediaId] as const,
    resolveSteamLocal: (mediaId: number) =>
      ['achievements', 'resolveSteam', mediaId, 'local'] as const,
    goldberg: (mediaId: number) => ['achievements', 'goldberg', mediaId] as const,
    health: (mediaId: number) => ['achievements', 'health', mediaId] as const,
    raConsoles: ['achievements', 'raConsoles'] as const,
    raSearch: (query: string, consoleId: string) =>
      ['achievements', 'raSearch', query, consoleId] as const
  },
  gamesCatalog: {
    // The games catalog's install state (ImportDialog's catalog pill, /bulk).
    all: ['gamesCatalog'] as const,
    status: ['gamesCatalog', 'status'] as const
  },
  gameLinks: {
    // A game's catalog work / Bangumi subject (the Links panel) and the
    // searches that re-link it.
    all: ['gameLinks'] as const,
    get: (mediaId: number) => ['gameLinks', 'get', mediaId] as const,
    works: (query: string) => ['gameLinks', 'works', query] as const,
    bangumi: (query: string) => ['gameLinks', 'bangumi', query] as const
  },
  gameUpgrade: {
    // The "Upgrade games" run on /bulk; the dry-run plan is a plain await.
    all: ['gameUpgrade'] as const,
    status: ['gameUpgrade', 'status'] as const
  },
  refresh: {
    // Library Refresh run status. Like bulk, the preview is a plain await in the
    // handler rather than a query — it is a COUNT, and an enabled query would
    // re-run it on every remount.
    all: ['refresh'] as const,
    status: ['refresh', 'status'] as const
  },
  bulk: {
    // The /bulk page's run status poll. Previews are deliberately NOT a query
    // (a plain await in the button handler — an enabled query would refire the
    // whole multi-page crawl on remount), so no preview key exists.
    all: ['bulk'] as const,
    status: ['bulk', 'status'] as const
  },
  activity: ['activity'] as const,
  tasks: {
    // The main-process task registry (one row per long-running job). Mounted
    // app-wide by the Topbar pill, so this poll never gates to false — it drops
    // to a lazy heartbeat instead, because it is the DISCOVERY surface: a job
    // started from the native menu, or from a dialog that forgot to kick(),
    // must still appear.
    all: ['tasks'] as const,
    list: ['tasks', 'list'] as const
  },
  logs: {
    // Cursor-paged log tail. The cursor is deliberately NOT part of the key: it
    // lives in a ref and the queryFn appends to component state (the
    // useTorrentSearch idiom). Keying by cursor would mint a fresh cache entry
    // every second and grow the cache without bound.
    all: ['logs'] as const,
    tail: ['logs', 'tail'] as const
  },
  search: (q: string) => ['search', q] as const,
  // Prefix of every global search result, refreshed when a title's tracking changes.
  searchAll: ['search'] as const,
  // External import-source search: the source key ('anilist', 'tmdb', …) is the
  // namespace itself, so these have no shared `all` prefix to invalidate.
  importSearch: (sourceKey: string, query: string) => [sourceKey, 'search', query] as const
}
