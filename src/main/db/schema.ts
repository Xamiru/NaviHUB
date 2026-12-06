import { sql } from 'drizzle-orm'
import {
  check,
  type AnySQLiteColumn,
  sqliteTable,
  text,
  integer,
  real,
  index,
  unique,
  uniqueIndex,
  primaryKey
} from 'drizzle-orm/sqlite-core'

// ---------------------------------------------------------------------------
// media_item — any tracked work (anime now; VN/game/movie/tv ready).
// Canonical fields + personal tracking are merged for a single-user app.
// ---------------------------------------------------------------------------
export const mediaItem = sqliteTable(
  'media_item',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaType: text('media_type').notNull(),
    title: text('title').notNull(),
    titleOriginal: text('title_original'),
    synopsis: text('synopsis'),
    coverPath: text('cover_path'),
    releaseDate: text('release_date'),
    totalUnits: integer('total_units'),
    // personal tracking
    status: text('status'),
    score: real('score'),
    progress: integer('progress').notNull().default(0),
    // Universal "times consumed" counter (watched/read/played), per media type.
    rewatchCount: integer('rewatch_count').notNull().default(0),
    notes: text('notes'),
    favorite: integer('favorite', { mode: 'boolean' }).notNull().default(false),
    // extensibility / future AniList import
    metadata: text('metadata', { mode: 'json' }),
    externalSource: text('external_source'),
    externalId: text('external_id'),
    // Manga reader: attached series folder relative to the manga library root
    // (settings key manga.dir). Written only by src/main/manga.ts.
    localDir: text('local_dir'),
    // Game/VN launcher: absolute path to the title's executable. Written only
    // by src/main/gameLaunch.ts.
    exePath: text('exe_path'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byType: index('idx_media_type').on(t.mediaType),
    byExternal: index('idx_media_external').on(t.externalSource, t.externalId)
  })
)

// ---------------------------------------------------------------------------
// game_session — one finished play session of a game/VN launched from the app
// (gameLaunch.ts). Source of truth for tracked time; media_item.progress moves
// by the delta of the rounded cumulative on each insert.
// ---------------------------------------------------------------------------
export const gameSession = sqliteTable(
  'game_session',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    startedAt: text('started_at').notNull(), // UTC
    endedAt: text('ended_at').notNull(), // UTC
    duration: integer('duration').notNull(), // seconds
    via: text('via'), // 'native' | 'emu:<preset>' — frozen; NULL before 2026-10-16
    platform: text('platform') // @shared/emulation/platforms key
  },
  (t) => ({
    byMedia: index('idx_game_session_media').on(t.mediaId),
    byStarted: index('idx_game_session_started').on(t.startedAt)
  })
)

// ---------------------------------------------------------------------------
// Emulation — emulators installed on this machine, platform defaults, and game
// files linked to library games (emulation.ts). Machine paths; wiped on export.
// ---------------------------------------------------------------------------
export const emulator = sqliteTable('emulator', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  presetKey: text('preset_key').notNull(),
  name: text('name').notNull(),
  exePath: text('exe_path').notNull(),
  corePath: text('core_path'),
  argsJson: text('args_json'),
  dataDir: text('data_dir'),
  screenshotDir: text('screenshot_dir'),
  platforms: text('platforms').notNull().default('[]'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
})

export const emulatorDefault = sqliteTable(
  'emulator_default',
  {
    platform: text('platform').primaryKey(),
    emulatorId: integer('emulator_id')
      .notNull()
      .references(() => emulator.id, { onDelete: 'cascade' })
  },
  (t) => ({ byEmulator: index('idx_emulator_default_emulator').on(t.emulatorId) })
)

export const gameRom = sqliteTable(
  'game_rom',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    romPath: text('rom_path').notNull(),
    platform: text('platform').notNull(),
    emulatorId: integer('emulator_id').references(() => emulator.id, { onDelete: 'set null' }),
    gameCode: text('game_code'),
    gameCodeSource: text('game_code_source'), // 'file' | 'manual'
    preferred: integer('preferred').notNull().default(0),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({
    byPath: uniqueIndex('idx_game_rom_path').on(t.mediaId, t.romPath),
    byEmulator: index('idx_game_rom_emulator').on(t.emulatorId)
  })
)

// mod_install — mods NaviHUB put into an emulator's folder; the ledger that
// uninstall/disable act on (mods.ts). mod_install_file lists every file.
export const modInstall = sqliteTable(
  'mod_install',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id').references(() => mediaItem.id, { onDelete: 'set null' }),
    emulatorId: integer('emulator_id').references(() => emulator.id, { onDelete: 'set null' }),
    gbModId: integer('gb_mod_id').notNull(),
    gbFileId: integer('gb_file_id').notNull(),
    name: text('name').notNull(),
    version: text('version'),
    kind: text('kind').notNull(), // 'folder' | 'files'
    targetRoot: text('target_root').notNull(),
    installDir: text('install_dir'),
    enabled: integer('enabled').notNull().default(1),
    installedAt: text('installed_at').notNull().default(sql`(datetime('now'))`),
    sourceUpdatedAt: integer('source_updated_at')
  },
  (t) => ({
    byMedia: index('idx_mod_install_media').on(t.mediaId),
    byEmulator: index('idx_mod_install_emulator').on(t.emulatorId)
  })
)

export const modInstallFile = sqliteTable(
  'mod_install_file',
  {
    installId: integer('install_id')
      .notNull()
      .references(() => modInstall.id, { onDelete: 'cascade' }),
    relPath: text('rel_path').notNull(),
    size: integer('size').notNull(),
    mtimeMs: integer('mtime_ms').notNull()
  },
  (t) => ({ pk: primaryKey({ columns: [t.installId, t.relPath] }) })
)

// ---------------------------------------------------------------------------
// achievement_game / achievement / achievement_unlock — Steam-emulator and
// RetroAchievements tracking (achievements.ts, achievementWatcher.ts). The
// achievement_game row is opt-in and never auto-created, so it doubles as the
// durable "was launchable once" marker after an exe is unlinked.
// ---------------------------------------------------------------------------
export const achievementGame = sqliteTable('achievement_game', {
  mediaId: integer('media_id')
    .primaryKey()
    .references(() => mediaItem.id, { onDelete: 'cascade' }),
  provider: text('provider').notNull(), // 'steam' | 'ra'
  providerGameId: text('provider_game_id').notNull(),
  schemaFetchedAt: text('schema_fetched_at'),
  schemaSource: text('schema_source'), // AchievementSchemaSource; NULL = before it was kept
  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const achievement = sqliteTable(
  'achievement',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    apiName: text('api_name').notNull(),
    name: text('name').notNull(),
    description: text('description'),
    hidden: integer('hidden', { mode: 'boolean' }).notNull().default(false),
    iconPath: text('icon_path'),
    iconGrayPath: text('icon_gray_path'),
    points: integer('points'), // RA only
    globalPct: real('global_pct'),
    sortOrder: integer('sort_order').notNull().default(0),
    nameStatus: text('name_status').notNull().default('ok') // 'ok' | 'manual'
  },
  (t) => ({
    byMedia: index('idx_achievement_media').on(t.mediaId),
    uniq: unique('uniq_achievement_api_name').on(t.mediaId, t.apiName)
  })
)

// Row present = unlocked. Personal; dropped on export.
export const achievementUnlock = sqliteTable(
  'achievement_unlock',
  {
    achievementId: integer('achievement_id')
      .primaryKey()
      .references(() => achievement.id, { onDelete: 'cascade' }),
    unlockedAt: text('unlocked_at').notNull(), // UTC
    source: text('source').notNull() // 'emu' | 'ra' | 'manual'
  },
  (t) => ({
    byTime: index('idx_achievement_unlock_time').on(t.unlockedAt)
  })
)

// The emulator's counter for a locked achievement. Personal; dropped on export.
export const achievementProgress = sqliteTable('achievement_progress', {
  achievementId: integer('achievement_id')
    .primaryKey()
    .references(() => achievement.id, { onDelete: 'cascade' }),
  current: real('current').notNull(),
  max: real('max').notNull(),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
})

// User-named DLC sections of a set. Canonical (a label on public data).
export const achievementGroup = sqliteTable(
  'achievement_group',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    byMedia: index('idx_achievement_group_media').on(t.mediaId)
  })
)

// Row present = the achievement belongs to that group; absent = base game.
export const achievementGroupMember = sqliteTable(
  'achievement_group_member',
  {
    achievementId: integer('achievement_id')
      .primaryKey()
      .references(() => achievement.id, { onDelete: 'cascade' }),
    groupId: integer('group_id')
      .notNull()
      .references(() => achievementGroup.id, { onDelete: 'cascade' })
  },
  (t) => ({
    byGroup: index('idx_achievement_group_member_group').on(t.groupId)
  })
)

// ---------------------------------------------------------------------------
// person — voice actors, directors, authors, actors…
// ---------------------------------------------------------------------------
export const person = sqliteTable(
  'person',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    nameNative: text('name_native'),
    photoPath: text('photo_path'),
    bio: text('bio'),
    birthday: text('birthday'),
    externalSource: text('external_source'),
    externalId: text('external_id')
  },
  (t) => ({
    byName: index('idx_person_name').on(t.name),
    byNativeKey: index('idx_person_native_key').on(
      sql`REPLACE(REPLACE(${t.nameNative}, ' ', ''), char(12288), '')`
    )
  })
)

// ---------------------------------------------------------------------------
// company — studios / publishers / developers
// ---------------------------------------------------------------------------
export const company = sqliteTable(
  'company',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    nameNative: text('name_native'),
    type: text('type').notNull().default('studio'),
    logoPath: text('logo_path'),
    externalSource: text('external_source'),
    externalId: text('external_id')
  },
  (t) => ({ byName: index('idx_company_name').on(t.name) })
)

// ---------------------------------------------------------------------------
// character
// ---------------------------------------------------------------------------
export const character = sqliteTable(
  'character',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    nameNative: text('name_native'),
    gender: text('gender'),
    imagePath: text('image_path'),
    description: text('description'),
    externalSource: text('external_source'),
    externalId: text('external_id')
  },
  (t) => ({ byName: index('idx_character_name').on(t.name) })
)

// ---------------------------------------------------------------------------
// credit ⭐ — links person -> media (optionally via character).
// This single table powers the voice-actor -> anime graph.
// ---------------------------------------------------------------------------
export const credit = sqliteTable(
  'credit',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    personId: integer('person_id')
      .notNull()
      .references(() => person.id, { onDelete: 'cascade' }),
    characterId: integer('character_id').references(() => character.id, {
      onDelete: 'set null'
    }),
    role: text('role').notNull().default('voice_actor'),
    language: text('language'),
    // Character importance for this credit (0=main, 1=supporting, 2=background).
    importance: integer('importance'),
    // The source's own credit text ("Story & Art", "Original Creator").
    roleNote: text('role_note'),
    // The importer that wrote it where imported and hand-made credits mix
    // ('bangumi' on games); NULL otherwise.
    origin: text('origin')
  },
  (t) => ({
    byMedia: index('idx_credit_media').on(t.mediaId),
    byPerson: index('idx_credit_person').on(t.personId),
    byCharacter: index('idx_credit_character').on(t.characterId)
  })
)

// ---------------------------------------------------------------------------
// media_company — links media <-> company with a role
// ---------------------------------------------------------------------------
export const mediaCompany = sqliteTable(
  'media_company',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    companyId: integer('company_id')
      .notNull()
      .references(() => company.id, { onDelete: 'cascade' }),
    role: text('role').notNull().default('animation_studio')
  },
  (t) => ({
    byMedia: index('idx_mc_media').on(t.mediaId),
    byCompany: index('idx_mc_company').on(t.companyId),
    uniq: unique('uniq_media_company_role').on(t.mediaId, t.companyId, t.role)
  })
)

// ---------------------------------------------------------------------------
// media_character — links media <-> character
// ---------------------------------------------------------------------------
export const mediaCharacter = sqliteTable(
  'media_character',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    characterId: integer('character_id')
      .notNull()
      .references(() => character.id, { onDelete: 'cascade' }),
    // Position in the source's character list (AniList order); NULL for manual.
    sortOrder: integer('sort_order')
  },
  (t) => ({
    // media_id is covered by the unique index; only character_id needs its own.
    byCharacter: index('idx_media_character_character').on(t.characterId),
    uniq: unique('uniq_media_character').on(t.mediaId, t.characterId)
  })
)

// ---------------------------------------------------------------------------
// tag + media_tag — many-to-many genres/themes/custom tags
// ---------------------------------------------------------------------------
export const tag = sqliteTable(
  'tag',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    category: text('category')
  },
  (t) => ({ uniqName: unique('uniq_tag_name').on(t.name) })
)

export const mediaTag = sqliteTable(
  'media_tag',
  {
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    tagId: integer('tag_id')
      .notNull()
      .references(() => tag.id, { onDelete: 'cascade' }),
    weight: real('weight'),
    tagGroup: text('tag_group')
  },
  (t) => ({
    // media_id (and media_id+tag_id) is covered by the unique index; the reverse
    // tag_id browse needs its own.
    byTag: index('idx_media_tag_tag').on(t.tagId),
    uniq: unique('uniq_media_tag').on(t.mediaId, t.tagId)
  })
)

// ---------------------------------------------------------------------------
// theme_song — an anime's OP/ED songs (AnimeThemes.moe). audio_url is the remote
// .ogg; audio_path is the locally-downloaded copy (if any).
// ---------------------------------------------------------------------------
export const themeSong = sqliteTable(
  'theme_song',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    slug: text('slug'),
    type: text('type'),
    sequence: integer('sequence'),
    title: text('title'),
    audioUrl: text('audio_url'),
    audioPath: text('audio_path'),
    sortOrder: integer('sort_order'),
    // Personal: the Songs page's heart (wiped on export, kept across re-imports).
    favorite: integer('favorite', { mode: 'boolean' }).notNull().default(false),
    externalSource: text('external_source'),
    externalId: text('external_id')
  },
  (t) => ({
    byMedia: index('idx_theme_media').on(t.mediaId),
    uniqExternal: unique('uniq_theme_external').on(t.externalSource, t.externalId)
  })
)

// ---------------------------------------------------------------------------
// theme_artist — the singer(s)/band(s) behind a theme song. Artists are person
// rows (external_source 'animethemes'), reusing the people browse/detail pages.
// ---------------------------------------------------------------------------
export const themeArtist = sqliteTable(
  'theme_artist',
  {
    themeSongId: integer('theme_song_id')
      .notNull()
      .references(() => themeSong.id, { onDelete: 'cascade' }),
    personId: integer('person_id')
      .notNull()
      .references(() => person.id, { onDelete: 'cascade' }),
    sortOrder: integer('sort_order')
  },
  (t) => ({
    bySong: index('idx_theme_artist_song').on(t.themeSongId),
    byPerson: index('idx_theme_artist_person').on(t.personId),
    uniq: unique('uniq_theme_artist').on(t.themeSongId, t.personId)
  })
)

// ---------------------------------------------------------------------------
// theme_video — the OP/ED videos AnimeThemes hosts, keyed by the theme's
// external id (theme_song rows are re-inserted on refresh). file_path is the
// copy saved for offline use.
// ---------------------------------------------------------------------------
export const themeVideo = sqliteTable(
  'theme_video',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    themeExternalId: text('theme_external_id').notNull(),
    externalId: text('external_id').notNull(),
    url: text('url').notNull(),
    version: integer('version'),
    episodes: text('episodes'),
    spoiler: integer('spoiler', { mode: 'boolean' }).notNull().default(false),
    nsfw: integer('nsfw', { mode: 'boolean' }).notNull().default(false),
    resolution: integer('resolution'),
    creditless: integer('creditless', { mode: 'boolean' }).notNull().default(false),
    subbed: integer('subbed', { mode: 'boolean' }).notNull().default(false),
    lyrics: integer('lyrics', { mode: 'boolean' }).notNull().default(false),
    uncensored: integer('uncensored', { mode: 'boolean' }).notNull().default(false),
    overlap: text('overlap'),
    source: text('source'),
    size: integer('size'),
    audioUrl: text('audio_url'),
    sortOrder: integer('sort_order'),
    filePath: text('file_path')
  },
  (t) => ({
    uniq: unique('uniq_theme_video').on(t.mediaId, t.themeExternalId, t.externalId)
  })
)

// ---------------------------------------------------------------------------
// media_image — wallpapers + fan art attached to a media item. Files live under
// pictures.dir (virtual "pictures/" prefix in file_path); rows are personal and
// stripped on library export. source_url is NULL for locally-picked files.
// ---------------------------------------------------------------------------
export const mediaImage = sqliteTable(
  'media_image',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    // NULL = the Pictures gallery's Unsorted bucket.
    mediaId: integer('media_id').references(() => mediaItem.id, { onDelete: 'cascade' }),
    kind: text('kind').notNull(), // 'wallpaper' | 'fanart'
    filePath: text('file_path').notNull(),
    sourceUrl: text('source_url'),
    source: text('source'), // 'wallhaven' | 'tmdb' | 'url' | 'file'
    width: integer('width'),
    height: integer('height'),
    sortOrder: integer('sort_order'),
    // 1 = the item's detail-page backdrop; at most one per media_id.
    isBackground: integer('is_background').notNull().default(0),
    isFavorite: integer('is_favorite').notNull().default(0),
    createdAt: text('created_at').notNull()
  },
  (t) => ({
    byMedia: index('idx_media_image_media').on(t.mediaId, t.kind)
  })
)

// ---------------------------------------------------------------------------
// picture_album / picture_tag — Pictures gallery albums and tags. Personal;
// wiped on export.
// ---------------------------------------------------------------------------
export const pictureAlbum = sqliteTable('picture_album', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  createdAt: text('created_at').notNull()
})

export const pictureAlbumItem = sqliteTable(
  'picture_album_item',
  {
    albumId: integer('album_id')
      .notNull()
      .references(() => pictureAlbum.id, { onDelete: 'cascade' }),
    imageId: integer('image_id')
      .notNull()
      .references(() => mediaImage.id, { onDelete: 'cascade' }),
    sortOrder: integer('sort_order').notNull().default(0),
    addedAt: text('added_at').notNull()
  },
  (t) => ({
    pk: primaryKey({ columns: [t.albumId, t.imageId] }),
    byImage: index('idx_picture_album_item_image').on(t.imageId)
  })
)

export const pictureTag = sqliteTable('picture_tag', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique()
})

export const pictureTagLink = sqliteTable(
  'picture_tag_link',
  {
    imageId: integer('image_id')
      .notNull()
      .references(() => mediaImage.id, { onDelete: 'cascade' }),
    tagId: integer('tag_id')
      .notNull()
      .references(() => pictureTag.id, { onDelete: 'cascade' })
  },
  (t) => ({
    pk: primaryKey({ columns: [t.imageId, t.tagId] }),
    byTag: index('idx_picture_tag_link_tag').on(t.tagId)
  })
)

// ---------------------------------------------------------------------------
// slideshow_item — images copied into the Windows desktop slideshow folder
// (slideshow.dir). file_name is the copy's name in that folder, not a navimg
// path. Personal; wiped on export.
// ---------------------------------------------------------------------------
export const slideshowItem = sqliteTable('slideshow_item', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  imageId: integer('image_id')
    .notNull()
    .unique()
    .references(() => mediaImage.id, { onDelete: 'cascade' }),
  fileName: text('file_name').notNull(),
  addedAt: text('added_at').notNull()
})

// image_override — a hand-picked image for an imported media item, person or
// character. Restore triggers in init.sql keep it through re-imports; FK-less,
// cleaned by delete triggers. Personal; wiped on export.
export const imageOverride = sqliteTable(
  'image_override',
  {
    kind: text('kind').notNull(), // 'media' | 'person' | 'character' | 'music_album' | 'music_artist'
    entityId: integer('entity_id').notNull(),
    manualPath: text('manual_path'),
    providerPath: text('provider_path')
  },
  (t) => ({
    pk: primaryKey({ columns: [t.kind, t.entityId] })
  })
)

// The TMDB episode catalogue for a TV show — see init.sql for why it is separate
// from video_file and why specials are excluded.
export const tvEpisode = sqliteTable(
  'tv_episode',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    season: integer('season').notNull(),
    number: integer('number').notNull(),
    absolute: integer('absolute'),
    title: text('title'),
    overview: text('overview'),
    airDate: text('air_date'),
    runtime: integer('runtime'),
    watchedAt: text('watched_at'),
    progressUndo: text('progress_undo'),
    createdAt: text('created_at').notNull()
  },
  (t) => ({
    byMedia: index('idx_tv_episode_media').on(t.mediaId, t.season, t.number)
  })
)

// Hearted anime episodes, keyed by number — see init.sql for why not video_file.
export const mediaEpisodeFavorite = sqliteTable(
  'media_episode_favorite',
  {
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    number: integer('number').notNull(),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({ pk: primaryKey({ columns: [t.mediaId, t.number] }) })
)

// ---------------------------------------------------------------------------
// media_relation — links between titles (anime seasons, manga source, etc.),
// stored by the related work's AniList id so links resolve regardless of the
// order titles are imported; related_title powers the "not imported yet" hint.
// ---------------------------------------------------------------------------
export const mediaRelation = sqliteTable(
  'media_relation',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    relationType: text('relation_type').notNull(),
    relatedSource: text('related_source').notNull(),
    relatedExternalId: text('related_external_id').notNull(),
    relatedType: text('related_type'),
    relatedTitle: text('related_title'),
    sortOrder: integer('sort_order')
  },
  (t) => ({
    byMedia: index('idx_media_relation_media').on(t.mediaId),
    byRelated: index('idx_media_relation_related').on(t.relatedSource, t.relatedExternalId),
    uniq: unique('uniq_media_relation').on(t.mediaId, t.relatedSource, t.relatedExternalId)
  })
)

// Identities a title has besides its own key (games: LaunchBox work, Bangumi
// subject, Wikidata item, Steam app) — see init.sql.
export const mediaExternalLink = sqliteTable(
  'media_external_link',
  {
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    source: text('source').notNull(),
    externalId: text('external_id').notNull(),
    method: text('method').notNull(), // 'xref' | 'wikidata' | 'exact' | 'manual'
    linkedAt: text('linked_at').notNull()
  },
  (t) => ({
    pk: primaryKey({ columns: [t.mediaId, t.source] }),
    byExternal: index('idx_media_external_link_ext').on(t.source, t.externalId)
  })
)

// ---------------------------------------------------------------------------
// settings — key/value for customization (statuses, score scale, theme…)
// ---------------------------------------------------------------------------
export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull()
})

// ---------------------------------------------------------------------------
// list + list_item — user-curated ordered collections (Letterboxd-style).
// entity_kind is fixed per list; list_item.entity_id targets the kind's table
// (polymorphic, so no FK). ranked toggles visible numbering.
// ---------------------------------------------------------------------------
export const list = sqliteTable(
  'list',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    description: text('description'),
    entityKind: text('entity_kind').notNull(),
    ranked: integer('ranked').notNull().default(0),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({ byKind: index('idx_list_kind').on(t.entityKind) })
)

export const listItem = sqliteTable(
  'list_item',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    listId: integer('list_id')
      .notNull()
      .references(() => list.id, { onDelete: 'cascade' }),
    entityId: integer('entity_id').notNull(),
    sortOrder: integer('sort_order').notNull().default(0),
    note: text('note'),
    addedAt: text('added_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byList: index('idx_list_item_list').on(t.listId),
    uniq: unique('uniq_list_item').on(t.listId, t.entityId)
  })
)

// ---------------------------------------------------------------------------
// tier_list + tier_row + tier_item — TierMaker-style boards. Same kind scoping
// as list; tier_item.row_id NULL = the unranked pool, and deleting a row drops
// its items back into the pool (SET NULL) rather than deleting them.
// ---------------------------------------------------------------------------
export const tierList = sqliteTable(
  'tier_list',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    description: text('description'),
    entityKind: text('entity_kind').notNull(),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({ byKind: index('idx_tier_list_kind').on(t.entityKind) })
)

export const tierRow = sqliteTable(
  'tier_row',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    listId: integer('list_id')
      .notNull()
      .references(() => tierList.id, { onDelete: 'cascade' }),
    label: text('label').notNull(),
    color: text('color').notNull().default('#7f7f7f'),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({ byList: index('idx_tier_row_list').on(t.listId) })
)

export const tierItem = sqliteTable(
  'tier_item',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    listId: integer('list_id')
      .notNull()
      .references(() => tierList.id, { onDelete: 'cascade' }),
    rowId: integer('row_id').references(() => tierRow.id, { onDelete: 'set null' }),
    entityId: integer('entity_id').notNull(),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    byList: index('idx_tier_item_list').on(t.listId),
    byRow: index('idx_tier_item_row').on(t.rowId),
    uniq: unique('uniq_tier_item').on(t.listId, t.entityId)
  })
)

// ---------------------------------------------------------------------------
// manga_chapter — a locally-readable chapter of a manga media_item, discovered
// by scanning the attached series folder (media_item.local_dir). dir_path is
// relative to the manga library root; '' = the series folder itself holds the
// pages (flat series). Pages are listed from disk at read-time; only the count
// is cached here.
// ---------------------------------------------------------------------------
export const mangaChapter = sqliteTable(
  'manga_chapter',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    dirPath: text('dir_path').notNull(),
    title: text('title').notNull(),
    number: real('number'),
    pageCount: integer('page_count').notNull().default(0),
    // First page as a virtual path, for the Volumes grid thumbnail.
    coverPath: text('cover_path'),
    sortOrder: integer('sort_order').notNull().default(0),
    lastReadPage: integer('last_read_page'),
    readAt: text('read_at'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byMedia: index('idx_manga_chapter_media').on(t.mediaId),
    uniq: unique('uniq_manga_chapter_dir').on(t.mediaId, t.dirPath)
  })
)

export const videoFile = sqliteTable(
  'video_file',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    mediaId: integer('media_id')
      .notNull()
      .references(() => mediaItem.id, { onDelete: 'cascade' }),
    filePath: text('file_path').notNull(),
    title: text('title').notNull(),
    number: real('number'),
    season: integer('season'),
    sortOrder: integer('sort_order').notNull().default(0),
    fileMtime: integer('file_mtime'),
    fileSize: integer('file_size'),
    duration: real('duration'),
    width: integer('width'),
    height: integer('height'),
    videoCodec: text('video_codec'),
    audioCodec: text('audio_codec'),
    container: text('container'),
    playability: text('playability'),
    resumeSeconds: real('resume_seconds'),
    watchedAt: text('watched_at'),
    progressUndo: text('progress_undo'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byMedia: index('idx_video_file_media').on(t.mediaId),
    uniq: unique('uniq_video_file_path').on(t.mediaId, t.filePath)
  })
)

export const videoCache = sqliteTable(
  'video_cache',
  {
    cacheKey: text('cache_key').primaryKey(),
    fileName: text('file_name').notNull(),
    sourcePath: text('source_path').notNull(),
    action: text('action').notNull(),
    bytes: integer('bytes').notNull(),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    lastUsedAt: text('last_used_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byUsed: index('idx_video_cache_used').on(t.lastUsedAt)
  })
)

// ---------------------------------------------------------------------------
// Japanese learning — standalone section (courses → lessons → cards). A lesson
// is 'grammar' (body = explanation, cards = example sentences) or 'vocab'
// (cards = vocabulary entries). Cards carry SRS state inline; only learned
// lessons' cards surface in reviews and quizzes.
// ---------------------------------------------------------------------------
export const jpCourse = sqliteTable('jp_course', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description'),
  // display label ("N5") + recommended study-order step (1 = start here)
  level: text('level'),
  difficulty: integer('difficulty'),
  sortOrder: integer('sort_order').notNull().default(0),
  // built-in content sync (japaneseSeedSync.ts); NULL on user-made rows
  seedKey: text('seed_key'),
  seedHash: text('seed_hash'),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now'))`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const jpLesson = sqliteTable(
  'jp_lesson',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    courseId: integer('course_id')
      .notNull()
      .references(() => jpCourse.id, { onDelete: 'cascade' }),
    kind: text('kind').notNull(),
    title: text('title').notNull(),
    body: text('body'),
    sortOrder: integer('sort_order').notNull().default(0),
    learned: integer('learned').notNull().default(0),
    learnedAt: text('learned_at'),
    seedKey: text('seed_key'),
    seedHash: text('seed_hash'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({ byCourse: index('idx_jp_lesson_course').on(t.courseId) })
)

export const jpCard = sqliteTable(
  'jp_card',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    lessonId: integer('lesson_id')
      .notNull()
      .references(() => jpLesson.id, { onDelete: 'cascade' }),
    sortOrder: integer('sort_order').notNull().default(0),
    front: text('front').notNull(),
    reading: text('reading'),
    back: text('back').notNull(),
    pos: text('pos'),
    notes: text('notes'),
    exampleJp: text('example_jp'),
    exampleReading: text('example_reading'),
    exampleEn: text('example_en'),
    onyomi: text('onyomi'),
    kunyomi: text('kunyomi'),
    // media_item.id a mined card came from; no FK — reads tolerate deletion
    sourceMediaId: integer('source_media_id'),
    audioPath: text('audio_path'),
    imagePath: text('image_path'),
    // SRS state; written only by submitReview (see src/shared/srs.ts)
    status: text('status').notNull().default('new'),
    learningStep: integer('learning_step').notNull().default(0),
    dueAt: text('due_at'),
    intervalDays: real('interval_days').notNull().default(0),
    ease: real('ease').notNull().default(2.5),
    reps: integer('reps').notNull().default(0),
    lapses: integer('lapses').notNull().default(0),
    lastReviewedAt: text('last_reviewed_at'),
    // FSRS memory state (src/shared/srs.ts); null until the first answer
    stability: real('stability'),
    fsrsDifficulty: real('fsrs_difficulty'),
    seedKey: text('seed_key'),
    seedHash: text('seed_hash'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byLesson: index('idx_jp_card_lesson').on(t.lessonId),
    byDue: index('idx_jp_card_due').on(t.status, t.dueAt),
    byFront: index('idx_jp_card_front').on(t.front)
  })
)

// Extra review directions per card (see init.sql); recognition stays on jp_card.
export const jpCardReview = sqliteTable(
  'jp_card_review',
  {
    cardId: integer('card_id')
      .notNull()
      .references(() => jpCard.id, { onDelete: 'cascade' }),
    direction: text('direction').notNull(),
    status: text('status').notNull().default('new'),
    learningStep: integer('learning_step').notNull().default(0),
    dueAt: text('due_at'),
    intervalDays: real('interval_days').notNull().default(0),
    reps: integer('reps').notNull().default(0),
    lapses: integer('lapses').notNull().default(0),
    lastReviewedAt: text('last_reviewed_at'),
    stability: real('stability'),
    fsrsDifficulty: real('fsrs_difficulty'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    pk: primaryKey({ columns: [t.cardId, t.direction] }),
    byDue: index('idx_jp_card_review_due').on(t.status, t.dueAt)
  })
)

export const jpReviewLog = sqliteTable(
  'jp_review_log',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    cardId: integer('card_id')
      .notNull()
      .references(() => jpCard.id, { onDelete: 'cascade' }),
    grade: text('grade').notNull(),
    reviewedAt: text('reviewed_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    intervalDays: real('interval_days').notNull(),
    ease: real('ease').notNull(),
    stateBefore: text('state_before'),
    elapsedDays: real('elapsed_days'),
    scheduledDays: real('scheduled_days'),
    direction: text('direction').notNull().default('recognition')
  },
  (t) => ({
    byCard: index('idx_jp_review_log_card').on(t.cardId),
    byTime: index('idx_jp_review_log_time').on(t.reviewedAt)
  })
)

export const jpTutorDay = sqliteTable(
  'jp_tutor_day',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    day: text('day').notNull().unique(),
    phaseId: text('phase_id').notNull(),
    startedAt: text('started_at').notNull(),
    endedAt: text('ended_at').notNull(),
    plannedMinutes: integer('planned_minutes').notNull(),
    completedMinutes: integer('completed_minutes').notNull(),
    completedBlocks: integer('completed_blocks').notNull(),
    totalBlocks: integer('total_blocks').notNull(),
    strongest: text('strongest'),
    tomorrowFocus: text('tomorrow_focus').notNull(),
    tasksJson: text('tasks_json').notNull(),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({ byEnded: index('idx_jp_tutor_day_ended').on(t.endedAt) })
)

export const jpTutorError = sqliteTable(
  'jp_tutor_error',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    day: text('day').notNull(),
    skill: text('skill').notNull(),
    label: text('label').notNull(),
    detail: text('detail').notNull(),
    sourceKind: text('source_kind'),
    sourceSessionId: integer('source_session_id'),
    score: integer('score'),
    threshold: integer('threshold'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    resolvedAt: text('resolved_at')
  },
  (t) => ({
    byOpen: index('idx_jp_tutor_error_open').on(t.resolvedAt, t.createdAt),
    sourceOnce: unique().on(t.day, t.skill, t.label, t.sourceSessionId)
  })
)

// Series comprehension coverage: a scan's text facts only. The known/learning
// split is recomputed against jp_card at read time, so these rows never go
// stale as the user learns. media_id deliberately carries no FK.
export const jpCoverage = sqliteTable('jp_coverage', {
  mediaId: integer('media_id').primaryKey(),
  scannedAt: text('scanned_at')
    .notNull()
    .default(sql`(datetime('now'))`),
  chaptersScanned: integer('chapters_scanned').notNull(),
  tokenCount: integer('token_count').notNull(),
  uniqueWords: integer('unique_words').notNull()
})

export const jpCoverageWord = sqliteTable(
  'jp_coverage_word',
  {
    mediaId: integer('media_id').notNull(),
    word: text('word').notNull(),
    count: integer('count').notNull()
  },
  (t) => ({
    pk: primaryKey({ columns: [t.mediaId, t.word] }),
    byWord: index('idx_jp_coverage_word_word').on(t.word)
  })
)

// ---------------------------------------------------------------------------
// Music library — standalone local-music section (fully separate from
// media_item / person; anime OP/EDs stay in theme_song). Rows are written only
// by the scanner (src/main/music.ts); identity is the path relative to the
// music root (settings key music.dir), so rescans preserve user state
// (liked_at, play_count, playlist membership).
// ---------------------------------------------------------------------------
export const musicArtist = sqliteTable(
  'music_artist',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    dirPath: text('dir_path').notNull(),
    spotifyId: text('spotify_id'),
    coverPath: text('cover_path'),
    artCheckedAt: text('art_checked_at'),
    artSourceUrl: text('art_source_url'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byName: index('idx_music_artist_name').on(t.name),
    uniqDir: unique('uniq_music_artist_dir').on(t.dirPath),
    uniqSpotify: unique('idx_music_artist_spotify').on(t.spotifyId)
  })
)

export const musicAlbum = sqliteTable(
  'music_album',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    artistId: integer('artist_id')
      .notNull()
      .references(() => musicArtist.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    dirPath: text('dir_path').notNull(),
    spotifyId: text('spotify_id'),
    year: integer('year'),
    coverPath: text('cover_path'),
    artCheckedAt: text('art_checked_at'),
    artSourceUrl: text('art_source_url'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byArtist: index('idx_music_album_artist').on(t.artistId),
    byTitle: index('idx_music_album_title').on(t.title),
    uniqDir: unique('uniq_music_album_dir').on(t.dirPath),
    uniqSpotify: unique('idx_music_album_spotify').on(t.spotifyId)
  })
)

export const musicTrack = sqliteTable(
  'music_track',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    albumId: integer('album_id')
      .notNull()
      .references(() => musicAlbum.id, { onDelete: 'cascade' }),
    // denormalized: track lists & search never need a double join
    artistId: integer('artist_id')
      .notNull()
      .references(() => musicArtist.id, { onDelete: 'cascade' }),
    filePath: text('file_path').notNull(),
    fileMtime: integer('file_mtime'),
    spotifyReviewRequired: integer('spotify_review_required', { mode: 'boolean' }).notNull().default(false),
    title: text('title').notNull(),
    trackNo: integer('track_no'),
    discNo: integer('disc_no'),
    duration: real('duration'),
    tagArtist: text('tag_artist'),
    genresScanned: integer('genres_scanned', { mode: 'boolean' }).notNull().default(false),
    // user state: preserved across rescans (the scanner never writes these)
    likedAt: text('liked_at'),
    playCount: integer('play_count').notNull().default(0),
    lastPlayedAt: text('last_played_at'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byAlbum: index('idx_music_track_album').on(t.albumId),
    byArtist: index('idx_music_track_artist').on(t.artistId),
    byTitle: index('idx_music_track_title').on(t.title),
    byLiked: index('idx_music_track_liked').on(t.likedAt),
    byPlayed: index('idx_music_track_played').on(t.lastPlayedAt),
    uniqPath: unique('uniq_music_track_path').on(t.filePath)
  })
)

export const musicSpotifyTrackChoice = sqliteTable(
  'music_spotify_track_choice',
  {
    spotifyTrackId: text('spotify_track_id').primaryKey(),
    localTrackId: integer('local_track_id')
      .notNull()
      .references(() => musicTrack.id, { onDelete: 'cascade' }),
    chosenAt: text('chosen_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byLocal: index('idx_music_spotify_track_choice_local').on(t.localTrackId)
  })
)

export const musicPlaylist = sqliteTable('music_playlist', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description'),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now'))`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const musicPlaylistTrack = sqliteTable(
  'music_playlist_track',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    playlistId: integer('playlist_id')
      .notNull()
      .references(() => musicPlaylist.id, { onDelete: 'cascade' }),
    trackId: integer('track_id')
      .notNull()
      .references(() => musicTrack.id, { onDelete: 'cascade' }),
    position: integer('position').notNull().default(0),
    addedAt: text('added_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byTrack: index('idx_music_playlist_track_track').on(t.trackId),
    uniq: unique('uniq_music_playlist_track').on(t.playlistId, t.trackId)
  })
)

export const musicSpotifyPlaylist = sqliteTable('music_spotify_playlist', {
  playlistId: integer('playlist_id')
    .primaryKey()
    .references(() => musicPlaylist.id, { onDelete: 'cascade' }),
  spotifyId: text('spotify_id').notNull().unique(),
  sourceUrl: text('source_url').notNull(),
  importedAt: text('imported_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const musicSpotifyPlaylistItem = sqliteTable(
  'music_spotify_playlist_item',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    playlistId: integer('playlist_id')
      .notNull()
      .references(() => musicPlaylist.id, { onDelete: 'cascade' }),
    spotifyTrackId: text('spotify_track_id').notNull(),
    position: integer('position').notNull(),
    title: text('title').notNull(),
    artistsJson: text('artists_json').notNull(),
    primaryArtist: text('primary_artist').notNull(),
    albumArtist: text('album_artist'),
    downloadSkipped: integer('download_skipped', { mode: 'boolean' }).notNull().default(false),
    albumTitle: text('album_title').notNull(),
    duration: real('duration'),
    coverPath: text('cover_path'),
    spotifyUrl: text('spotify_url').notNull(),
    discNo: integer('disc_no'),
    trackNo: integer('track_no'),
    year: integer('year'),
    rawJson: text('raw_json').notNull(),
    audioSourceUrl: text('audio_source_url'),
    allowUnverified: integer('allow_unverified', { mode: 'boolean' }).notNull().default(false),
    downloadError: text('download_error'),
    resolvedAudioUrl: text('resolved_audio_url'),
    matchConfirmed: integer('match_confirmed', { mode: 'boolean' }).notNull().default(false),
    matchedTrackId: integer('matched_track_id').references(() => musicTrack.id, {
      onDelete: 'set null'
    }),
    addedAt: text('added_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byPlaylist: index('idx_music_spotify_item_playlist').on(t.playlistId),
    byMatch: index('idx_music_spotify_item_match').on(t.matchedTrackId),
    uniq: unique('uniq_music_spotify_item').on(t.playlistId, t.spotifyTrackId)
  })
)

export const musicSpotifyEntitySnapshot = sqliteTable(
  'music_spotify_entity_snapshot',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    artistId: integer('artist_id').references(() => musicArtist.id, { onDelete: 'cascade' }),
    albumId: integer('album_id').references(() => musicAlbum.id, { onDelete: 'cascade' }),
    provider: text('provider').notNull(),
    providerEntityId: text('provider_entity_id').notNull(),
    sourceName: text('source_name').notNull(),
    catalogueCountry: text('catalogue_country').notNull().default('US'),
    catalogueState: text('catalogue_state').notNull().default('complete'),
    refreshedAt: text('refreshed_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    uniqArtist: unique('uniq_music_spotify_entity_snapshot_artist').on(t.artistId),
    uniqAlbum: unique('uniq_music_spotify_entity_snapshot_album').on(t.albumId)
  })
)

export const musicSpotifyEntityRelease = sqliteTable(
  'music_spotify_entity_release',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    snapshotId: integer('snapshot_id')
      .notNull()
      .references(() => musicSpotifyEntitySnapshot.id, { onDelete: 'cascade' }),
    providerReleaseId: text('provider_release_id').notNull(),
    spotifyAlbumId: text('spotify_album_id'),
    position: integer('position').notNull().default(0),
    title: text('title').notNull(),
    albumArtist: text('album_artist').notNull(),
    year: integer('year'),
    albumType: text('album_type'),
    expectedTracks: integer('expected_tracks'),
    tracksLoaded: integer('tracks_loaded', { mode: 'boolean' }).notNull().default(true),
    metadataState: text('metadata_state').notNull().default('indexed'),
    resolutionError: text('resolution_error')
  },
  (t) => ({
    bySnapshot: index('idx_music_spotify_entity_release_snapshot').on(t.snapshotId),
    bySpotify: index('idx_music_spotify_entity_release_spotify').on(t.spotifyAlbumId),
    uniq: unique('uniq_music_spotify_entity_release').on(t.snapshotId, t.providerReleaseId)
  })
)

export const musicSpotifyEntityTrack = sqliteTable(
  'music_spotify_entity_track',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    releaseId: integer('release_id')
      .notNull()
      .references(() => musicSpotifyEntityRelease.id, { onDelete: 'cascade' }),
    providerTrackId: text('provider_track_id').notNull(),
    spotifyTrackId: text('spotify_track_id'),
    position: integer('position').notNull().default(0),
    title: text('title').notNull(),
    artistsJson: text('artists_json').notNull(),
    primaryArtist: text('primary_artist').notNull(),
    albumTitle: text('album_title').notNull(),
    duration: real('duration'),
    discNo: integer('disc_no'),
    trackNo: integer('track_no'),
    spotifyUrl: text('spotify_url'),
    rawJson: text('raw_json'),
    audioSourceUrl: text('audio_source_url'),
    allowUnverified: integer('allow_unverified', { mode: 'boolean' }).notNull().default(false),
    downloadError: text('download_error'),
    resolvedAudioUrl: text('resolved_audio_url'),
    matchConfirmed: integer('match_confirmed', { mode: 'boolean' }).notNull().default(false),
    matchedTrackId: integer('matched_track_id').references(() => musicTrack.id, {
      onDelete: 'set null'
    })
  },
  (t) => ({
    byRelease: index('idx_music_spotify_entity_track_release').on(t.releaseId),
    byMatch: index('idx_music_spotify_entity_track_match').on(t.matchedTrackId),
    uniq: unique('uniq_music_spotify_entity_track').on(t.releaseId, t.providerTrackId)
  })
)

export const musicSpotifyDownloadCandidate = sqliteTable(
  'music_spotify_download_candidate',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    playlistItemId: integer('playlist_item_id').references(() => musicSpotifyPlaylistItem.id, {
      onDelete: 'cascade'
    }),
    entityTrackId: integer('entity_track_id').references(() => musicSpotifyEntityTrack.id, {
      onDelete: 'cascade'
    }),
    localTrackId: integer('local_track_id')
      .notNull()
      .references(() => musicTrack.id, { onDelete: 'cascade' }),
    provider: text('provider').notNull(),
    sourceUrl: text('source_url'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({
    byLocal: index('idx_music_spotify_download_candidate_local').on(t.localTrackId),
    uniqPlaylist: unique('uniq_music_spotify_download_candidate_playlist').on(t.playlistItemId),
    uniqEntity: unique('uniq_music_spotify_download_candidate_entity').on(t.entityTrackId)
  })
)

export const musicSpotifyDownloadQueue = sqliteTable(
  'music_spotify_download_queue',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    sourceKind: text('source_kind').notNull(),
    snapshotId: integer('snapshot_id').references(() => musicSpotifyEntitySnapshot.id, {
      onDelete: 'cascade'
    }),
    playlistId: integer('playlist_id').references(() => musicSpotifyPlaylist.playlistId, {
      onDelete: 'cascade'
    }),
    position: integer('position').notNull().default(0),
    state: text('state').notNull().default('queued'),
    allowMismatch: integer('allow_mismatch', { mode: 'boolean' }).notNull().default(false),
    continueAfter: integer('continue_after', { mode: 'boolean' }).notNull().default(false),
    lastError: text('last_error'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`),
    completedAt: text('completed_at')
  },
  (t) => ({
    byOrder: index('idx_music_spotify_download_queue_order').on(t.state, t.position, t.id),
    uniqSnapshot: unique('uniq_music_spotify_download_queue_snapshot').on(t.snapshotId),
    uniqPlaylist: unique('uniq_music_spotify_download_queue_playlist').on(t.playlistId)
  })
)

export const musicSpotifyDownloadQueueSelection = sqliteTable(
  'music_spotify_download_queue_selection',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    queueId: integer('queue_id')
      .notNull()
      .references(() => musicSpotifyDownloadQueue.id, { onDelete: 'cascade' }),
    releaseId: integer('release_id').references(() => musicSpotifyEntityRelease.id, {
      onDelete: 'cascade'
    }),
    playlistItemId: integer('playlist_item_id').references(() => musicSpotifyPlaylistItem.id, {
      onDelete: 'cascade'
    }),
    position: integer('position').notNull().default(0)
  },
  (t) => ({
    byQueue: index('idx_music_spotify_download_queue_selection_queue').on(
      t.queueId,
      t.position,
      t.id
    ),
    uniqRelease: unique('uniq_music_spotify_download_queue_selection_release').on(
      t.queueId,
      t.releaseId
    ),
    uniqPlaylistItem: unique('uniq_music_spotify_download_queue_selection_playlist_item').on(
      t.queueId,
      t.playlistItemId
    )
  })
)

export const musicPlayLog = sqliteTable(
  'music_play_log',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    trackId: integer('track_id')
      .notNull()
      .references(() => musicTrack.id, { onDelete: 'cascade' }),
    playedAt: text('played_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    duration: real('duration')
  },
  (t) => ({
    byTrack: index('idx_music_play_log_track').on(t.trackId),
    byPlayed: index('idx_music_play_log_played').on(t.playedAt)
  })
)

export const quizSession = sqliteTable(
  'quiz_session',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    kind: text('kind').notNull(),
    score: integer('score').notNull(),
    total: integer('total').notNull(),
    bestStreak: integer('best_streak').notNull().default(0),
    settings: text('settings'),
    playedAt: text('played_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byKind: index('idx_quiz_session_kind').on(t.kind, t.playedAt)
  })
)

// ---------------------------------------------------------------------------
// Daily / weekly checklist — board rows, rule history, custom items, skips and
// the activity log. The built-in catalog is code (src/shared/checklist.ts).
// ---------------------------------------------------------------------------
export const checklistTask = sqliteTable(
  'checklist_task',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    taskKey: text('task_key').notNull(),
    cadence: text('cadence').notNull(),
    target: integer('target'),
    days: integer('days'),
    sortOrder: integer('sort_order').notNull().default(0),
    removedAt: text('removed_at'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    uniq: unique('uniq_checklist_task').on(t.taskKey, t.cadence)
  })
)

export const checklistLog = sqliteTable(
  'checklist_log',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    taskKey: text('task_key').notNull(),
    cadence: text('cadence').notNull(),
    periodKey: text('period_key').notNull(),
    mediaId: integer('media_id'),
    payload: text('payload'),
    amount: integer('amount').notNull().default(1),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byTask: index('idx_checklist_log_task').on(t.taskKey, t.cadence, t.periodKey)
  })
)

export const checklistRule = sqliteTable(
  'checklist_rule',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    taskId: integer('task_id').notNull(),
    fromDay: text('from_day').notNull(),
    target: integer('target'),
    days: integer('days'),
    active: integer('active').notNull().default(1)
  },
  (t) => ({
    uniq: unique('uniq_checklist_rule').on(t.taskId, t.fromDay)
  })
)

export const checklistCustom = sqliteTable('checklist_custom', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  label: text('label').notNull(),
  unit: text('unit'),
  target: integer('target').notNull().default(1),
  note: text('note'),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const checklistSkip = sqliteTable(
  'checklist_skip',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    taskId: integer('task_id').notNull().default(0),
    cadence: text('cadence').notNull(),
    periodKey: text('period_key').notNull(),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    uniq: unique('uniq_checklist_skip').on(t.taskId, t.cadence, t.periodKey)
  })
)

// ---------------------------------------------------------------------------
// English dictionary — saved (word, chosen definition) rows. Not part of the
// jp_* SRS: a plain personal word list.
// ---------------------------------------------------------------------------
export const enWord = sqliteTable(
  'en_word',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    word: text('word').notNull(),
    phonetic: text('phonetic'),
    pos: text('pos'),
    meaning: text('meaning').notNull(),
    example: text('example'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    // SRS state; written only by submitReview (see src/shared/srs.ts)
    status: text('status').notNull().default('new'),
    learningStep: integer('learning_step').notNull().default(0),
    dueAt: text('due_at'),
    intervalDays: real('interval_days').notNull().default(0),
    ease: real('ease').notNull().default(2.5),
    reps: integer('reps').notNull().default(0),
    lapses: integer('lapses').notNull().default(0),
    lastReviewedAt: text('last_reviewed_at'),
    stability: real('stability'),
    fsrsDifficulty: real('fsrs_difficulty')
  },
  // idx_en_word_due is deliberately ABSENT here, matching init.sql:804: it must
  // be created only by runMigrations (connection.ts:140), after the 8 SRS
  // columns are ensured. Creating it alongside the table is the exact shape
  // that crashed live pre-SRS databases on the English-SRS release.
  (t) => ({
    byWord: index('idx_en_word_word').on(t.word)
  })
)

export const enReviewLog = sqliteTable(
  'en_review_log',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    wordId: integer('word_id')
      .notNull()
      .references(() => enWord.id, { onDelete: 'cascade' }),
    grade: text('grade').notNull(),
    reviewedAt: text('reviewed_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    intervalDays: real('interval_days').notNull(),
    ease: real('ease').notNull(),
    stateBefore: text('state_before'),
    elapsedDays: real('elapsed_days'),
    scheduledDays: real('scheduled_days')
  },
  (t) => ({
    byWord: index('idx_en_review_log_word').on(t.wordId),
    byTime: index('idx_en_review_log_time').on(t.reviewedAt)
  })
)

// English writing practice: one row per graded submission. feedback = JSON
// EnWritingFeedback; prompt content is code (src/shared/english/).
export const enWriting = sqliteTable(
  'en_writing',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    promptKey: text('prompt_key').notNull(),
    promptTitle: text('prompt_title').notNull(),
    submission: text('submission').notNull(),
    feedback: text('feedback').notNull(),
    score: real('score'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byTime: index('idx_en_writing_time').on(t.createdAt)
  })
)

// ---------------------------------------------------------------------------
// Programming learn section — lesson completion only; the course/lesson content
// itself is code (src/shared/programming/), not a table.
// ---------------------------------------------------------------------------
export const progProgress = sqliteTable('prog_progress', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  lessonKey: text('lesson_key').notNull().unique(),
  completedAt: text('completed_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const progAttempt = sqliteTable(
  'prog_attempt',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    lessonKey: text('lesson_key').notNull(),
    score: integer('score').notNull(),
    total: integer('total').notNull(),
    at: text('at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byLesson: index('idx_prog_attempt_lesson').on(t.lessonKey)
  })
)

export const progCliMiss = sqliteTable('prog_cli_miss', {
  cmdKey: text('cmd_key').primaryKey(),
  misses: integer('misses').notNull().default(0),
  lastAt: text('last_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const progSolve = sqliteTable(
  'prog_solve',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    kind: text('kind').notNull(),
    key: text('key').notNull(),
    best: integer('best'),
    answer: text('answer'),
    solvedAt: text('solved_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    kindKey: uniqueIndex('prog_solve_kind_key').on(t.kind, t.key)
  })
)

// ---------------------------------------------------------------------------
// Ghost reviews — echoes of lapsed cards (see japaneseRepo ghostQueue). No FK
// by design; cleanup is manual (the jp_card.source_media_id precedent).
// ---------------------------------------------------------------------------
// Built-in lessons/cards the content sync skips (see init.sql).
export const jpSeedTombstone = sqliteTable('jp_seed_tombstone', {
  seedKey: text('seed_key').primaryKey(),
  // 'user' (deleted in the app) | 'backfill' (missing when keys were assigned)
  source: text('source').notNull().default('user'),
  removedAt: text('removed_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const jpGhost = sqliteTable('jp_ghost', {
  cardId: integer('card_id').primaryKey(),
  remaining: integer('remaining').notNull().default(3),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

// ---------------------------------------------------------------------------
// Wrestling — a Wikipedia-sourced wiki (events / matches / wrestlers / stables)
// plus a local collection of files attached per event. Deliberately NOT
// media_item rows: this is reference data at a scale a personal library
// shouldn't absorb. Promotion vocabulary is code (src/shared/wrestling.ts).
// ---------------------------------------------------------------------------
export const wrestlingEvent = sqliteTable(
  'wrestling_event',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    promotion: text('promotion').notNull(),
    name: text('name').notNull(),
    // Canonical article title AFTER redirect resolution — the dedup key.
    wikiTitle: text('wiki_title').unique(),
    series: text('series'),
    eventDate: text('event_date'),
    venue: text('venue'),
    city: text('city'),
    attendance: integer('attendance'),
    buyrate: text('buyrate'),
    tagline: text('tagline'),
    posterPath: text('poster_path'),
    lead: text('lead'),
    localDir: text('local_dir'),
    favorite: integer('favorite').notNull().default(0),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byPromo: index('idx_wrestling_event_promo').on(t.promotion, t.eventDate)
  })
)

export const wrestlingMatch = sqliteTable(
  'wrestling_match',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    // Nullable: a loose match is one you own with no PPV behind it.
    eventId: integer('event_id').references(() => wrestlingEvent.id, { onDelete: 'cascade' }),
    showLabel: text('show_label'),
    matchDate: text('match_date'),
    sortOrder: integer('sort_order').notNull().default(0),
    // Denormalized "X vs. Y" — list_item renders through a fixed name column.
    title: text('title').notNull(),
    resultText: text('result_text'),
    stipulation: text('stipulation'),
    championship: text('championship'),
    durationSeconds: integer('duration_seconds'),
    outcome: text('outcome').notNull().default('unknown'),
    // How it ended ("pinfall", "submission"), from the results cell's own tail.
    method: text('method'),
    cardSlot: text('card_slot'),
    // The results table's |caption ("Night 1") — a multi-night event is two
    // adjacent tables flattened into one card.
    cardLabel: text('card_label'),
    // Personal layer: 0-5 stars, survives re-import.
    rating: real('rating'),
    favorite: integer('favorite').notNull().default(0),
    // Soft link to wrestling_video — no FK, so a detach can't cascade the wiki row.
    videoId: integer('video_id'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byEvent: index('idx_wrestling_match_event').on(t.eventId, t.sortOrder),
    byRating: index('idx_wrestling_match_rating').on(t.rating)
  })
)

export const wrestlingWrestler = sqliteTable(
  'wrestling_wrestler',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    wikiTitle: text('wiki_title').unique(),
    realName: text('real_name'),
    birthDate: text('birth_date'),
    debutYear: integer('debut_year'),
    billedFrom: text('billed_from'),
    height: text('height'),
    photoPath: text('photo_path'),
    bio: text('bio'),
    // null = stub created from a card link, never fetched.
    detailFetchedAt: text('detail_fetched_at'),
    favorite: integer('favorite').notNull().default(0),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byName: index('idx_wrestling_wrestler_name').on(t.name)
  })
)

// The redirect memo for events AND wrestlers: every title ever seen -> its
// canonical article title. Not keyed to a row, because aliases are learned
// before the rows they point at exist.
export const wrestlingAlias = sqliteTable('wrestling_alias', {
  aliasTitle: text('alias_title').primaryKey(),
  canonicalTitle: text('canonical_title').notNull()
})

export const wrestlingMatchParticipant = sqliteTable(
  'wrestling_match_participant',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    matchId: integer('match_id')
      .notNull()
      .references(() => wrestlingMatch.id, { onDelete: 'cascade' }),
    wrestlerId: integer('wrestler_id')
      .notNull()
      .references(() => wrestlingWrestler.id, { onDelete: 'cascade' }),
    // 0 = winning side when the match had one.
    side: integer('side').notNull().default(0),
    won: integer('won').notNull().default(0),
    isChampion: integer('is_champion').notNull().default(0),
    teamName: text('team_name'),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    byMatch: index('idx_wrestling_participant_match').on(t.matchId),
    byWrestler: index('idx_wrestling_participant_wrestler').on(t.wrestlerId)
  })
)

// Championships and accomplishments, straight off the wrestler's article.
export const wrestlingHonour = sqliteTable(
  'wrestling_honour',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    wrestlerId: integer('wrestler_id')
      .notNull()
      .references(() => wrestlingWrestler.id, { onDelete: 'cascade' }),
    org: text('org').notNull(),
    title: text('title').notNull(),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({ byWrestler: index('idx_wrestling_honour_wrestler').on(t.wrestlerId) })
)

export const wrestlingStable = sqliteTable('wrestling_stable', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  wikiTitle: text('wiki_title').unique(),
  promotion: text('promotion'),
  lead: text('lead'),
  imagePath: text('image_path'),
  favorite: integer('favorite').notNull().default(0),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(datetime('now'))`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(datetime('now'))`)
})

export const wrestlingStableMember = sqliteTable(
  'wrestling_stable_member',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    stableId: integer('stable_id')
      .notNull()
      .references(() => wrestlingStable.id, { onDelete: 'cascade' }),
    wrestlerId: integer('wrestler_id')
      .notNull()
      .references(() => wrestlingWrestler.id, { onDelete: 'cascade' }),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    uniq: unique('uniq_wrestling_stable_member').on(t.stableId, t.wrestlerId)
  })
)

// Mirrors video_file's column grouping: identity + freshness / ffprobe
// snapshot / user state the scanner never writes. Personal → dropped on export.
export const wrestlingVideo = sqliteTable(
  'wrestling_video',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    // NULL for a loose match's file.
    eventId: integer('event_id').references(() => wrestlingEvent.id, { onDelete: 'cascade' }),
    filePath: text('file_path').notNull(),
    title: text('title').notNull(),
    number: real('number'),
    // Unused for wrestling — kept so the generalized scanner shares one upsert
    // with video_file rather than forking it.
    season: integer('season'),
    sortOrder: integer('sort_order').notNull().default(0),
    fileMtime: integer('file_mtime'),
    fileSize: integer('file_size'),
    duration: real('duration'),
    width: integer('width'),
    height: integer('height'),
    videoCodec: text('video_codec'),
    audioCodec: text('audio_codec'),
    container: text('container'),
    playability: text('playability'),
    resumeSeconds: real('resume_seconds'),
    watchedAt: text('watched_at'),
    createdAt: text('created_at')
      .notNull()
      .default(sql`(datetime('now'))`),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`)
  },
  (t) => ({
    byEvent: index('idx_wrestling_video_event').on(t.eventId),
    uniq: unique('uniq_wrestling_video_path').on(t.eventId, t.filePath)
  })
)

// ---------------------------------------------------------------------------
// Football Archive — standalone historical graph, source-integrity evidence,
// and a small private journal/media layer. Every table is export-excluded.
// ---------------------------------------------------------------------------
export const footballCompetition = sqliteTable(
  'football_competition',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    key: text('key').notNull().unique(),
    name: text('name').notNull(),
    shortName: text('short_name'),
    country: text('country'),
    scope: text('scope').notNull(),
    format: text('format').notNull(),
    startYear: integer('start_year'),
    lineageNote: text('lineage_note'),
    summary: text('summary'),
    currentSeasonId: integer('current_season_id'),
    imagePath: text('image_path'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
  }
)

export const footballEra = sqliteTable(
  'football_era',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    competitionId: integer('competition_id')
      .notNull()
      .references(() => footballCompetition.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    startSeason: text('start_season'),
    endSeason: text('end_season'),
    pointsWin: integer('points_win'),
    pointsDraw: integer('points_draw'),
    rankRules: text('rank_rules'),
    narrative: text('narrative'),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    byCompetition: index('idx_football_era_competition').on(t.competitionId, t.sortOrder),
    uniq: unique('uniq_football_era').on(t.competitionId, t.name, t.startSeason)
  })
)

export const footballSeason = sqliteTable(
  'football_season',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    competitionId: integer('competition_id')
      .notNull()
      .references(() => footballCompetition.id, { onDelete: 'cascade' }),
    key: text('key').notNull(),
    label: text('label').notNull(),
    startDate: text('start_date'),
    endDate: text('end_date'),
    status: text('status').notNull().default('complete'),
    editionNumber: integer('edition_number'),
    teamCount: integer('team_count'),
    championVerified: integer('champion_verified').notNull().default(0),
    narrative: text('narrative'),
    dataRevision: text('data_revision'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({
    byCompetition: index('idx_football_season_competition').on(t.competitionId, t.startDate),
    uniq: unique('uniq_football_season_key').on(t.competitionId, t.key)
  })
)

export const footballStage = sqliteTable(
  'football_stage',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    seasonId: integer('season_id')
      .notNull()
      .references(() => footballSeason.id, { onDelete: 'cascade' }),
    parentId: integer('parent_id'),
    key: text('key').notNull(),
    name: text('name').notNull(),
    kind: text('kind').notNull(),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    bySeason: index('idx_football_stage_season').on(t.seasonId, t.sortOrder),
    uniq: unique('uniq_football_stage_key').on(t.seasonId, t.key)
  })
)

export const footballTeam = sqliteTable(
  'football_team',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    shortName: text('short_name'),
    country: text('country'),
    foundedYear: integer('founded_year'),
    isNational: integer('is_national').notNull().default(0),
    bio: text('bio'),
    imagePath: text('image_path'),
    primaryColor: text('primary_color'),
    secondaryColor: text('secondary_color'),
    venue: text('venue'),
    venueCapacity: integer('venue_capacity'),
    enrichmentState: text('enrichment_state').notNull().default('not_requested'),
    enrichedAt: text('enriched_at'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({ byName: index('idx_football_team_name').on(t.name) })
)

export const footballPerson = sqliteTable(
  'football_person',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    role: text('role').notNull(),
    birthDate: text('birth_date'),
    deathDate: text('death_date'),
    nationality: text('nationality'),
    bio: text('bio'),
    imagePath: text('image_path'),
    position: text('position'),
    heightCm: integer('height_cm'),
    birthPlace: text('birth_place'),
    foot: text('foot'),
    enrichmentState: text('enrichment_state').notNull().default('not_requested'),
    enrichedAt: text('enriched_at'),
    quizPack: integer('quiz_pack').notNull().default(0),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({ byName: index('idx_football_person_name').on(t.name) })
)

export const footballTenure = sqliteTable(
  'football_tenure',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    personId: integer('person_id')
      .notNull()
      .references(() => footballPerson.id, { onDelete: 'cascade' }),
    teamId: integer('team_id')
      .notNull()
      .references(() => footballTeam.id, { onDelete: 'cascade' }),
    role: text('role').notNull(),
    startDate: text('start_date'),
    endDate: text('end_date'),
    loan: integer('loan').notNull().default(0),
    appearances: integer('appearances'),
    goals: integer('goals'),
    verified: integer('verified').notNull().default(0),
    complete: integer('complete').notNull().default(0),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    byPerson: index('idx_football_tenure_person').on(t.personId, t.role, t.sortOrder),
    byTeam: index('idx_football_tenure_team').on(t.teamId, t.role)
  })
)

export const footballMatch = sqliteTable(
  'football_match',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    seasonId: integer('season_id')
      .notNull()
      .references(() => footballSeason.id, { onDelete: 'cascade' }),
    stageId: integer('stage_id').references(() => footballStage.id, { onDelete: 'set null' }),
    homeTeamId: integer('home_team_id')
      .notNull()
      .references(() => footballTeam.id, { onDelete: 'restrict' }),
    awayTeamId: integer('away_team_id')
      .notNull()
      .references(() => footballTeam.id, { onDelete: 'restrict' }),
    kickoffAt: text('kickoff_at'),
    matchDate: text('match_date').notNull(),
    round: text('round'),
    status: text('status').notNull().default('scheduled'),
    homeScore: integer('home_score'),
    awayScore: integer('away_score'),
    homeHalftime: integer('home_halftime'),
    awayHalftime: integer('away_halftime'),
    homeExtraTime: integer('home_extra_time'),
    awayExtraTime: integer('away_extra_time'),
    homePenalties: integer('home_penalties'),
    awayPenalties: integer('away_penalties'),
    aggregateHome: integer('aggregate_home'),
    aggregateAway: integer('aggregate_away'),
    awarded: integer('awarded').notNull().default(0),
    venue: text('venue'),
    city: text('city'),
    attendance: integer('attendance'),
    referee: text('referee'),
    homeFormation: text('home_formation'),
    awayFormation: text('away_formation'),
    homeManager: text('home_manager'),
    awayManager: text('away_manager'),
    eventCoverage: text('event_coverage').notNull().default('not_supplied'),
    lineupCoverage: text('lineup_coverage').notNull().default('not_supplied'),
    conflicted: integer('conflicted').notNull().default(0),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({
    bySeason: index('idx_football_match_season').on(t.seasonId, t.matchDate),
    byHome: index('idx_football_match_home').on(t.homeTeamId, t.matchDate),
    byAway: index('idx_football_match_away').on(t.awayTeamId, t.matchDate),
    byDay: index('idx_football_match_day').on(sql`substr(${t.matchDate}, 6, 5)`)
  })
)

export const footballLineup = sqliteTable(
  'football_lineup',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    matchId: integer('match_id')
      .notNull()
      .references(() => footballMatch.id, { onDelete: 'cascade' }),
    teamId: integer('team_id')
      .notNull()
      .references(() => footballTeam.id, { onDelete: 'cascade' }),
    personId: integer('person_id')
      .notNull()
      .references(() => footballPerson.id, { onDelete: 'cascade' }),
    role: text('role').notNull().default('player'),
    starter: integer('starter').notNull().default(0),
    shirt: integer('shirt'),
    position: text('position'),
    captain: integer('captain').notNull().default(0),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    byMatch: index('idx_football_lineup_match').on(t.matchId, t.teamId, t.sortOrder),
    byPerson: index('idx_football_lineup_person').on(t.personId),
    uniq: unique('uniq_football_lineup').on(t.matchId, t.teamId, t.personId, t.role)
  })
)

export const footballEvent = sqliteTable(
  'football_event',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    matchId: integer('match_id')
      .notNull()
      .references(() => footballMatch.id, { onDelete: 'cascade' }),
    teamId: integer('team_id').references(() => footballTeam.id, { onDelete: 'set null' }),
    personId: integer('person_id').references(() => footballPerson.id, {
      onDelete: 'set null'
    }),
    relatedPersonId: integer('related_person_id').references(() => footballPerson.id, {
      onDelete: 'set null'
    }),
    type: text('type').notNull(),
    detail: text('detail'),
    minute: integer('minute'),
    extraMinute: integer('extra_minute'),
    ownGoal: integer('own_goal').notNull().default(0),
    penalty: integer('penalty').notNull().default(0),
    scoreHome: integer('score_home'),
    scoreAway: integer('score_away'),
    sortOrder: integer('sort_order').notNull().default(0),
    source: text('source'),
    personName: text('person_name'),
    relatedPersonName: text('related_person_name')
  },
  (t) => ({
    byMatch: index('idx_football_event_match').on(t.matchId, t.sortOrder),
    byPerson: index('idx_football_event_person').on(t.personId),
    byRelated: index('idx_football_event_related').on(t.relatedPersonId),
    byTeam: index('idx_football_event_team').on(t.teamId, t.type)
  })
)

export const footballStanding = sqliteTable(
  'football_standing',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    seasonId: integer('season_id')
      .notNull()
      .references(() => footballSeason.id, { onDelete: 'cascade' }),
    stageId: integer('stage_id').references(() => footballStage.id, { onDelete: 'cascade' }),
    teamId: integer('team_id')
      .notNull()
      .references(() => footballTeam.id, { onDelete: 'cascade' }),
    rank: integer('rank'),
    rankOfficial: integer('rank_official').notNull().default(0),
    played: integer('played').notNull(),
    won: integer('won').notNull(),
    drawn: integer('drawn').notNull(),
    lost: integer('lost').notNull(),
    goalsFor: integer('goals_for').notNull(),
    goalsAgainst: integer('goals_against').notNull(),
    goalDifference: integer('goal_difference').notNull(),
    points: integer('points').notNull(),
    deduction: integer('deduction').notNull().default(0),
    note: text('note')
  },
  (t) => ({
    bySeason: index('idx_football_standing_season').on(t.seasonId, t.stageId, t.rank),
    uniq: unique('uniq_football_standing').on(t.seasonId, t.stageId, t.teamId)
  })
)

export const footballHonour = sqliteTable(
  'football_honour',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    competitionId: integer('competition_id')
      .notNull()
      .references(() => footballCompetition.id, { onDelete: 'cascade' }),
    seasonId: integer('season_id').references(() => footballSeason.id, { onDelete: 'cascade' }),
    teamId: integer('team_id').references(() => footballTeam.id, { onDelete: 'cascade' }),
    personId: integer('person_id').references(() => footballPerson.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    placement: text('placement').notNull(),
    verified: integer('verified').notNull().default(0),
    shared: integer('shared').notNull().default(0),
    sortOrder: integer('sort_order').notNull().default(0)
  },
  (t) => ({
    bySeason: index('idx_football_honour_season').on(t.seasonId, t.placement),
    byTeam: index('idx_football_honour_team').on(t.teamId),
    byPerson: index('idx_football_honour_person').on(t.personId)
  })
)

export const footballTransfer = sqliteTable(
  'football_transfer',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    personId: integer('person_id')
      .notNull()
      .references(() => footballPerson.id, { onDelete: 'cascade' }),
    transferDate: text('transfer_date'),
    season: text('season'),
    fromTeamId: integer('from_team_id').references(() => footballTeam.id, { onDelete: 'set null' }),
    toTeamId: integer('to_team_id').references(() => footballTeam.id, { onDelete: 'set null' }),
    fromTeam: text('from_team').notNull(),
    toTeam: text('to_team').notNull(),
    fee: integer('fee'),
    marketValue: integer('market_value'),
    source: text('source').notNull(),
    externalId: text('external_id').notNull()
  },
  (t) => ({
    bySource: uniqueIndex('football_transfer_source_external_id_unique').on(t.source, t.externalId),
    byPerson: index('idx_football_transfer_person').on(t.personId, t.transferDate),
    byFrom: index('idx_football_transfer_from').on(t.fromTeamId),
    byTo: index('idx_football_transfer_to').on(t.toTeamId)
  })
)

export const footballAlias = sqliteTable(
  'football_alias',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull(),
    source: text('source').notNull(),
    alias: text('alias').notNull(),
    normalized: text('normalized').notNull(),
    externalId: text('external_id')
  },
  (t) => ({
    byLookup: index('idx_football_alias_lookup').on(t.entityKind, t.source, t.normalized),
    byNormalized: index('idx_football_alias_normalized').on(t.entityKind, t.normalized),
    uniq: unique('uniq_football_alias').on(t.entityKind, t.source, t.normalized, t.externalId)
  })
)

export const footballSourceRef = sqliteTable(
  'football_source_ref',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull(),
    source: text('source').notNull(),
    externalId: text('external_id').notNull(),
    sourceUrl: text('source_url'),
    revision: text('revision'),
    checksum: text('checksum'),
    rawFingerprint: text('raw_fingerprint'),
    fetchedAt: text('fetched_at')
  },
  (t) => ({
    byEntity: index('idx_football_source_ref_entity').on(t.entityKind, t.entityId),
    uniq: unique('uniq_football_source_ref').on(t.entityKind, t.source, t.externalId)
  })
)

export const footballAssertion = sqliteTable(
  'football_assertion',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull(),
    facet: text('facet').notNull(),
    value: text('value'),
    source: text('source').notNull(),
    sourceRefId: integer('source_ref_id').references(() => footballSourceRef.id, {
      onDelete: 'set null'
    }),
    status: text('status').notNull().default('accepted'),
    confidence: real('confidence'),
    observedAt: text('observed_at')
  },
  (t) => ({
    byEntity: index('idx_football_assertion_entity').on(t.entityKind, t.entityId, t.facet),
    uniq: unique('uniq_football_assertion').on(
      t.entityKind,
      t.entityId,
      t.facet,
      t.source,
      t.value
    )
  })
)

export const footballCoverage = sqliteTable(
  'football_coverage',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    competitionId: integer('competition_id').references(() => footballCompetition.id, {
      onDelete: 'cascade'
    }),
    seasonId: integer('season_id').references(() => footballSeason.id, { onDelete: 'cascade' }),
    source: text('source').notNull(),
    facet: text('facet').notNull(),
    state: text('state').notNull(),
    itemCount: integer('item_count'),
    expectedCount: integer('expected_count'),
    note: text('note'),
    revision: text('revision'),
    checkedAt: text('checked_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({
    bySeason: index('idx_football_coverage_season').on(t.seasonId, t.facet),
    competitionUniq: uniqueIndex('uniq_football_coverage_competition')
      .on(t.competitionId, t.source, t.facet)
      .where(sql`${t.seasonId} IS NULL`),
    uniq: unique('uniq_football_coverage').on(
      t.competitionId,
      t.seasonId,
      t.source,
      t.facet
    )
  })
)

export const footballConflict = sqliteTable(
  'football_conflict',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id'),
    facet: text('facet').notNull(),
    sourceA: text('source_a').notNull(),
    valueA: text('value_a'),
    sourceB: text('source_b').notNull(),
    valueB: text('value_b'),
    status: text('status').notNull().default('open'),
    resolution: text('resolution'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    resolvedAt: text('resolved_at')
  },
  (t) => ({ byStatus: index('idx_football_conflict_status').on(t.status, t.entityKind) })
)

export const footballImportRun = sqliteTable(
  'football_import_run',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    kind: text('kind').notNull(),
    source: text('source').notNull(),
    competitionKey: text('competition_key'),
    seasonKey: text('season_key'),
    state: text('state').notNull(),
    version: text('version'),
    etag: text('etag'),
    checksum: text('checksum'),
    rawFingerprint: text('raw_fingerprint'),
    requestCount: integer('request_count').notNull().default(0),
    itemCount: integer('item_count').notNull().default(0),
    startedAt: text('started_at').notNull(),
    finishedAt: text('finished_at'),
    message: text('message')
  },
  (t) => ({ bySource: index('idx_football_import_run_source').on(t.source, t.startedAt) })
)

export const footballArticle = sqliteTable(
  'football_article',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull(),
    title: text('title').notNull(),
    body: text('body'),
    sourceUrl: text('source_url').notNull(),
    revision: text('revision'),
    license: text('license'),
    attribution: text('attribution'),
    state: text('state').notNull().default('not_requested'),
    fetchedAt: text('fetched_at')
  },
  (t) => ({
    byEntity: index('idx_football_article_entity').on(t.entityKind, t.entityId),
    uniq: unique('uniq_football_article').on(t.entityKind, t.entityId, t.sourceUrl)
  })
)

export const footballFavorite = sqliteTable(
  'football_favorite',
  {
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull(),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({ pk: primaryKey({ columns: [t.entityKind, t.entityId] }) })
)

export const footballMatchJournal = sqliteTable('football_match_journal', {
  matchId: integer('match_id')
    .primaryKey()
    .references(() => footballMatch.id, { onDelete: 'cascade' }),
  watchedAt: text('watched_at'),
  rating: real('rating'),
  note: text('note'),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
})

export const footballMedia = sqliteTable(
  'football_media',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title').notNull(),
    kind: text('kind').notNull(),
    localPath: text('local_path'),
    url: text('url'),
    note: text('note'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({ byKind: index('idx_football_media_kind').on(t.kind, t.createdAt) })
)

export const footballMediaLink = sqliteTable(
  'football_media_link',
  {
    mediaId: integer('media_id')
      .notNull()
      .references(() => footballMedia.id, { onDelete: 'cascade' }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull()
  },
  (t) => ({
    pk: primaryKey({ columns: [t.mediaId, t.entityKind, t.entityId] }),
    byEntity: index('idx_football_media_link_entity').on(t.entityKind, t.entityId)
  })
)

export const footballExternalLink = sqliteTable(
  'football_external_link',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entityKind: text('entity_kind').notNull(),
    entityId: integer('entity_id').notNull(),
    provider: text('provider').notNull(),
    label: text('label'),
    url: text('url').notNull(),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
  },
  (t) => ({
    byEntity: index('idx_football_external_link_entity').on(t.entityKind, t.entityId),
    uniq: unique('uniq_football_external_link').on(t.entityKind, t.entityId, t.provider, t.url)
  })
)

// Type-only mirror of the FTS5 virtual table declared in init.sql. Repositories
// use raw SQL; Drizzle never creates or queries this projection.
export const globalSearchFts = sqliteTable('global_search_fts', {
  kind: text('kind').notNull(),
  entityId: integer('entity_id').notNull(),
  name: text('name'),
  altName: text('alt_name')
})

export const musicSourceEvidence = sqliteTable('music_source_evidence', {
  sourceKind: text('source_kind').notNull(), sourceId: integer('source_id').notNull(),
  playlistItemId: integer('playlist_item_id').references(() => musicSpotifyPlaylistItem.id, { onDelete: 'cascade' }),
  entityTrackId: integer('entity_track_id').references(() => musicSpotifyEntityTrack.id, { onDelete: 'cascade' }),
  evidenceJson: text('evidence_json').notNull(), artifactToken: text('artifact_token'), phase: text('phase').notNull().default('selected'), approved: integer('approved').notNull().default(0),
  validated: integer('validated').notNull().default(0)
}, (t) => ({ pk: primaryKey({ columns: [t.sourceKind, t.sourceId] }) }))
export const musicUrlJob = sqliteTable('music_url_job', {
  queueId: integer('queue_id').primaryKey().references(() => musicSpotifyDownloadQueue.id, { onDelete: 'cascade' }),
  inputJson: text('input_json').notNull(), enumerationComplete: integer('enumeration_complete').notNull().default(0)
})
export const musicUrlItem = sqliteTable('music_url_item', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  queueId: integer('queue_id').notNull().references(() => musicUrlJob.queueId, { onDelete: 'cascade' }),
  sourceUrl: text('source_url').notNull(), title: text('title').notNull(), position: integer('position').notNull(),
  phase: text('phase').notNull().default('queued'), outputPath: text('output_path'),
  localTrackId: integer('local_track_id').references(() => musicTrack.id, { onDelete: 'set null' }), error: text('error'),
  occurrence: integer('occurrence').notNull().default(0)
}, (t) => ({ source: unique().on(t.queueId, t.sourceUrl, t.occurrence) }))

export const musicAudioSource = sqliteTable('music_audio_source', {
  sourceUrl: text('source_url').notNull(), localTrackId: integer('local_track_id').notNull().references(() => musicTrack.id, { onDelete: 'cascade' })
}, (t) => ({ pk: primaryKey({ columns: [t.sourceUrl, t.localTrackId] }) }))

// VN personal reading workspace. Self-parent ownership/cycle checks live in vnReadingRepo.
export const vnReadingNode = sqliteTable('vn_reading_node', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  parentId: integer('parent_id').references((): AnySQLiteColumn => vnReadingNode.id, { onDelete: 'set null' }),
  kind: text('kind').notNull(), title: text('title').notNull(),
  status: text('status').notNull().default('planned'), rating: real('rating'),
  notes: text('notes').notNull().default(''), completedOn: text('completed_on'),
  sortOrder: integer('sort_order').notNull().default(0)
}, (t) => ({ byMedia: index('idx_vn_reading_media').on(t.mediaId, t.sortOrder) }))
export const vnReadingResume = sqliteTable('vn_reading_resume', {
  mediaId: integer('media_id').primaryKey().references(() => mediaItem.id, { onDelete: 'cascade' }),
  nodeId: integer('node_id').references(() => vnReadingNode.id, { onDelete: 'set null' }),
  saveSlot: text('save_slot').notNull().default(''), recap: text('recap').notNull().default('')
})
export const vnNotebook = sqliteTable('vn_notebook', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  nodeId: integer('node_id').references(() => vnReadingNode.id, { onDelete: 'set null' }),
  entryDate: text('entry_date').notNull(), category: text('category').notNull(),
  body: text('body').notNull(), imageData: text('image_data')
}, (t) => ({ byMedia: index('idx_vn_notebook_media').on(t.mediaId, t.entryDate) }))

export const wrestlingJourney = sqliteTable('wrestling_journey', {
  id: integer('id').primaryKey({ autoIncrement: true }), title: text('title').notNull(),
  description: text('description').notNull().default(''), templateKey: text('template_key')
})
export const wrestlingJourneyStep = sqliteTable('wrestling_journey_step', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  journeyId: integer('journey_id').notNull().references(() => wrestlingJourney.id, { onDelete: 'cascade' }),
  kind: text('kind').notNull(),
  eventId: integer('event_id').references(() => wrestlingEvent.id, { onDelete: 'set null' }),
  matchId: integer('match_id').references(() => wrestlingMatch.id, { onDelete: 'set null' }),
  title: text('title').notNull(), stepDate: text('step_date'), notes: text('notes').notNull().default(''),
  sourceUrl: text('source_url').notNull().default(''), filePath: text('file_path'),
  sortOrder: integer('sort_order').notNull().default(0)
}, (t) => ({ byJourney: index('idx_journey_step').on(t.journeyId, t.sortOrder) }))
export const wrestlingJourneyViewing = sqliteTable('wrestling_journey_viewing', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  stepId: integer('step_id').notNull().references(() => wrestlingJourneyStep.id, { onDelete: 'cascade' }),
  watchedOn: text('watched_on').notNull(), notes: text('notes').notNull().default('')
}, (t) => ({ byStep: index('idx_journey_viewing').on(t.stepId) }))

export const wrestlingClip = sqliteTable('wrestling_clip', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(), kind: text('kind').notNull(), localPath: text('local_path').notNull(),
  note: text('note').notNull().default(''), framePath: text('frame_path'),
  favorite: integer('favorite').notNull().default(0),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({ byKind: index('idx_wrestling_clip_kind').on(t.kind, t.createdAt) }))
export const wrestlingClipLink = sqliteTable('wrestling_clip_link', {
  clipId: integer('clip_id').notNull().references(() => wrestlingClip.id, { onDelete: 'cascade' }),
  entityKind: text('entity_kind').notNull(), entityId: integer('entity_id'), promotionId: text('promotion_id')
}, (t) => ({
  byClip: index('idx_wrestling_clip_link_clip').on(t.clipId),
  byEntity: index('idx_wrestling_clip_link_entity').on(t.entityKind, t.entityId),
  byPromotion: index('idx_wrestling_clip_link_promotion').on(t.promotionId)
}))
export const wrestlingClipTag = sqliteTable('wrestling_clip_tag', {
  clipId: integer('clip_id').notNull().references(() => wrestlingClip.id, { onDelete: 'cascade' }),
  tag: text('tag').notNull()
}, (t) => ({ pk: primaryKey({ columns: [t.clipId, t.tag] }), byTag: index('idx_wrestling_clip_tag').on(t.tag) }))

export const vnTextCapture = sqliteTable('vn_text_capture', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  nodeId: integer('node_id').references(() => vnReadingNode.id, { onDelete: 'set null' }),
  title: text('title').notNull(), body: text('body').notNull(), fingerprint: text('fingerprint').notNull(), capturedOn: text('captured_on').notNull()
}, (t) => ({ byMedia: index('idx_vn_capture_media').on(t.mediaId, t.id), uniqueText: unique().on(t.mediaId, t.fingerprint) }))

export const vnReleaseCache = sqliteTable('vn_release_cache', {
  mediaId: integer('media_id').primaryKey().references(() => mediaItem.id, { onDelete: 'cascade' }),
  fetchedAt: text('fetched_at').notNull(),
  releasesJson: text('releases_json').notNull()
})
export const vnEdition = sqliteTable('vn_edition', {
  mediaId: integer('media_id').primaryKey().references(() => mediaItem.id, { onDelete: 'cascade' }),
  releaseId: text('release_id'),
  snapshotJson: text('snapshot_json'),
  notes: text('notes').notNull().default('')
})

// The edition of a book the user reads (personal); pages = the progress total.
export const bookEdition = sqliteTable('book_edition', {
  mediaId: integer('media_id').primaryKey().references(() => mediaItem.id, { onDelete: 'cascade' }),
  source: text('source').notNull(),
  editionId: text('edition_id').notNull(),
  pages: integer('pages'),
  snapshotJson: text('snapshot_json').notNull(),
  chosenAt: text('chosen_at').notNull().default(sql`(datetime('now'))`)
})

export const gamePlaythrough = sqliteTable('game_playthrough', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  title: text('title').notNull(), kind: text('kind').notNull(), state: text('state').notNull(),
  difficulty: text('difficulty').notNull().default(''), build: text('build').notNull().default(''),
  objective: text('objective').notNull().default(''), stoppedAt: text('stopped_at').notNull().default(''),
  notes: text('notes').notNull().default(''),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  byMedia: index('idx_game_playthrough_media').on(t.mediaId),
  active: uniqueIndex('idx_game_playthrough_active').on(t.mediaId).where(sql`${t.state}='active'`),
  kind: check('game_playthrough_kind', sql`${t.kind} IN ('first','replay','newGamePlus')`),
  state: check('game_playthrough_state', sql`${t.state} IN ('active','paused','completed')`)
}))
export const gamePlaythroughSession = sqliteTable('game_playthrough_session', {
  sessionId: integer('session_id').primaryKey().references(() => gameSession.id, { onDelete: 'cascade' }),
  runId: integer('run_id').notNull().references(() => gamePlaythrough.id, { onDelete: 'cascade' })
}, (t) => ({ byRun: index('idx_game_playthrough_session_run').on(t.runId) }))
export const gamePlaythroughNote = sqliteTable('game_playthrough_note', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  runId: integer('run_id').notNull().references(() => gamePlaythrough.id, { onDelete: 'cascade' }),
  entryDate: text('entry_date').notNull(), body: text('body').notNull()
}, (t) => ({ byRun: index('idx_game_playthrough_note_run').on(t.runId, t.entryDate) }))
export const musicTrackPersonal = sqliteTable('music_track_personal', {
  trackId: integer('track_id').primaryKey().references(() => musicTrack.id, { onDelete: 'cascade' }),
  standout: integer('standout').notNull().default(0), tagsJson: text('tags_json').notNull().default('[]')
}, (t) => ({ standout: check('music_track_personal_standout', sql`${t.standout} IN (0,1)`) }))
export const musicTrackGenre = sqliteTable('music_track_genre', {
  trackId: integer('track_id').notNull().references(() => musicTrack.id, { onDelete: 'cascade' }),
  genre: text('genre').notNull()
}, (t) => ({
  pk: primaryKey({ columns: [t.trackId, t.genre] }),
  byGenre: index('idx_music_track_genre').on(t.genre)
}))
export const musicTrackLyrics = sqliteTable('music_track_lyrics', {
  trackId: integer('track_id').primaryKey().references(() => musicTrack.id, { onDelete: 'cascade' }),
  state: text('state').notNull(),
  synced: text('synced'),
  plain: text('plain'),
  source: text('source'),
  fetchedAt: text('fetched_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  state: check('music_track_lyrics_state', sql`${t.state} IN ('found','instrumental','missing')`),
  source: check('music_track_lyrics_source', sql`${t.source} IN ('embedded','lrclib')`)
}))
// Type-only mirror of the lyrics search FTS5 table (rowid = track id).
export const musicLyricsFts = sqliteTable('music_lyrics_fts', {
  body: text('body')
})
export const musicSmartPlaylist = sqliteTable('music_smart_playlist', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(), description: text('description').notNull().default(''),
  rulesJson: text('rules_json').notNull()
})

// ---- History personal layer (content itself is src/shared/history/content) ----
export const historyMark = sqliteTable('history_mark', {
  ref: text('ref').primaryKey(),
  readAt: text('read_at'),
  favorite: integer('favorite').notNull().default(0),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  favorite: check('history_mark_favorite', sql`${t.favorite} IN (0,1)`)
}))
export const historyNote = sqliteTable('history_note', {
  ref: text('ref').primaryKey(),
  body: text('body').notNull(),
  kind: text('kind').notNull().default('note'),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  kind: check('history_note_kind', sql`${t.kind} IN ('note','correction')`)
}))
export const historyRequest = sqliteTable('history_request', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  query: text('query').notNull(),
  body: text('body').notNull().default(''),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  doneAt: text('done_at')
})
export const historyMediaLink = sqliteTable('history_media_link', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  ref: text('ref').notNull(),
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  kind: text('kind').notNull(),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  uniq: unique().on(t.ref, t.mediaId, t.kind),
  byMedia: index('idx_history_media_link_media').on(t.mediaId)
}))
export const historyArchive = sqliteTable('history_archive', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  ref: text('ref').notNull(),
  kind: text('kind').notNull(),
  relPath: text('rel_path').notNull(),
  title: text('title').notNull(),
  credit: text('credit'),
  license: text('license'),
  page: text('page'),
  suggestionKey: text('suggestion_key').unique(),
  sha256: text('sha256'),
  bytes: integer('bytes'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  kind: check('history_archive_kind', sql`${t.kind} IN ('video','audio','image','document')`),
  byRef: index('idx_history_archive_ref').on(t.ref)
}))
export const historyUserEntity = sqliteTable('history_user_entity', {
  id: text('id').primaryKey(),
  kind: text('kind').notNull(),
  json: text('json').notNull(),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  id: check('history_user_entity_id', sql`${t.id} LIKE 'my-%'`),
  kind: check('history_user_entity_kind', sql`${t.kind} IN ('event','person','period','place','source','interpretation')`)
}))
export const mediaMusicLink = sqliteTable('media_music_link', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mediaId: integer('media_id').references(() => mediaItem.id, { onDelete: 'cascade' }),
  wrestlerId: integer('wrestler_id').references(() => wrestlingWrestler.id, { onDelete: 'cascade' }),
  kind: text('kind').notNull(),
  albumId: integer('album_id').references(() => musicAlbum.id, { onDelete: 'set null' }),
  trackId: integer('track_id').references(() => musicTrack.id, { onDelete: 'set null' }),
  themeExternalId: text('theme_external_id'),
  label: text('label').notNull().default(''),
  sortOrder: integer('sort_order').notNull().default(0),
  snapArtist: text('snap_artist').notNull(),
  snapAlbum: text('snap_album').notNull(),
  snapTitle: text('snap_title'),
  snapDuration: real('snap_duration'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  kind: check('media_music_link_kind', sql`${t.kind} IN ('album','track')`),
  owner: check('media_music_link_owner', sql`(${t.mediaId} IS NOT NULL) + (${t.wrestlerId} IS NOT NULL) = 1`),
  trackOnly: check(
    'media_music_link_track_only',
    sql`${t.kind} = 'track' OR (${t.trackId} IS NULL AND ${t.themeExternalId} IS NULL AND ${t.snapTitle} IS NULL)`
  ),
  albumOnly: check('media_music_link_album_only', sql`${t.kind} = 'album' OR ${t.albumId} IS NULL`),
  themeMedia: check('media_music_link_theme_media', sql`${t.themeExternalId} IS NULL OR ${t.mediaId} IS NOT NULL`),
  byMedia: index('idx_media_music_link_media').on(t.mediaId),
  byWrestler: index('idx_media_music_link_wrestler').on(t.wrestlerId),
  byAlbum: index('idx_media_music_link_album').on(t.albumId),
  byTrack: index('idx_media_music_link_track').on(t.trackId)
}))

// ---- quotes ----
export const quote = sqliteTable('quote', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  text: text('text').notNull(),
  furigana: text('furigana'),
  translation: text('translation'),
  mediaId: integer('media_id'),
  characterId: integer('character_id'),
  personId: integer('person_id'),
  wrestlerId: integer('wrestler_id'),
  speakerName: text('speaker_name'),
  sourceTitle: text('source_title'),
  locator: text('locator'),
  note: text('note'),
  favorite: integer('favorite').notNull().default(0),
  origin: text('origin').notNull().default('manual'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  textLength: check('quote_text_length', sql`length(${t.text}) BETWEEN 1 AND 4000`),
  origin: check('quote_origin', sql`${t.origin} IN ('manual','book','video')`),
  oneSpeaker: check('quote_one_speaker', sql`(${t.characterId} IS NOT NULL) + (${t.personId} IS NOT NULL) + (${t.wrestlerId} IS NOT NULL) <= 1`),
  byMedia: index('idx_quote_media').on(t.mediaId),
  byCharacter: index('idx_quote_character').on(t.characterId),
  byPerson: index('idx_quote_person').on(t.personId),
  byWrestler: index('idx_quote_wrestler').on(t.wrestlerId)
}))

export const quoteTheme = sqliteTable('quote_theme', {
  quoteId: integer('quote_id').notNull().references(() => quote.id, { onDelete: 'cascade' }),
  name: text('name').notNull()
}, (t) => ({
  pk: primaryKey({ columns: [t.quoteId, t.name] }),
  byName: index('idx_quote_theme_name').on(t.name)
}))

// ---- Kindle (KOReader) bridge ----
export const kindleBook = sqliteTable('kindle_book', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  partialMd5: text('partial_md5').notNull().unique(),
  mediaId: integer('media_id').references(() => mediaItem.id, { onDelete: 'set null' }),
  chapterId: integer('chapter_id'),
  devicePath: text('device_path'),
  size: integer('size'),
  origin: text('origin').notNull(),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  removedAt: text('removed_at')
}, (t) => ({
  origin: check('kindle_book_origin', sql`${t.origin} IN ('sent','linked')`),
  byMedia: index('idx_kindle_book_media').on(t.mediaId)
}))

export const kindleAnnotation = sqliteTable('kindle_annotation', {
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  fingerprint: text('fingerprint').notNull(),
  quoteId: integer('quote_id'),
  textHash: text('text_hash').notNull(),
  noteHash: text('note_hash').notNull(),
  importedAt: text('imported_at').notNull().default(sql`(datetime('now'))`)
}, (t) => ({
  pk: primaryKey({ columns: [t.mediaId, t.fingerprint] })
}))

export const kindleReadingDay = sqliteTable('kindle_reading_day', {
  mediaId: integer('media_id').notNull().references(() => mediaItem.id, { onDelete: 'cascade' }),
  day: text('day').notNull(),
  seconds: integer('seconds').notNull(),
  pages: integer('pages').notNull().default(0),
  checklistLogId: integer('checklist_log_id')
}, (t) => ({
  pk: primaryKey({ columns: [t.mediaId, t.day] })
}))

export const kindleSeries = sqliteTable('kindle_series', {
  seriesKey: text('series_key').primaryKey(),
  mediaId: integer('media_id').references(() => mediaItem.id, { onDelete: 'set null' }),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`)
})

export const kindleSend = sqliteTable('kindle_send', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mediaId: integer('media_id').references(() => mediaItem.id, { onDelete: 'set null' }),
  title: text('title').notNull(),
  devicePath: text('device_path').notNull(),
  device: text('device'),
  bytes: integer('bytes').notNull(),
  sha256: text('sha256').notNull(),
  partialMd5: text('partial_md5').notNull(),
  status: text('status').notNull(),
  error: text('error'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  finishedAt: text('finished_at')
})

export const kindleVocab = sqliteTable('kindle_vocab', {
  wordKey: text('word_key').primaryKey(),
  kind: text('kind').notNull(),
  targetId: integer('target_id'),
  importedAt: text('imported_at').notNull().default(sql`(datetime('now'))`)
})

export const kindleImport = sqliteTable('kindle_import', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  importedAt: text('imported_at').notNull().default(sql`(datetime('now'))`),
  summaryJson: text('summary_json').notNull(),
  undoJson: text('undo_json').notNull(),
  undoneAt: text('undone_at')
})
