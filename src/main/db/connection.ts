import { app } from 'electron'
import { rmSync } from 'fs'
import { join } from 'path'
import Database from 'better-sqlite3'
import initSql from './init.sql?raw'
import { CHECKLIST_SEED } from '@shared/checklist'
import { logInfo } from '../logBus'
import { rebuildLyricsIndex } from '../musicLyricsIndex'
import { installSqlite } from './sqliteHandle'
import { migrateToFsrs } from './fsrsMigration'

let _sqlite: Database.Database | null = null

// Default customization values, seeded once on first run.
const DEFAULT_SETTINGS: Record<string, string> = {
  'anime.statuses': JSON.stringify([
    'Watching',
    'Completed',
    'On Hold',
    'Dropped',
    'Plan to Watch'
  ]),
  'movie.statuses': JSON.stringify(['Watching', 'Watched', 'On Hold', 'Dropped', 'Want to Watch']),
  'visual_novel.statuses': JSON.stringify([
    'Playing',
    'Completed',
    'On Hold',
    'Dropped',
    'Plan to Play'
  ]),
  'book.statuses': JSON.stringify(['Reading', 'Completed', 'On Hold', 'Dropped', 'Plan to Read']),
  'score.max': '10'
}

export function getDbPath(): string {
  return join(app.getPath('userData'), 'navihub.db')
}

// Adds columns that CREATE TABLE IF NOT EXISTS can't apply to a pre-existing
// table. Idempotent: only ALTERs when the column is genuinely absent.
function ensureColumn(
  sqlite: Database.Database,
  table: string,
  column: string,
  ddl: string
): void {
  const cols = sqlite.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]
  if (!cols.some((c) => c.name === column)) {
    sqlite.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`)
    // Logged only when it GENUINELY altered — on a current DB this whole
    // function is 30 silent no-ops, and a log line per startup would be noise.
    // On an old DB this is the record of what the upgrade actually did.
    logInfo('db', `migration: ALTER TABLE ${table} ADD COLUMN ${ddl}`)
  }
}

// SQLite cannot relax a NOT NULL column, so dropping the constraint means the
// full copy-and-rename dance. Guarded on the current shape, so it runs at most
// once per DB and is a no-op on a fresh install (init.sql already emits the
// nullable form).
function dropNotNull(
  sqlite: Database.Database,
  table: string,
  column: string,
  createNew: string,
  columns: string
): void {
  const cols = sqlite.prepare(`PRAGMA table_info(${table})`).all() as {
    name: string
    notnull: number
  }[]
  const target = cols.find((c) => c.name === column)
  if (!target || target.notnull === 0) return
  sqlite.exec('PRAGMA foreign_keys = OFF')
  sqlite.transaction(() => {
    sqlite.exec(createNew)
    sqlite.exec(`INSERT INTO ${table}__new (${columns}) SELECT ${columns} FROM ${table}`)
    sqlite.exec(`DROP TABLE ${table}`)
    sqlite.exec(`ALTER TABLE ${table}__new RENAME TO ${table}`)
  })()
  sqlite.exec('PRAGMA foreign_keys = ON')
}

// Drops a column that init.sql no longer defines, if a pre-existing DB still
// has it. SQLite (3.35+) supports ALTER TABLE DROP COLUMN; guarded so it only
// runs when the column is actually present.
function dropColumn(sqlite: Database.Database, table: string, column: string): void {
  const cols = sqlite.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]
  if (cols.some((c) => c.name === column)) {
    sqlite.exec(`ALTER TABLE ${table} DROP COLUMN ${column}`)
  }
}

// The checklist starts as a working board rather than an empty page. Gated by
// a settings flag (the Japanese seed pattern) so removing an item in-app sticks
// — and wiped on export, so a recipient's board seeds fresh.
export function seedChecklist(sqlite: Database.Database): void {
  const seeded = sqlite.prepare("SELECT value FROM settings WHERE key = 'checklist.seeded'").get()
  if (seeded) return
  // The checklist shipped before this flag existed, so an established board has
  // no flag — seeding it would silently re-add items the user had removed and
  // renumber the rest from 0. A board with rows has already been set up by
  // definition: adopt it and just record the flag.
  const existing = (
    sqlite.prepare('SELECT COUNT(*) AS n FROM checklist_task').get() as { n: number }
  ).n
  const ins = sqlite.prepare(
    'INSERT OR IGNORE INTO checklist_task (task_key, cadence, sort_order) VALUES (?, ?, ?)'
  )
  const order = { daily: 0, weekly: 0 }
  sqlite.transaction(() => {
    if (existing === 0) {
      for (const item of CHECKLIST_SEED) ins.run(item.key, item.cadence, order[item.cadence]++)
    }
    sqlite
      .prepare("INSERT OR IGNORE INTO settings (key, value) VALUES ('checklist.seeded', '1')")
      .run()
  })()
}

// Exported for tests/initLegacyDb.test.ts, which replays a pre-SRS live DB
// against the real init.sql + migrations.
export function migrateMusicQueue(sqlite: Database.Database): void {
  const existing = sqlite.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='music_spotify_download_queue'").get() as { sql: string } | undefined
  if (!existing || existing.sql.includes("'url'")) return
  const foreignKeys = sqlite.pragma('foreign_keys', { simple: true })
  sqlite.pragma('foreign_keys = OFF')
  try {
    sqlite.transaction(() => {
      const ddl = existing.sql.replace('music_spotify_download_queue', 'music_spotify_download_queue__new')
        .replace("'entity','playlist'", "'entity','playlist','url'")
        .replace(/(source_kind = 'playlist' AND snapshot_id IS NULL AND playlist_id IS NOT NULL\))/,
          "$1 OR (source_kind = 'url' AND snapshot_id IS NULL AND playlist_id IS NULL)")
      sqlite.exec(ddl)
      sqlite.exec('INSERT INTO music_spotify_download_queue__new SELECT * FROM music_spotify_download_queue')
      sqlite.exec('DROP TABLE music_spotify_download_queue')
      sqlite.exec('ALTER TABLE music_spotify_download_queue__new RENAME TO music_spotify_download_queue')
      sqlite.exec('CREATE INDEX idx_music_spotify_download_queue_order ON music_spotify_download_queue(state,position,id)')
      if ((sqlite.pragma('foreign_key_check') as unknown[]).length) throw new Error('Music queue migration failed foreign-key validation')
    })()
  } finally { sqlite.pragma(`foreign_keys = ${foreignKeys ? 'ON' : 'OFF'}`) }
}

export function migrateFootballCoverageUniqueness(sqlite: Database.Database): void {
  const installed = sqlite.prepare(`SELECT 1 FROM sqlite_master
    WHERE type='index' AND name='uniq_football_coverage_competition'`).get()
  if (installed) return
  sqlite.transaction(() => {
    sqlite.exec(`
      DELETE FROM football_coverage WHERE id IN (
        SELECT id FROM (
          SELECT id,ROW_NUMBER() OVER (
            PARTITION BY competition_id,source,facet
            ORDER BY CASE state
              WHEN 'complete' THEN 0
              WHEN 'conflicted' THEN 1
              WHEN 'partial' THEN 2
              ELSE 3 END,
              checked_at DESC,id DESC
          ) AS duplicate_rank
          FROM football_coverage WHERE season_id IS NULL
        ) WHERE duplicate_rank>1
      );
      CREATE UNIQUE INDEX IF NOT EXISTS uniq_football_coverage_competition
        ON football_coverage(competition_id,source,facet) WHERE season_id IS NULL;
    `)
  })()
}

// Returns media/ files the migrations orphaned, for initDatabase to delete once
// the schema is settled. Deleting here would tie the tests to the filesystem.
export function runMigrations(sqlite: Database.Database): string[] {
  migrateMusicQueue(sqlite)
  // A nullable season_id defeats the table's composite UNIQUE constraint.
  // Deduplicate before creating the partial index or a live pre-fix DB can
  // fail during startup. This stays in migrations rather than init.sql because
  // init.sql runs first and old databases may already contain duplicates.
  migrateFootballCoverageUniqueness(sqlite)
  // Game cast and staff from Bangumi mix with hand-made credits; the column
  // marks which rows a Bangumi re-import may prune.
  ensureColumn(sqlite, 'credit', 'origin', 'origin TEXT')
  ensureColumn(sqlite, 'music_track', 'spotify_review_required', 'spotify_review_required INTEGER NOT NULL DEFAULT 0')
  // Existing rows start at 0, so the next scan re-reads their tags once for genres.
  ensureColumn(sqlite, 'music_track', 'genres_scanned', 'genres_scanned INTEGER NOT NULL DEFAULT 0')
  // Junk tag years (0, a whole date) were stored before the scanner checked
  // them; a scan keeps an existing year, so clear them for the re-read to refill.
  sqlite.exec('UPDATE music_album SET year = NULL WHERE year IS NOT NULL AND year NOT BETWEEN 1000 AND 2999')
  // Spotify entity sources arrived after the music library. The indexes must
  // be created after ALTER TABLE or a pre-feature database cannot start.
  ensureColumn(sqlite, 'music_spotify_entity_snapshot', 'catalogue_country', "catalogue_country TEXT NOT NULL DEFAULT 'US'")
  ensureColumn(sqlite, 'music_spotify_entity_release', 'expected_tracks', 'expected_tracks INTEGER')
  ensureColumn(sqlite, 'music_spotify_entity_release', 'tracks_loaded', 'tracks_loaded INTEGER NOT NULL DEFAULT 1')
  ensureColumn(sqlite, 'music_artist', 'spotify_id', 'spotify_id TEXT')
  ensureColumn(sqlite, 'music_album', 'spotify_id', 'spotify_id TEXT')
  ensureColumn(sqlite, 'music_spotify_playlist_item', 'audio_source_url', 'audio_source_url TEXT')
  ensureColumn(sqlite, 'music_spotify_playlist_item', 'allow_unverified', 'allow_unverified INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'music_spotify_playlist_item', 'download_error', 'download_error TEXT')
  ensureColumn(sqlite, 'music_spotify_entity_track', 'audio_source_url', 'audio_source_url TEXT')
  ensureColumn(sqlite, 'music_spotify_entity_track', 'allow_unverified', 'allow_unverified INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'music_spotify_entity_track', 'download_error', 'download_error TEXT')
  ensureColumn(sqlite, 'music_spotify_playlist_item', 'resolved_audio_url', 'resolved_audio_url TEXT')
  ensureColumn(sqlite, 'music_spotify_entity_track', 'resolved_audio_url', 'resolved_audio_url TEXT')
  ensureColumn(sqlite, 'music_spotify_playlist_item', 'match_confirmed', 'match_confirmed INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'music_spotify_playlist_item', 'download_skipped', 'download_skipped INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'music_spotify_entity_track', 'spotify_track_id', 'spotify_track_id TEXT')
  ensureColumn(sqlite, 'music_spotify_entity_track', 'match_confirmed', 'match_confirmed INTEGER NOT NULL DEFAULT 0')
  // The table itself is created by init.sql before migrations. Promote choices
  // made by older builds so they immediately apply across playlists.
  sqlite.prepare(
    `INSERT OR IGNORE INTO music_spotify_track_choice (spotify_track_id, local_track_id)
     SELECT spotify_track_id, matched_track_id FROM music_spotify_playlist_item
     WHERE match_confirmed=1 AND matched_track_id IS NOT NULL ORDER BY id`
  ).run()
  sqlite.prepare(
    `INSERT OR IGNORE INTO music_spotify_track_choice (spotify_track_id, local_track_id)
     SELECT spotify_track_id, matched_track_id FROM music_spotify_entity_track
     WHERE match_confirmed=1 AND matched_track_id IS NOT NULL AND spotify_track_id IS NOT NULL
     ORDER BY id`
  ).run()
  sqlite.prepare(
    `UPDATE music_spotify_playlist_item SET
       matched_track_id=(SELECT local_track_id FROM music_spotify_track_choice c
                         WHERE c.spotify_track_id=music_spotify_playlist_item.spotify_track_id),
       match_confirmed=1, download_skipped=0, download_error=NULL
     WHERE spotify_track_id IN (SELECT spotify_track_id FROM music_spotify_track_choice)`
  ).run()
  sqlite.prepare(
    `UPDATE music_spotify_entity_track SET
       matched_track_id=(SELECT local_track_id FROM music_spotify_track_choice c
                         WHERE c.spotify_track_id=music_spotify_entity_track.spotify_track_id),
       match_confirmed=1, download_error=NULL
     WHERE spotify_track_id IN (SELECT spotify_track_id FROM music_spotify_track_choice)`
  ).run()
  sqlite
    .prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_music_artist_spotify ON music_artist(spotify_id)')
    .run()
  sqlite
    .prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_music_album_spotify ON music_album(spotify_id)')
    .run()
  ensureColumn(sqlite, 'character', 'external_source', 'external_source TEXT')
  ensureColumn(sqlite, 'character', 'external_id', 'external_id TEXT')
  // AniList character gender powers plausible same-VA quiz distractors. Old
  // rows remain NULL until their anime is re-imported.
  ensureColumn(sqlite, 'character', 'gender', 'gender TEXT')
  // The source's credit text ("Story & Art") arrived after credits; old rows
  // stay null until their title is re-imported.
  ensureColumn(sqlite, 'credit', 'role_note', 'role_note TEXT')
  ensureColumn(sqlite, 'credit', 'importance', 'importance INTEGER')
  ensureColumn(sqlite, 'media_character', 'sort_order', 'sort_order INTEGER')
  // Japanese section: kanji readings + mined-word source (DBs created before
  // these columns existed in init.sql). Must run before the Japanese seed.
  ensureColumn(sqlite, 'jp_card', 'onyomi', 'onyomi TEXT')
  ensureColumn(sqlite, 'jp_card', 'kunyomi', 'kunyomi TEXT')
  ensureColumn(sqlite, 'jp_card', 'source_media_id', 'source_media_id INTEGER')
  // 2026-08: cards mined from the video player carry the sentence's audio and
  // the frame it was said on.
  ensureColumn(sqlite, 'jp_card', 'audio_path', 'audio_path TEXT')
  ensureColumn(sqlite, 'jp_card', 'image_path', 'image_path TEXT')
  ensureColumn(sqlite, 'jp_course', 'level', 'level TEXT')
  ensureColumn(sqlite, 'jp_course', 'difficulty', 'difficulty INTEGER')
  // 2026-10: built-in content sync keys/hashes (japaneseSeedSync.ts). Indexes
  // here, never in init.sql — init.sql runs before these columns exist.
  ensureColumn(sqlite, 'jp_course', 'seed_key', 'seed_key TEXT')
  ensureColumn(sqlite, 'jp_course', 'seed_hash', 'seed_hash TEXT')
  ensureColumn(sqlite, 'jp_lesson', 'seed_key', 'seed_key TEXT')
  ensureColumn(sqlite, 'jp_lesson', 'seed_hash', 'seed_hash TEXT')
  // 2026-10: FSRS memory state + optimizer-ready review logs (src/shared/srs.ts).
  // Cards answered before carry NULL until db/fsrsMigration.ts replays them.
  ensureColumn(sqlite, 'jp_card', 'stability', 'stability REAL')
  ensureColumn(sqlite, 'jp_card', 'fsrs_difficulty', 'fsrs_difficulty REAL')
  ensureColumn(sqlite, 'jp_review_log', 'state_before', 'state_before TEXT')
  ensureColumn(sqlite, 'jp_review_log', 'elapsed_days', 'elapsed_days REAL')
  ensureColumn(sqlite, 'jp_review_log', 'scheduled_days', 'scheduled_days REAL')
  ensureColumn(sqlite, 'jp_review_log', 'direction', "direction TEXT NOT NULL DEFAULT 'recognition'")
  ensureColumn(sqlite, 'jp_card', 'seed_key', 'seed_key TEXT')
  ensureColumn(sqlite, 'jp_card', 'seed_hash', 'seed_hash TEXT')
  sqlite.exec('CREATE INDEX IF NOT EXISTS idx_jp_course_seed_key ON jp_course(seed_key)')
  sqlite.exec('CREATE INDEX IF NOT EXISTS idx_jp_lesson_seed_key ON jp_lesson(course_id, seed_key)')
  sqlite.exec('CREATE INDEX IF NOT EXISTS idx_jp_card_seed_key ON jp_card(lesson_id, seed_key)')
  // Manga reader: series folder attached to a manga entry (written only by
  // src/main/manga.ts — deliberately absent from mediaRepo's column map).
  ensureColumn(sqlite, 'media_item', 'local_dir', 'local_dir TEXT')
  // Game/VN launcher: per-title executable (written only by src/main/gameLaunch.ts,
  // same deliberate absence from mediaRepo's column map as local_dir).
  ensureColumn(sqlite, 'media_item', 'exe_path', 'exe_path TEXT')
  // 2026-08: chapter/volume thumbnails for the Volumes grid. Fills in on the
  // next rescan of an already-attached series.
  ensureColumn(sqlite, 'manga_chapter', 'cover_path', 'cover_path TEXT')
  // Theme songs got a personal "favorite" flag with the /anime/songs page;
  // every DB that already imported themes predates it.
  ensureColumn(sqlite, 'theme_song', 'favorite', 'favorite INTEGER NOT NULL DEFAULT 0')
  // A build of 2026-11-25 created theme_video without it.
  ensureColumn(sqlite, 'theme_video', 'audio_url', 'audio_url TEXT')
  // Per-board target override arrived one build after the checklist itself.
  ensureColumn(sqlite, 'checklist_task', 'target', 'target INTEGER')
  // Checklist revamp (2026-10): weekday schedules, soft-deleted board rows
  // (their rule history in checklist_rule must keep its task id) and log
  // amounts for minutes/count items. Tasks with no checklist_rule rows fall
  // back to their own created_at/target/days, so no backfill is needed.
  ensureColumn(sqlite, 'checklist_task', 'days', 'days INTEGER')
  ensureColumn(sqlite, 'checklist_task', 'removed_at', 'removed_at TEXT')
  ensureColumn(sqlite, 'checklist_log', 'amount', 'amount INTEGER NOT NULL DEFAULT 1')
  // English saved words became the /english/review SRS deck (2026-08); every
  // DB with saved words predates the SRS columns.
  ensureColumn(sqlite, 'en_word', 'status', "status TEXT NOT NULL DEFAULT 'new'")
  ensureColumn(sqlite, 'en_word', 'learning_step', 'learning_step INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'en_word', 'due_at', 'due_at TEXT')
  ensureColumn(sqlite, 'en_word', 'interval_days', 'interval_days REAL NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'en_word', 'ease', 'ease REAL NOT NULL DEFAULT 2.5')
  ensureColumn(sqlite, 'en_word', 'reps', 'reps INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'en_word', 'lapses', 'lapses INTEGER NOT NULL DEFAULT 0')
  ensureColumn(sqlite, 'en_word', 'last_reviewed_at', 'last_reviewed_at TEXT')
  ensureColumn(sqlite, 'en_word', 'stability', 'stability REAL')
  ensureColumn(sqlite, 'en_word', 'fsrs_difficulty', 'fsrs_difficulty REAL')
  ensureColumn(sqlite, 'en_review_log', 'state_before', 'state_before TEXT')
  ensureColumn(sqlite, 'en_review_log', 'elapsed_days', 'elapsed_days REAL')
  ensureColumn(sqlite, 'en_review_log', 'scheduled_days', 'scheduled_days REAL')
  // 2026-08-17: the Art tab's "Set background" flag. media_image predates it.
  // No index on this column — an index in init.sql would run BEFORE this ALTER.
  ensureColumn(sqlite, 'media_image', 'is_background', 'is_background INTEGER NOT NULL DEFAULT 0')
  // 2026-10-02: the Pictures gallery — favorites, and images with no title
  // (media_id NULL = Unsorted). The rebuild must follow both ensureColumns so
  // its column list exists, and it drops the table's index with the old copy.
  ensureColumn(sqlite, 'media_image', 'is_favorite', 'is_favorite INTEGER NOT NULL DEFAULT 0')
  dropNotNull(
    sqlite,
    'media_image',
    'media_id',
    `CREATE TABLE media_image__new (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       media_id INTEGER REFERENCES media_item(id) ON DELETE CASCADE,
       kind TEXT NOT NULL, file_path TEXT NOT NULL, source_url TEXT, source TEXT,
       width INTEGER, height INTEGER, sort_order INTEGER,
       is_background INTEGER NOT NULL DEFAULT 0,
       is_favorite INTEGER NOT NULL DEFAULT 0,
       created_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
    `id, media_id, kind, file_path, source_url, source, width, height, sort_order,
     is_background, is_favorite, created_at`
  )
  sqlite.exec('CREATE INDEX IF NOT EXISTS idx_media_image_media ON media_image(media_id, kind)')
  sqlite.exec(
    'CREATE INDEX IF NOT EXISTS idx_media_image_favorite ON media_image(is_favorite) WHERE is_favorite = 1'
  )
  // Shipped one build after the wrestling section, so live DBs already have the
  // table without it.
  ensureColumn(sqlite, 'wrestling_match', 'method', 'method TEXT')
  // Loose matches (a standalone rip with no PPV behind it) need these; the
  // tables shipped before the feature, so both need the migration.
  ensureColumn(sqlite, 'wrestling_match', 'show_label', 'show_label TEXT')
  ensureColumn(sqlite, 'wrestling_match', 'match_date', 'match_date TEXT')
  // 2026-09-27: un-ticking an episode takes back the progress its tick logged.
  ensureColumn(sqlite, 'video_file', 'progress_undo', 'progress_undo TEXT')
  ensureColumn(sqlite, 'tv_episode', 'progress_undo', 'progress_undo TEXT')
  // 2026-09-28: Football crests, club colours and reference facts.
  ensureColumn(sqlite, 'football_competition', 'image_path', 'image_path TEXT')
  ensureColumn(sqlite, 'football_team', 'primary_color', 'primary_color TEXT')
  ensureColumn(sqlite, 'football_team', 'secondary_color', 'secondary_color TEXT')
  ensureColumn(sqlite, 'football_team', 'venue', 'venue TEXT')
  ensureColumn(sqlite, 'football_team', 'venue_capacity', 'venue_capacity INTEGER')
  ensureColumn(sqlite, 'football_person', 'position', 'position TEXT')
  ensureColumn(sqlite, 'football_person', 'height_cm', 'height_cm INTEGER')
  ensureColumn(sqlite, 'football_person', 'birth_place', 'birth_place TEXT')
  ensureColumn(sqlite, 'football_person', 'foot', 'foot TEXT')
  ensureColumn(sqlite, 'football_event', 'source', 'source TEXT')
  ensureColumn(sqlite, 'football_event', 'person_name', 'person_name TEXT')
  ensureColumn(sqlite, 'football_event', 'related_person_name', 'related_person_name TEXT')
  ensureColumn(sqlite, 'football_match', 'home_formation', 'home_formation TEXT')
  ensureColumn(sqlite, 'football_match', 'away_formation', 'away_formation TEXT')
  ensureColumn(sqlite, 'football_match', 'home_manager', 'home_manager TEXT')
  ensureColumn(sqlite, 'football_match', 'away_manager', 'away_manager TEXT')
  // 2026-10-10: names the user swapped by hand survive non-exact re-fetches.
  ensureColumn(sqlite, 'achievement', 'name_status', "name_status TEXT NOT NULL DEFAULT 'ok'")
  // 2026-10-16: which source a tracked set's list last came from.
  ensureColumn(sqlite, 'achievement_game', 'schema_source', 'schema_source TEXT')
  // 2026-10-16: how each play session was launched (native or an emulator).
  ensureColumn(sqlite, 'game_session', 'via', 'via TEXT')
  ensureColumn(sqlite, 'game_session', 'platform', 'platform TEXT')
  // kindle_send (2026-11-17) gained its device column the same day; a library
  // that opened the first shape gets it here.
  ensureColumn(sqlite, 'kindle_send', 'device', 'device TEXT')
  // 2026-11-29: tag strength and group, so a title's strongest tags lead its
  // detail page. Existing links stay NULL until the title is refreshed.
  ensureColumn(sqlite, 'media_tag', 'weight', 'weight REAL')
  ensureColumn(sqlite, 'media_tag', 'tag_group', 'tag_group TEXT')
  dropNotNull(
    sqlite,
    'wrestling_match',
    'event_id',
    `CREATE TABLE wrestling_match__new (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       event_id INTEGER REFERENCES wrestling_event(id) ON DELETE CASCADE,
       show_label TEXT, match_date TEXT,
       sort_order INTEGER NOT NULL DEFAULT 0, title TEXT NOT NULL,
       result_text TEXT, stipulation TEXT, championship TEXT,
       duration_seconds INTEGER, outcome TEXT NOT NULL DEFAULT 'unknown',
       method TEXT, card_slot TEXT, card_label TEXT, rating REAL,
       favorite INTEGER NOT NULL DEFAULT 0, video_id INTEGER,
       created_at TEXT NOT NULL DEFAULT (datetime('now')),
       updated_at TEXT NOT NULL DEFAULT (datetime('now'))
     )`,
    `id, event_id, show_label, match_date, sort_order, title, result_text,
     stipulation, championship, duration_seconds, outcome, method, card_slot,
     card_label, rating, favorite, video_id, created_at, updated_at`
  )
  dropNotNull(
    sqlite,
    'wrestling_video',
    'event_id',
    `CREATE TABLE wrestling_video__new (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       event_id INTEGER REFERENCES wrestling_event(id) ON DELETE CASCADE,
       file_path TEXT NOT NULL, title TEXT NOT NULL, number REAL, season INTEGER,
       sort_order INTEGER NOT NULL DEFAULT 0, file_mtime INTEGER, file_size INTEGER,
       duration REAL, width INTEGER, height INTEGER, video_codec TEXT,
       audio_codec TEXT, container TEXT, playability TEXT, resume_seconds REAL,
       watched_at TEXT,
       created_at TEXT NOT NULL DEFAULT (datetime('now')),
       updated_at TEXT NOT NULL DEFAULT (datetime('now')),
       UNIQUE(event_id, file_path)
     )`,
    `id, event_id, file_path, title, number, season, sort_order, file_mtime,
     file_size, duration, width, height, video_codec, audio_codec, container,
     playability, resume_seconds, watched_at, created_at, updated_at`
  )
  // The review-queue index MUST be created here, after the columns it touches,
  // never in init.sql — init.sql runs first, so on a pre-SRS DB the index would
  // reference columns that don't exist yet and the app dies at startup ("no
  // such column: status"). tests/initLegacyDb.test.ts replays that DB shape.
  sqlite.exec('CREATE INDEX IF NOT EXISTS idx_en_word_due ON en_word(status, due_at)')

  // init.sql creates the FTS table and its maintenance triggers on both fresh
  // and old databases. Existing entity rows predate those triggers, so rebuild
  // once when the projection count proves it is incomplete.
  const sourceCount = (
    sqlite
      .prepare(
        `SELECT
          (SELECT COUNT(*) FROM media_item) +
          (SELECT COUNT(*) FROM person) +
          (SELECT COUNT(*) FROM company) +
          (SELECT COUNT(*) FROM character) AS n`
      )
      .get() as { n: number }
  ).n
  const indexedCount = (
    sqlite.prepare('SELECT COUNT(*) AS n FROM global_search_fts').get() as { n: number }
  ).n
  if (sourceCount !== indexedCount) {
    sqlite.transaction(() => {
      sqlite.prepare('DELETE FROM global_search_fts').run()
      sqlite
        .prepare(
          `INSERT INTO global_search_fts(kind, entity_id, name, alt_name)
           SELECT 'media', id, title, title_original FROM media_item`
        )
        .run()
      sqlite
        .prepare(
          `INSERT INTO global_search_fts(kind, entity_id, name, alt_name)
           SELECT 'person', id, name, name_native FROM person`
        )
        .run()
      sqlite
        .prepare(
          `INSERT INTO global_search_fts(kind, entity_id, name, alt_name)
           SELECT 'company', id, name, name_native FROM company`
        )
        .run()
      sqlite
        .prepare(
          `INSERT INTO global_search_fts(kind, entity_id, name, alt_name)
           SELECT 'character', id, name, name_native FROM character`
        )
        .run()
    })()
  }

  // Lyrics stored before the lyrics search index existed are indexed once.
  if (!sqlite.prepare('SELECT 1 FROM music_lyrics_fts LIMIT 1').get()) rebuildLyricsIndex(sqlite)

  // Movies used to store "times watched" in the generic `progress` column;
  // it's now unified into `rewatch_count` (the universal times-consumed counter)
  // like every other media type. Copy the old value across once, then blank the
  // movie progress. The WHERE guard (progress>0 AND rewatch_count=0) makes this
  // self-idempotent — it can't run twice or clobber a real rewatch_count.
  sqlite.exec(
    `UPDATE media_item SET rewatch_count = progress, progress = 0
     WHERE media_type = 'movie' AND progress > 0 AND rewatch_count = 0`
  )

  // Retired: per-item start/finish dates are no longer tracked. Drop them from
  // any DB that predates their removal so the schema matches init.sql (and the
  // export sanitizer, which no longer references them).
  dropColumn(sqlite, 'media_item', 'started_at')
  dropColumn(sqlite, 'media_item', 'finished_at')

  // SM-2 → FSRS: derive a memory state for every card answered before the
  // switch, once per deck, from its own review log (fsrsMigration.ts).
  migrateToFsrs(sqlite)

  pinLegacyVideoRoots(sqlite)

  // Retired features whose downloaded images go with them. Each collects its
  // media/ paths before dropping its schema; a file anything else still
  // references is kept.
  retireAlbumJournal(sqlite)
  retireSoundtrackLinks(sqlite)
  const retired = [...retireBannerColumn(sqlite), ...retireGacha(sqlite)]
  if (!retired.length) return []
  const inUse = referencedMediaPaths(sqlite)
  return [...new Set(retired)].filter((p) => !p.includes('..') && !inUse.has(p))
}

// 2026-10-23: movies and TV gained roots of their own (video.movieDir,
// video.tvDir), blank meaning video.dir. An install with movies or shows already
// linked under video.dir has the root written out, so Settings shows where those
// files are and moving the anime folder later cannot strand them. Idempotent: a
// root that is already set is left alone.
export function pinLegacyVideoRoots(sqlite: Database.Database): void {
  const pin = sqlite.prepare(
    `INSERT INTO settings (key, value)
       SELECT ?, value FROM settings
        WHERE key = 'video.dir' AND TRIM(value) <> ''
          AND EXISTS (SELECT 1 FROM media_item WHERE media_type = ? AND local_dir IS NOT NULL)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value WHERE TRIM(settings.value) = ''`
  )
  pin.run('video.movieDir', 'movie')
  pin.run('video.tvDir', 'tv')
}

// 2026-09: the detail-page hero and its imported wide art (AniList bannerImage /
// TMDB backdrop). The Art-tab background replaced it.
function retireBannerColumn(sqlite: Database.Database): string[] {
  const cols = sqlite.prepare('PRAGMA table_info(media_item)').all() as { name: string }[]
  if (!cols.some((c) => c.name === 'banner_path')) return []
  const rows = sqlite
    .prepare(`SELECT DISTINCT banner_path AS p FROM media_item WHERE banner_path LIKE 'media/%'`)
    .all() as { p: string }[]
  dropColumn(sqlite, 'media_item', 'banner_path')
  return rows.map((r) => r.p)
}

// 2026-09-26: the album listening journal (album ratings, shelves, reviews and
// dated listens) was removed. Per-track tags and standouts stay in
// music_track_personal.
// 2026-09-27: soundtrack associations were removed ahead of a redesign.
function retireSoundtrackLinks(sqlite: Database.Database): void {
  const present = sqlite
    .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'soundtrack_link'")
    .get()
  if (!present) return
  sqlite.exec('DROP TABLE soundtrack_link')
  logInfo('db', 'migration: removed the soundtrack association table')
}

function retireAlbumJournal(sqlite: Database.Database): void {
  const present = sqlite.prepare(
    "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name IN ('music_listen', 'music_album_personal')"
  ).get()
  if (!present) return
  sqlite.exec('DROP TABLE IF EXISTS music_listen; DROP TABLE IF EXISTS music_album_personal;')
  logInfo('db', 'migration: removed the album listening journal tables')
}

// 2026-09: the gacha tracker and FGO Coach. The user quit gacha games; every
// table, the gacha-daily checklist rows and the downloaded unit/banner/game art
// and chat screenshots go. Children before parents for the FK cascade.
const GACHA_TABLES = [
  'gacha_build',
  'gacha_unit',
  'gacha_currency',
  'gacha_banner',
  'gacha_news',
  'gacha_meta',
  'gacha_chat_message',
  'gacha_chat_thread',
  'gacha_goal',
  'gacha_coach_note',
  'gacha_coach_doc'
]

function retireGacha(sqlite: Database.Database): string[] {
  const present = new Set(
    (
      sqlite
        .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name GLOB 'gacha_*'")
        .all() as { name: string }[]
    ).map((r) => r.name)
  )
  if (!present.size) return []
  const paths: string[] = []
  const collect = (table: string, sql: string): void => {
    if (!present.has(table)) return
    for (const r of sqlite.prepare(sql).all() as { p: string | null }[]) if (r.p) paths.push(r.p)
  }
  collect('gacha_unit', 'SELECT image_path AS p FROM gacha_unit')
  collect('gacha_banner', 'SELECT image_path AS p FROM gacha_banner')
  collect('gacha_meta', "SELECT value AS p FROM gacha_meta WHERE value LIKE 'media/%'")
  collect('gacha_chat_message', 'SELECT attachments AS p FROM gacha_chat_message')
  const files = paths.flatMap((p) => {
    if (!p.startsWith('[')) return [p]
    try {
      const list = JSON.parse(p) as unknown
      return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : []
    } catch {
      return []
    }
  })
  sqlite.transaction(() => {
    sqlite.exec(
      `DELETE FROM checklist_log WHERE task_key LIKE 'gacha-daily-%';
       DELETE FROM checklist_task WHERE task_key LIKE 'gacha-daily-%';`
    )
    for (const table of GACHA_TABLES) sqlite.exec(`DROP TABLE IF EXISTS ${table}`)
  })()
  logInfo('db', 'migration: removed the gacha tracker tables')
  return files.filter((p) => p.startsWith('media/'))
}

// Every media/ path any remaining TEXT column still holds, so a retired
// feature's cleanup never deletes a file another feature points at.
function referencedMediaPaths(sqlite: Database.Database): Set<string> {
  const used = new Set<string>()
  const tables = sqlite
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
    .all() as { name: string }[]
  for (const { name } of tables) {
    const cols = sqlite.prepare(`PRAGMA table_info("${name}")`).all() as {
      name: string
      type: string
    }[]
    for (const col of cols) {
      if (col.type && !/TEXT/i.test(col.type)) continue
      const rows = sqlite
        .prepare(`SELECT DISTINCT "${col.name}" AS p FROM "${name}" WHERE "${col.name}" LIKE 'media/%'`)
        .all() as { p: string }[]
      for (const r of rows) used.add(r.p)
    }
  }
  return used
}

// files.mediaRoot() reads settings through settingsRepo, which imports this
// module, so the one lookup is repeated here on the handle in hand.
function removeRetiredMediaFiles(sqlite: Database.Database, paths: string[]): void {
  if (!paths.length) return
  const custom = (
    sqlite.prepare("SELECT value FROM settings WHERE key = 'media.dir'").get() as
      | { value: string | null }
      | undefined
  )?.value?.trim()
  const root = custom || join(app.getPath('userData'), 'media')
  for (const rel of paths) {
    try {
      rmSync(join(root, rel.replace(/^media\//, '')), { force: true })
    } catch {
      // Best-effort: a leftover file costs disk space, never correctness.
    }
  }
  logInfo('db', `migration: removed ${paths.length} retired image(s)`)
}

export function initDatabase(): Database.Database {
  if (_sqlite) return _sqlite

  const sqlite = new Database(getDbPath())
  sqlite.pragma('journal_mode = WAL')
  sqlite.pragma('foreign_keys = ON')
  sqlite.exec(initSql)
  const retiredFiles = runMigrations(sqlite)

  const seed = sqlite.prepare(
    'INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)'
  )
  const seedMany = sqlite.transaction((rows: [string, string][]) => {
    for (const [k, v] of rows) seed.run(k, v)
  })
  seedMany(Object.entries(DEFAULT_SETTINGS))
  // The built-in Japanese courses seed lazily: japaneseSeedLoader.ts.
  seedChecklist(sqlite)
  removeRetiredMediaFiles(sqlite, retiredFiles)

  _sqlite = sqlite
  return sqlite
}

export function getSqlite(): Database.Database {
  if (!_sqlite) initDatabase()
  return _sqlite!
}

installSqlite(getSqlite)

export function closeDatabase(): void {
  // Fold the WAL back into the main db file and truncate it on exit, so it can't
  // grow unbounded across sessions (it had been larger than the db itself).
  try {
    _sqlite?.pragma('wal_checkpoint(TRUNCATE)')
  } catch {
    // Best-effort: a checkpoint failure must never block a clean shutdown.
  }
  _sqlite?.close()
  _sqlite = null
}
