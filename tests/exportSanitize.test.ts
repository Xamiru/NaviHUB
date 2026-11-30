import { describe, it, expect, beforeEach } from 'vitest'
import type Database from 'better-sqlite3'
import { createTestDb } from './helpers'
// @ts-expect-error — plain CJS maintenance module, no type declarations
import { sanitizeDb } from '../scripts/sanitizeSql.cjs'

// The export sanitizer (scripts/export-library.cjs) must strip everything
// personal while leaving the imported library intact. Runs the real statements
// against the real schema (init.sql via createTestDb).

let db: Database.Database

function seed(): void {
  db.exec(`
    INSERT INTO media_item (id, media_type, title, title_original, synopsis, cover_path,
      release_date, total_units, status, score, progress,
      rewatch_count, notes, favorite, metadata, external_source, external_id, local_dir, exe_path)
    VALUES (1, 'anime', 'Cowboy Bebop', 'カウボーイビバップ', 'Space bounty hunters.',
      'media/dl-abc.jpg', '1998-04-03', 26, 'Completed', 9.5, 26,
      2, 'my private notes', 1, '{"communityScore":8.8}', 'anilist', '1',
      'Cowboy Bebop', 'C:\\Games\\Bebop\\bebop.exe');

    INSERT INTO person (id, name, photo_path) VALUES (1, 'Megumi Hayashibara', 'media/dl-p.jpg');
    INSERT INTO character (id, name, image_path) VALUES (1, 'Faye Valentine', 'media/dl-c.jpg');
    INSERT INTO company (id, name) VALUES (1, 'Sunrise');
    INSERT INTO credit (media_id, person_id, character_id, role) VALUES (1, 1, 1, 'voice_actor');
    INSERT INTO media_company (media_id, company_id) VALUES (1, 1);
    INSERT INTO media_character (media_id, character_id) VALUES (1, 1);
    INSERT INTO tag (id, name) VALUES (1, 'Space');
    INSERT INTO media_tag (media_id, tag_id) VALUES (1, 1);
    INSERT INTO theme_song (id, media_id, slug, type, title, audio_url, audio_path, favorite)
      VALUES (1, 1, 'OP1', 'OP', 'Tank!', 'https://x/tank.ogg', 'audio/tank.ogg', 1);
    INSERT INTO theme_artist (theme_song_id, person_id) VALUES (1, 1);
    INSERT INTO theme_video (media_id, theme_external_id, external_id, url, file_path)
      VALUES (1, '1', '10', 'https://v.animethemes.moe/Tank.webm', 'audio/theme-videos/Tank [10].webm');
    INSERT INTO media_relation (media_id, relation_type, related_source, related_external_id)
      VALUES (1, 'SEQUEL', 'anilist', '5');

    INSERT INTO list (id, title, entity_kind) VALUES (1, 'Top anime', 'media');
    INSERT INTO list_item (list_id, entity_id, note) VALUES (1, 1, 'the best');

    INSERT INTO jp_course (id, title) VALUES (1, 'My custom course');
    INSERT INTO jp_lesson (id, course_id, kind, title, learned, learned_at)
      VALUES (1, 1, 'vocab', 'Lesson 1', 1, '2025-06-01');
    INSERT INTO jp_card (id, lesson_id, front, back, status, learning_step, due_at,
      interval_days, ease, reps, lapses, last_reviewed_at)
      VALUES (1, 1, '猫', 'cat', 'review', 2, '2025-06-10', 12, 2.1, 9, 1, '2025-06-01');
    INSERT INTO jp_review_log (card_id, grade, interval_days, ease) VALUES (1, 'good', 12, 2.1);
    INSERT INTO jp_ghost (card_id, remaining) VALUES (1, 2);

    INSERT INTO music_artist (id, name, dir_path) VALUES (1, 'Radiohead', 'Radiohead');
    INSERT INTO music_album (id, artist_id, title, dir_path)
      VALUES (1, 1, 'OK Computer', 'Radiohead/OK Computer');
    INSERT INTO music_track (id, album_id, artist_id, file_path, title, liked_at, play_count,
      last_played_at)
      VALUES (1, 1, 1, 'Radiohead/OK Computer/01 Airbag.mp3', 'Airbag', '2025-05-01', 42,
        '2025-06-30');
    INSERT INTO music_playlist (id, title) VALUES (1, 'Favorites');
    INSERT INTO music_playlist_track (playlist_id, track_id) VALUES (1, 1);
    INSERT INTO music_spotify_playlist (playlist_id, spotify_id, source_url)
      VALUES (1, 'spotify-list', 'https://open.spotify.com/playlist/spotify-list');
    INSERT INTO music_spotify_playlist_item
      (playlist_id, spotify_track_id, position, title, artists_json, primary_artist,
       album_title, spotify_url, raw_json, audio_source_url, allow_unverified,
       download_error, matched_track_id)
      VALUES (1, 'spotify-track', 0, 'Airbag', '["Radiohead"]', 'Radiohead', 'OK Computer',
              'https://open.spotify.com/track/spotify-track', '{"secret":"source metadata"}',
              'https://youtu.be/private-source', 1, 'private failure', 1);
    INSERT INTO music_spotify_entity_snapshot
      (id, artist_id, provider, provider_entity_id, source_name)
      VALUES (1, 1, 'itunes', 'itunes-artist', 'Radiohead');
    INSERT INTO music_spotify_entity_release
      (id, snapshot_id, provider_release_id, position, title, album_artist, album_type)
      VALUES (1, 1, 'itunes-album', 0, 'OK Computer', 'Radiohead', 'album');
    INSERT INTO music_spotify_entity_track
      (release_id, provider_track_id, position, title, artists_json, primary_artist,
       album_title, duration, matched_track_id)
      VALUES (1, 'itunes-track', 0, 'Airbag', '["Radiohead"]', 'Radiohead',
              'OK Computer', 200, 1);
    INSERT INTO music_spotify_download_queue
      (id, source_kind, snapshot_id, position, state)
      VALUES (1, 'entity', 1, 0, 'queued');
    INSERT INTO music_spotify_download_queue_selection
      (queue_id, release_id, position) VALUES (1, 1, 0);
    INSERT INTO music_source_evidence(source_kind,source_id,playlist_item_id,evidence_json,approved,validated) VALUES('playlistItem',1,1,'{"url":"private-source"}',1,1);
    INSERT INTO music_spotify_download_queue(id,source_kind,position,state) VALUES(2,'url',1,'paused');
    INSERT INTO music_url_job(queue_id,input_json) VALUES(2,'{"url":"private-list"}');
    INSERT INTO music_url_item(queue_id,source_url,title,position,output_path,local_track_id) VALUES(2,'private-source','Airbag',0,'private-path',1);
    INSERT INTO music_audio_source(source_url,local_track_id) VALUES('private-source',1);
    INSERT INTO music_play_log (track_id, duration) VALUES (1, 284);

    INSERT INTO manga_chapter (media_id, dir_path, title, last_read_page, read_at)
      VALUES (1, 'ch1', 'Chapter 1', 12, '2025-06-15');

    INSERT INTO media_image (id, media_id, kind, file_path, source_url, source, width, height,
                             is_background)
      VALUES (7, 1, 'wallpaper', 'pictures/Cowboy Bebop (anime)/wallpapers/wallhaven-x1.jpg',
        'https://w.wallhaven.cc/full/x1.jpg', 'wallhaven', 1920, 1080, 1);
    INSERT INTO slideshow_item (image_id, file_name)
      VALUES (7, 'Cowboy Bebop - wallhaven-x1.jpg');
    INSERT INTO picture_album (id, name) VALUES (1, 'Night skies');
    INSERT INTO picture_album_item (album_id, image_id) VALUES (1, 7);
    INSERT INTO picture_tag (id, name) VALUES (1, 'city');
    INSERT INTO picture_tag_link (image_id, tag_id) VALUES (7, 1);

    INSERT INTO video_file (media_id, file_path, title, number, watched_at, resume_seconds)
      VALUES (1, 'Cowboy Bebop/ep01.mkv', 'Session 1', 1, '2026-08-01 22:00:00', 431);
    INSERT INTO media_episode_favorite (media_id, number) VALUES (1, 5);
    INSERT INTO video_cache (cache_key, file_name, source_path, action, bytes)
      VALUES ('sha1-abc', 'sha1-abc.mp4', '/media/x/ep01.mkv', 'remux', 812345678);

    INSERT INTO quiz_session (kind, score, total, best_streak, settings)
      VALUES ('song', 8, 10, 5, '{"songType":"OP"}');

    INSERT INTO game_session (media_id, started_at, ended_at, duration)
      VALUES (1, '2026-08-01 20:00:00', '2026-08-01 21:00:00', 3600);

    INSERT INTO checklist_task (task_key, cadence) VALUES ('anime-episode', 'daily');
    INSERT INTO checklist_log (task_key, cadence, period_key, media_id, payload)
      VALUES ('anime-episode', 'daily', '2026-07-25', 1, '{"title":"Cowboy Bebop"}');
    INSERT INTO checklist_rule (task_id, from_day, target, days, active) VALUES (1, '2026-07-25', 2, 5, 1);
    INSERT INTO checklist_custom (label, unit, target, note) VALUES ('Workout', 'sets', 3, 'Knees');
    INSERT INTO checklist_skip (task_id, cadence, period_key) VALUES (0, 'daily', '2026-07-26');

    INSERT INTO en_word (word, meaning, pos) VALUES ('ephemeral', 'Lasting a short time.', 'adjective');
    INSERT INTO en_review_log (word_id, grade, interval_days, ease) VALUES (1, 'good', 1, 2.5);
    INSERT INTO en_writing (prompt_key, prompt_title, submission, feedback, score)
      VALUES ('opinion-remote-work', 'Remote work', 'My essay text.', '{"scores":{}}', 7.5);
    INSERT INTO prog_progress (lesson_key) VALUES ('go-from-python/why-go');
    INSERT INTO prog_attempt (lesson_key, score, total) VALUES ('go-from-python/why-go', 3, 4);
    INSERT INTO prog_cli_miss (cmd_key, misses) VALUES ('files/ls -la', 2);
    INSERT INTO prog_solve (kind, key, best, answer) VALUES ('regex', 'digits', 5, '\\d+');

    INSERT INTO football_competition (id,key,name,scope,format)
      VALUES (1,'premier-league','Premier League','domestic','league');
    INSERT INTO football_season (id,competition_id,key,label) VALUES (1,1,'2025','2025/26');
    INSERT INTO football_team (id,name,image_path) VALUES (1,'Arsenal','media/football-arsenal.jpg'),(2,'Chelsea',NULL);
    INSERT INTO football_person (id,name,role,bio,image_path)
      VALUES (1,'Player','player','private cached biography','media/football-player.jpg');
    INSERT INTO football_match
      (id,title,season_id,home_team_id,away_team_id,match_date,status,home_score,away_score)
      VALUES (1,'Arsenal vs Chelsea',1,1,2,'2026-01-01','finished',2,1);
    INSERT INTO football_favorite (entity_kind,entity_id) VALUES ('match',1);
    INSERT INTO football_match_journal (match_id,watched_at,rating,note)
      VALUES (1,'2026-01-02',4.5,'private note');
    INSERT INTO football_media (id,title,kind,local_path)
      VALUES (1,'Full match','fullMatch','final.mkv');
    INSERT INTO football_media_link (media_id,entity_kind,entity_id) VALUES (1,'match',1);
    INSERT INTO football_external_link (entity_kind,entity_id,provider,label,url)
      VALUES ('match',1,'fotmob','FotMob','https://www.fotmob.com/matches/a/b#1');
    INSERT INTO wrestling_event (id,promotion,name) VALUES (1,'wwe','WrestleMania X-Seven');
    INSERT INTO wrestling_clip (id,title,kind,local_path,note,frame_path,favorite)
      VALUES (1,'Austin 3:16','promo','Clips/austin.mkv','private note','media/wrestling-clips/1-a.jpg',1);
    INSERT INTO wrestling_clip_link (clip_id,entity_kind,entity_id) VALUES (1,'event',1);
    INSERT INTO wrestling_clip_tag (clip_id,tag) VALUES (1,'classic promo');
    INSERT INTO list (id,title,entity_kind) VALUES (3,'Best clips','wrestlingClip');
    INSERT INTO list_item (list_id,entity_id) VALUES (3,1);
    INSERT INTO list (id,title,entity_kind) VALUES (2,'Football finals','footballMatch');
    INSERT INTO list_item (list_id,entity_id,note) VALUES (2,1,'private list note');

    INSERT INTO settings (key, value) VALUES
      ('tmdb.api_key', 'secret-tmdb'),
      ('franchise.zelda.background', 'media/my-wallpaper-1234-1.png'),
      ('rawg.api_key', 'secret-rawg'),
      ('igdb.client_id', 'secret-igdb-id'),
      ('igdb.client_secret', 'secret-igdb-secret'),
      ('omdb.api_key', 'secret-omdb'),
      ('gemini.api_key', 'secret-gemini'),
      ('anthropic.api_key', 'secret-anthropic'),
      ('vertex.project_id', 'my-gcp-project'),
      ('vertex.credentials_path', '/home/x/sa.json'),
      ('ytdlp.path', '/usr/local/bin/yt-dlp'),
      ('spotdl.path', '/usr/local/bin/spotdl'),
      ('spotdl.cookieFile', '/home/x/private-youtube-cookies.txt'),
      ('music.dir', '/media/xamir/Anglo/Music'),
      ('manga.dir', '/media/xamir/Nihon/Manga'),
      ('books.dir', '/media/xamir/Anglo/Books'),
      ('audio.dir', '/media/xamir/Anglo/Anime'),
      ('pictures.dir', '/media/xamir/Anglo/Pictures'),
      ('slideshow.dir', '/media/xamir/Anglo/Pictures/Slideshow'),
      ('jackett.url', 'http://localhost:9117'),
      ('jackett.api_key', 'secret-jackett'),
      ('jackett.start_cmd', 'systemctl start jackett.service'),
      ('qbittorrent.url', 'http://localhost:8080'),
      ('qbittorrent.username', 'admin'),
      ('qbittorrent.password', 'secret-qbit'),
      ('github.token', 'ghp_secret-updater-token'),
      ('video.dir', '/media/xamir/Anglo/Video'),
      ('football.dir', '/media/xamir/Anglo/Football'),
      ('football.api_key', 'secret-football'),
      ('football.api_quota', '{"date":"2026-08-30","used":91,"backlog":4}'),
      ('football.entitlement.premier-league', '{"entitled":true,"checkedAt":"2026-08-30"}'),
      ('ffmpeg.path', '/usr/bin/ffmpeg'),
      ('ffprobe.path', '/usr/bin/ffprobe'),
      ('mokuro.path', '/home/xamir/.local/bin/mokuro'),
      ('vertex.region', 'us-east5'),
      ('sync.token', 'secret-sync'),
      ('sync.device', 'pixel-8'),
      ('sync.port', '8787'),
      ('checklist.seeded', '1'),
      ('jp.knownBaseline', '2000'),
      ('japanese.seeded', '1'),
      ('japanese.seeded.n3kanji', '1'),
      ('japanese.seeded.levels', '1'),
      ('anime.statuses', '["Watching","Completed"]'),
      ('score.max', '10'),
      ('theme', 'dark');

    INSERT INTO history_note (ref, body, kind) VALUES ('event:x', 'my private note', 'correction');
    INSERT INTO history_request (query, body) VALUES ('Kingdom of Benin', 'heard it in a podcast');
  `)
}

const count = (table: string): number =>
  (db.prepare(`SELECT COUNT(*) AS n FROM "${table}"`).get() as { n: number }).n

beforeEach(() => {
  db = createTestDb()
  seed()
  sanitizeDb(db)
})

describe('export sanitize', () => {
  it('resets personal tracking on media_item but keeps canonical fields', () => {
    const row = db.prepare('SELECT * FROM media_item WHERE id=1').get() as Record<string, unknown>
    expect(row.status).toBeNull()
    expect(row.score).toBeNull()
    expect(row.progress).toBe(0)
    expect(row.rewatch_count).toBe(0)
    expect(row.notes).toBeNull()
    expect(row.favorite).toBe(0)
    expect(row.local_dir).toBeNull()
    expect(row.exe_path).toBeNull()
    // canonical data intact
    expect(row.title).toBe('Cowboy Bebop')
    expect(row.title_original).toBe('カウボーイビバップ')
    expect(row.cover_path).toBe('media/dl-abc.jpg')
    expect(row.metadata).toBe('{"communityScore":8.8}')
    expect(row.external_source).toBe('anilist')
    expect(row.external_id).toBe('1')
  })

  it('keeps the whole cross-link graph and theme songs', () => {
    for (const t of [
      'person', 'company', 'character', 'credit', 'media_company', 'media_character',
      'tag', 'media_tag', 'theme_song', 'theme_artist', 'media_relation'
    ]) {
      expect(count(t), t).toBe(1)
    }
    const theme = db.prepare('SELECT * FROM theme_song WHERE id=1').get() as Record<string, unknown>
    expect(theme.audio_path).toBe('audio/tank.ogg')
    // …but the heart is personal and goes.
    expect(theme.favorite).toBe(0)
    // The video stays streamable; the saved copy never travels.
    expect(db.prepare('SELECT url, file_path FROM theme_video').get()).toEqual({
      url: 'https://v.animethemes.moe/Tank.webm',
      file_path: null
    })
  })

  it('wipes lists, japanese content+progress, music library, manga chapters, images, quiz history, checklist', () => {
    for (const t of [
      'list', 'list_item', 'jp_course', 'jp_lesson', 'jp_card', 'jp_review_log', 'jp_ghost',
      'music_artist', 'music_album', 'music_track', 'music_playlist',
      'music_playlist_track', 'music_spotify_track_choice', 'music_spotify_playlist', 'music_spotify_playlist_item',
      'music_spotify_entity_snapshot', 'music_spotify_entity_release',
      'music_spotify_entity_track', 'music_spotify_download_queue',
      'music_spotify_download_queue_selection', 'music_source_evidence', 'music_url_job', 'music_url_item', 'music_audio_source',
      'music_play_log', 'manga_chapter', 'media_image', 'slideshow_item',
      'picture_album', 'picture_album_item', 'picture_tag', 'picture_tag_link',
      'quiz_session',
      'game_session',
      'checklist_task', 'checklist_log', 'checklist_rule', 'checklist_custom', 'checklist_skip', 'en_word', 'en_review_log', 'en_writing', 'prog_progress',
      'prog_attempt', 'prog_cli_miss', 'prog_solve',
      // Scan cache + remux index: rows point at the exporter's own userData,
      // and resume positions are personal. sanitizeSql.cjs has always deleted
      // these two; nothing ever seeded them, so the guard had a hole.
      'video_file', 'video_cache',
      'media_episode_favorite',
      'wrestling_clip', 'wrestling_clip_link', 'wrestling_clip_tag',
      'history_note', 'history_request'
    ]) {
      expect(count(t), t).toBe(0)
    }
  })

  it('removes secrets, machine paths, franchise backgrounds and ALL japanese.seeded flags from settings', () => {
    const keys = (db.prepare('SELECT key FROM settings ORDER BY key').all() as { key: string }[])
      .map((r) => r.key)
    expect(keys).toEqual(['anime.statuses', 'score.max', 'theme'])
  })

  it('excludes the complete Football catalogue and its personal/provider data', () => {
    const tables = (db.prepare(`
      SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'football_%'
    `).all() as { name: string }[]).map((row) => row.name)
    for (const table of tables) expect(count(table), table).toBe(0)
  })

  it('tolerates a live DB that predates newer tables', () => {
    const older = createTestDb()
    older.exec(
      'DROP TABLE music_audio_source; DROP TABLE music_source_evidence; DROP TABLE music_url_item; DROP TABLE music_url_job; DROP TABLE music_play_log; DROP TABLE music_spotify_download_queue_selection; DROP TABLE music_spotify_download_queue; DROP TABLE music_spotify_download_candidate; DROP TABLE music_spotify_entity_track; DROP TABLE music_spotify_entity_release; DROP TABLE music_spotify_entity_snapshot; DROP TABLE music_spotify_playlist_item; DROP TABLE music_spotify_playlist; DROP TABLE music_playlist_track; DROP TABLE music_spotify_track_choice; DROP TABLE music_playlist'
    )
    older.exec(`INSERT INTO media_item (id, media_type, title, status) VALUES (1, 'anime', 'X', 'Watching')`)
    expect(() => sanitizeDb(older)).not.toThrow()
    expect(() =>
      sanitizeDb(older, { sections: ['anime'], includeSpotifyPlaylists: true })
    ).not.toThrow()
    expect(older.prepare('SELECT status FROM media_item WHERE id=1').get()).toEqual({ status: null })
  })
})

describe('custom export policy', () => {
  function sanitizeWith(options: Record<string, unknown>): void {
    db = createTestDb()
    seed()
    sanitizeDb(db, options)
  }

  it('keeps only selected media sections and prunes their orphaned graph rows', () => {
    db = createTestDb()
    seed()
    db.exec(`
      INSERT INTO media_item (id, media_type, title) VALUES (2, 'movie', 'Heat');
      INSERT INTO person (id, name) VALUES (2, 'Al Pacino');
      INSERT INTO credit (media_id, person_id, role) VALUES (2, 2, 'actor');
      INSERT INTO list_item (list_id, entity_id, sort_order) VALUES (1, 2, 1);
    `)
    sanitizeDb(db, { sections: ['anime'], includeLists: true })
    expect(db.prepare('SELECT id FROM media_item ORDER BY id').all()).toEqual([{ id: 1 }])
    expect(db.prepare('SELECT id FROM person ORDER BY id').all()).toEqual([{ id: 1 }])
    expect(db.prepare('SELECT entity_id FROM list_item').all()).toEqual([{ entity_id: 1 }])
  })

  it('preserves only the explicitly selected media tracking groups', () => {
    sanitizeWith({ sections: ['anime'], includeProgress: true, includeRatings: false })
    expect(
      db.prepare('SELECT status, progress, rewatch_count, score, notes, favorite FROM media_item').get()
    ).toEqual({
      status: 'Completed',
      progress: 26,
      rewatch_count: 2,
      score: null,
      notes: null,
      favorite: 0
    })

    sanitizeWith({ sections: ['anime'], includeProgress: false, includeRatings: true })
    expect(
      db.prepare('SELECT status, progress, rewatch_count, score, notes, favorite FROM media_item').get()
    ).toEqual({
      status: null,
      progress: 0,
      rewatch_count: 0,
      score: 9.5,
      notes: 'my private notes',
      favorite: 1
    })
    expect(count('media_episode_favorite')).toBe(1)
  })

  it('exports Spotify source snapshots without local music linkage', () => {
    db.prepare('UPDATE music_spotify_playlist_item SET match_confirmed=1, download_skipped=1, resolved_audio_url=?').run('https://www.youtube.com/watch?v=private')
    sanitizeWith({ sections: ['anime'], includeSpotifyPlaylists: true })
    expect(count('music_artist')).toBe(0)
    expect(count('music_track')).toBe(0)
    expect(count('music_playlist')).toBe(1)
    expect(count('music_spotify_playlist')).toBe(1)
    expect(count('music_spotify_playlist_item')).toBe(1)
    expect(count('music_spotify_entity_snapshot')).toBe(0)
    expect(count('music_spotify_download_queue')).toBe(0)
    expect(count('music_spotify_download_queue_selection')).toBe(0)
    expect(
      db.prepare(`SELECT matched_track_id, match_confirmed, download_skipped, resolved_audio_url, audio_source_url, allow_unverified,
                         download_error FROM music_spotify_playlist_item`).get()
    ).toEqual({
      matched_track_id: null,
      match_confirmed: 0,
      download_skipped: 0,
      resolved_audio_url: null,
      audio_source_url: null,
      allow_unverified: 0,
      download_error: null
    })
  })

  it('removes orphaned Football entries when ordinary lists are included', () => {
    sanitizeWith({ sections: ['anime'], includeLists: true })
    expect(db.prepare(`SELECT COUNT(*) AS n FROM list_item WHERE list_id=2`).get()).toEqual({ n: 0 })
  })

  it('clears omitted asset and theme-audio paths without removing metadata', () => {
    sanitizeWith({ sections: ['anime'], includeAssets: false, includeThemeAudio: false })
    expect(db.prepare('SELECT cover_path FROM media_item').get()).toEqual({ cover_path: null })
    expect(db.prepare('SELECT photo_path FROM person').get()).toEqual({ photo_path: null })
    expect(db.prepare('SELECT image_path FROM character').get()).toEqual({ image_path: null })
    expect(db.prepare('SELECT title, audio_url, audio_path FROM theme_song').get()).toEqual({
      title: 'Tank!',
      audio_url: 'https://x/tank.ogg',
      audio_path: null
    })
  })

  it('rejects an export with no library section', () => {
    db = createTestDb()
    seed()
    expect(() => sanitizeDb(db, { sections: [] })).toThrow('Select at least one')
  })
})

// New listening/run annotations are always private, even when progress is exported.
describe('listening and playthrough export privacy', () => {
  it('removes personal track tags, smart playlist rules, music links and game journals', () => {
    const copy = createTestDb()
    copy.exec(`INSERT INTO media_item(id,media_type,title) VALUES(1,'game','Game');
      INSERT INTO game_playthrough(id,media_id,title,kind,state) VALUES(1,1,'Private run','first','active');
      INSERT INTO game_playthrough_note(run_id,entry_date,body) VALUES(1,'2026-09-23','Private objective');
      INSERT INTO music_artist(id,name,dir_path) VALUES(1,'Artist','Artist');
      INSERT INTO music_album(id,artist_id,title,dir_path) VALUES(1,1,'Album','Artist/Album');
      INSERT INTO music_track(id,album_id,artist_id,file_path,title) VALUES(1,1,1,'song.mp3','Song');
      INSERT INTO music_track_personal(track_id,standout,tags_json) VALUES(1,1,'["private"]');
      INSERT INTO music_smart_playlist(title,rules_json) VALUES('Private rules','{}');
      INSERT INTO media_music_link(media_id,kind,track_id,label,snap_artist,snap_album,snap_title)
        VALUES(1,'track',1,'OST','Artist','Album','Song');`)
    sanitizeDb(copy, { includeProgress: true, includeRatings: true })
    for (const table of ['game_playthrough', 'game_playthrough_note', 'music_track_personal', 'music_smart_playlist', 'media_music_link']) {
      expect(copy.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get()).toEqual({ n: 0 })
    }
    expect(copy.pragma('foreign_key_check')).toEqual([])
    copy.close()
  })
})
