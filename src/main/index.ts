import { app, BrowserWindow, Menu, protocol } from 'electron'
import { join } from 'path'
import { createReadStream } from 'fs'
import { stat } from 'fs/promises'
import { Readable } from 'stream'
import { initDatabase, closeDatabase, getDbPath } from './db/connection'
import { japaneseSeedReady } from './db/japaneseSeedLoader'
import { runStartupMaintenance } from './startupMaintenance'
import { closeDictDb } from './dict/dictDb'
import { registerIpc } from './ipc'
import { absoluteMediaPath } from './files'
import { parseThumbRequest, ensureThumb } from './thumbs'
import { splitArchivePath, openArchiveEntryStream, mimeFor } from './archive'
import { parseByteRange } from './httpRange'
import { killActive as killActiveMusicDownload } from './musicSpotify'
import { get as getSetting } from './repos/settingsRepo'
import { parseUiScale } from '@shared/uiScale'
import {
  APP_THEME_SETTING,
  appThemeBackground,
  appThemeVariantSetting,
  parseAppTheme
} from '@shared/appTheme'
import { killActiveUpdate } from './updater'
import { killActiveOcr } from './mokuroRun'
import { cancelActiveLibraryExport } from './libraryExport'
import { cancelActiveLibraryBackup } from './libraryBackup'
import { cancelActiveStorageMove, pinPicturesDir } from './storageMove'
import { cancelSlideshowSync } from './pictureLibrary'
import { killSqlSandbox } from './sqlSandbox'
import { stopActiveTts } from './tts/ttsPaths'
import { stopQuizPools } from './quizPools'
import { finalizeActiveGameSession } from './gameLaunch'
import { stopAchievementWatcher } from './achievementWatcher'
import { closeCatalogDb } from './gamesCatalogDb'
import { closeLaunchboxDb } from './launchboxCatalogDb'
import { parseArgvFiles, queueOpen } from './openFile'
import { setMainWindow as setPlayerBridgeWindow } from './playerBridge'
import { closeWidget } from './widget'
import { closeAchPopup } from './achPopup'
import { logError, logInfo } from './logBus'
import { startFileSink, stopFileSink } from './logFile'
import { settleAllOnQuit as settleAllTasksOnQuit } from './tasks'
import { cancelActiveFootballSync } from './football/sync'
import { cancelHistoryJobs } from './history/historyJobs'
import { cancelThemeVideoSaves, streamRequest as themeVideoStreamRequest } from './themeVideos'
import { cancelModJobs } from './mods'
import { cancelKindleJobs } from './kindle/kindle'
import { cancelRomScan } from './romScan'
import { installAppMenu } from './appMenu'
import { initializeSecretStorage } from './secretStorage'

// Custom scheme for serving locally-stored cover/photo images to the renderer.
// corsEnabled lets CORS-mode requests reach the handler at all: the video
// player's <video crossOrigin="anonymous"> (needed for frame capture) and its
// subtitle fetch() are refused by Chromium from the file:// renderer without
// it. The handler answers them with access-control-allow-origin: *.
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'navimg',
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true }
  }
])

// SINGLE INSTANCE — load-bearing, not politeness. Everything about this app is
// one better-sqlite3 connection to one WAL database plus process-lifetime state
// (the dictionary handle and the ad-hoc token map). A
// second process opening the same DB is a corruption risk and would silently
// run its own conversions. It matters now because file associations mean the OS
// launches the app again for every double-clicked file.
//
// The loser hands its argv to the winner via 'second-instance' and exits before
// touching the database.
//
// app.exit(0), NOT app.quit(): quit() is graceful and asynchronous, so module
// evaluation carries straight on into whenReady → initDatabase() → a window —
// the losing instance opens the database and flashes a window before dying,
// which is indistinguishable from a crash. exit() terminates now. The guard at
// the top of whenReady is the belt to this braces.
const isPrimaryInstance = app.requestSingleInstanceLock()
if (!isPrimaryInstance) {
  app.exit(0)
}

let mainWindow: BrowserWindow | null = null

// Brings the running window forward and puts the files it was given in the
// queue the renderer polls.
function receiveOpen(paths: string[]): void {
  const accepted = queueOpen(paths)
  if (accepted === 0) return
  if (!mainWindow) return
  if (mainWindow.isMinimized()) mainWindow.restore()
  mainWindow.show()
  mainWindow.focus()
}

app.on('second-instance', (_event, argv, workingDirectory) => {
  receiveOpen(parseArgvFiles(argv, workingDirectory || process.cwd()))
})

// macOS delivers opens as an event rather than argv, and can fire it BEFORE the
// app is ready. queueOpen just parks the target, so an early one is fine — the
// renderer collects it whenever it first polls.
app.on('open-file', (event, filePath) => {
  event.preventDefault()
  receiveOpen([filePath])
})

function createWindow(): void {
  let backgroundColor = appThemeBackground('lain')
  try {
    const theme = parseAppTheme(getSetting(APP_THEME_SETTING))
    backgroundColor = appThemeBackground(theme, getSetting(appThemeVariantSetting(theme)))
  } catch {
    /* the default fill must never depend on a readable setting */
  }
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 940,
    minHeight: 600,
    show: false,
    // Pre-paint window fill = the selected style's base-900 (styles.css).
    backgroundColor,
    title: 'NaviHUB',
    icon: app.isPackaged
      ? join(process.resourcesPath, 'assets', 'icon.png')
      : join(__dirname, '../../assets/icon.png'),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      // Chromium's experimental HTMLMediaElement.audioTracks: the in-app video
      // player's audio-track menu. Without it the menu never shows and the
      // system player stays the way to change language.
      enableBlinkFeatures: 'AudioVideoTracks'
    }
  })

  mainWindow = win
  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null
    // The pop-out player widget and the achievement overlay are satellites of
    // this window, not app surfaces of their own (both skip the taskbar) —
    // never leave them orphaned.
    closeWidget()
    closeAchPopup()
  })

  // Windows thumbbar buttons + widget command routing live off this handle.
  setPlayerBridgeWindow(win)

  // Native menu bar hidden unless opted in (Settings → General). The default
  // menu STAYS the application menu, so its accelerators (Ctrl+R, F11,
  // Ctrl+Shift+I, zoom keys) work either way; Ctrl+wheel zoom is the app's
  // own (App.tsx → app:bumpUiScale).
  try {
    win.setMenuBarVisibility(getSetting('ui.menuBar') === '1')
  } catch {
    /* a bad setting must never block the window */
  }

  win.on('ready-to-show', () => win.show())

  // Apply the saved UI scale. Zoom is per-webContents and resets on (re)load,
  // so set it on every did-finish-load rather than once at startup. Guarded:
  // a zoom failure must never stop the window from coming up.
  win.webContents.on('did-finish-load', () => {
    try {
      win.webContents.setZoomFactor(parseUiScale(getSetting('ui.scale')))
    } catch {
      /* fall back to 100% */
    }
  })

  // No RENDERER code path may spawn a child BrowserWindow (window.open is
  // denied here and in the widget) — external links go through the guarded
  // app:openExternal IPC (system browser) instead. The sanctioned child
  // windows are the main-process-owned pop-out player pill (widget.ts) and
  // the in-game achievement overlay (achPopup.ts).
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))

  // Right-click text menu (Electron ships none by default): cut/copy/paste in
  // inputs, copy for selected page text. Roles delegate to Chromium's native
  // clipboard actions, so keyboard shortcuts and IME text behave correctly.
  win.webContents.on('context-menu', (_e, params) => {
    const items: Electron.MenuItemConstructorOptions[] = []
    if (params.isEditable) {
      items.push(
        { role: 'cut', enabled: params.editFlags.canCut },
        { role: 'copy', enabled: params.editFlags.canCopy },
        { role: 'paste', enabled: params.editFlags.canPaste },
        { type: 'separator' },
        { role: 'selectAll', enabled: params.editFlags.canSelectAll }
      )
    } else if (params.selectionText.trim()) {
      items.push({ role: 'copy' })
    }
    if (items.length > 0) Menu.buildFromTemplate(items).popup()
  })

  if (process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(async () => {
  // A second instance must never reach the database. app.exit(0) above should
  // already have ended this process; this makes it impossible rather than
  // merely likely.
  if (!isPrimaryInstance) return

  // Before initDatabase, so the migration lines this session's upgrade emits
  // reach the file rather than only the ring.
  startFileSink()
  logInfo('app', `NaviHUB ${app.getVersion()} starting (electron ${process.versions.electron})`)

  // uncaughtException is deliberately NOT handled: registering a handler
  // suppresses Electron's default fatal behaviour, and logging-then-crashing
  // means rethrowing inside the handler. That's a change to crash semantics
  // that wants a real eyeball, so it stays out until it can be driven in the app.
  process.on('unhandledRejection', (reason) => {
    logError('app', `unhandled rejection: ${reason instanceof Error ? (reason.stack ?? reason.message) : String(reason)}`)
  })

  // Compact / restore need the database file with no connection open.
  runStartupMaintenance(app.getPath('userData'), getDbPath())
  initDatabase()
  // Seeds/syncs the built-in Japanese courses off the launch path; skipped
  // entirely when the stamped version is current (japaneseSeedLoader.ts).
  void japaneseSeedReady()
  pinPicturesDir()
  await initializeSecretStorage()
  registerIpc()

  // navimg://media/<file> -> the real file under userData/media.
  // navimg://manga/<...>.cbz/<entry> -> a page streamed out of the archive.
  // navimg://thumb/<w>/<rel> -> a disk-cached downscaled JPEG of a stored
  //   image (thumbs.ts), generated on first request — small cover slots use
  //   this so scroll grids don't decode full-resolution sources.
  // Plain files are streamed by hand (not net.fetch) so Range requests get a
  // real 206 — that's what makes <audio> seekable and lets Chromium read
  // trailing metadata (m4a moov, VBR mp3 length) without downloading it all.
  // The scheme is corsEnabled, so a CORS-mode fetch() of a missing file must
  // still see the 404 rather than a blocked response with no status.
  const notFound = (): Response =>
    new Response('Not found', { status: 404, headers: { 'access-control-allow-origin': '*' } })
  protocol.handle('navimg', async (request) => {
    const url = new URL(request.url)
    let relPath = decodeURIComponent(url.host + url.pathname)
    // navimg://themestream/<videoId> -> a theme video the user pressed Stream or
    // Download on, read as it downloads (themeVideos.ts). Once kept, its saved
    // file is served like any other.
    const themeStream = /^themestream\/(\d+)$/.exec(relPath)
    if (themeStream) {
      const served = await themeVideoStreamRequest(Number(themeStream[1]), request)
      if (served == null) return notFound()
      if (typeof served !== 'string') return served
      relPath = served
    }
    // Entry streaming is limited to the prefixes that can legitimately hold a
    // container: the manga and books libraries, and a file the OS handed us via
    // "open with" (open/<token>.cbz — the token keeps its extension precisely
    // so splitArchivePath can still find the container segment).
    const archived =
      relPath.startsWith('manga/') || relPath.startsWith('books/') || relPath.startsWith('open/')
        ? splitArchivePath(relPath)
        : null
    if (archived) {
      const opened = await openArchiveEntryStream(
        absoluteMediaPath(archived.archiveRel),
        archived.entryName
      )
      if (!opened) return notFound()
      return new Response(Readable.toWeb(opened.stream) as unknown as BodyInit, {
        headers: {
          'content-type': mimeFor(archived.entryName),
          'content-length': String(opened.size),
          // The book reader fetch()es EPUB sections from here; the scheme is
          // corsEnabled, so a CORS-mode read needs the same header as files.
          'access-control-allow-origin': '*'
        }
      })
    }

    if (relPath.startsWith('thumb/')) {
      const parsed = parseThumbRequest(relPath)
      if (!parsed) return notFound()
      const thumbAbs = await ensureThumb(parsed.width, parsed.sourceRel)
      if (!thumbAbs) return notFound()
      const st = await stat(thumbAbs)
      // Output is our own re-encode: JPEG, or PNG for a source with transparency.
      return new Response(Readable.toWeb(createReadStream(thumbAbs)) as unknown as BodyInit, {
        headers: {
          'content-type': thumbAbs.endsWith('.png') ? 'image/png' : 'image/jpeg',
          'content-length': String(st.size),
          'access-control-allow-origin': '*'
        }
      })
    }

    const absPath = absoluteMediaPath(relPath)
    let size: number
    try {
      const st = await stat(absPath)
      if (!st.isFile()) return notFound()
      size = st.size
    } catch {
      return notFound()
    }
    const baseHeaders = {
      'content-type': mimeFor(absPath),
      'accept-ranges': 'bytes',
      // navimg:// is a different origin from the renderer page, so a <video>
      // loaded from it TAINTS a canvas and the video player's frame-grab
      // (screenshot-on-a-mined-card) throws SecurityError. With this header and
      // crossOrigin="anonymous" on the element the read is allowed. Safe: the
      // scheme is privileged, local-only, and already supportFetchAPI.
      'access-control-allow-origin': '*',
      'access-control-expose-headers': 'content-length, content-range'
    }
    const range = parseByteRange(request.headers.get('range'), size)
    if (range === 'unsatisfiable') {
      return new Response(null, {
        status: 416,
        headers: { ...baseHeaders, 'content-range': `bytes */${size}` }
      })
    }
    const stream = range
      ? createReadStream(absPath, { start: range.start, end: range.end })
      : createReadStream(absPath)
    // Readable.toWeb's ReadableStream generics don't line up with dom's BodyInit.
    return new Response(Readable.toWeb(stream) as unknown as BodyInit, {
      status: range ? 206 : 200,
      headers: range
        ? {
            ...baseHeaders,
            'content-range': `bytes ${range.start}-${range.end}/${size}`,
            'content-length': String(range.end - range.start + 1)
          }
        : { ...baseHeaders, 'content-length': String(size) }
    })
  })

  createWindow()
  // After createWindow, so Menu.getApplicationMenu() has the default menu to
  // append to. Per-window bar VISIBILITY is unaffected — it stays opt-in.
  installAppMenu(() => mainWindow)

  // A cold start FROM a double-click: the file is in our own argv. Queued (not
  // pushed) like every other open — the renderer collects it on first poll.
  queueOpen(parseArgvFiles(process.argv, process.cwd()))

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  // Teardown belongs to before-quit ALONE, which app.quit() fires below. This
  // handler used to close both databases first, and before-quit then ran the
  // whole list again — including finalizeActiveGameSession(), whose comment
  // says it must run BEFORE closeDatabase(). It only worked because
  // closeDatabase() nulls the handle and getSqlite() lazily re-runs init.sql +
  // migrations + seeds to insert one row. The day that stops reopening, every
  // normal quit silently drops the final play session.
  if (process.platform !== 'darwin') app.quit()
})

app.on('before-quit', () => {
  // FIRST: stamp everything still running as "cancelled (app quit)" before the
  // killers below produce SIGKILL exit codes, which the subsystems' own status
  // objects would otherwise report as errors the user never caused.
  settleAllTasksOnQuit()
  // Football writes one complete source slice per transaction. Abort active
  // network work before the DB closes; completed slices remain resumable.
  cancelActiveFootballSync()
  // History archive copies and downloads write under a .partial name; abort
  // them so no half-copied file is left in the History folder.
  cancelHistoryJobs()
  // A theme video save streams to a .part file and records its row last.
  cancelThemeVideoSaves()
  // A mod install copies into a "<name>.navihub-partial" folder and records
  // its ledger only after the rename; abort it and remove the partial files
  // before the database closes.
  cancelModJobs()
  // The game-folder scan reads the library after its walk; stop it first.
  cancelRomScan()
  // A Kindle check stops between files so it reads nothing after the DB
  // closes; a Send to Kindle kills its running gio copy at once and writes no
  // more ledger rows (the cut-off file is offered next launch).
  cancelKindleJobs()
  // Don't let a half-finished yt-dlp outlive the app; its .part files survive
  // and resume on the next try.
  killActiveMusicDownload()
  // A half-downloaded update is resumable; don't let it outlive the app.
  killActiveUpdate()
  // A killed mokuro run loses nothing durable — finished volumes keep their
  // sidecars, and mokuro's own _ocr cache resumes the interrupted one.
  killActiveOcr()
  // Export output is staged under a .partial name; abort and remove it before
  // the process exits so it can never be mistaken for a complete bundle.
  cancelActiveLibraryExport()
  // A backup ZIP is written under a .partial name and a restore copies each
  // image through a temporary name; aborting leaves neither half-written. A
  // restore that already staged its swap finishes at the next launch.
  cancelActiveLibraryBackup()
  // A folder move only switches its setting after a complete copy, so stopping
  // it here leaves the library on its old folder (storageMove.ts).
  cancelActiveStorageMove()
  // A slideshow-folder sync stops before its next copy, so it never writes
  // into the closed database (pictureLibrary.ts).
  cancelSlideshowSync()
  // The SQL sandbox's utility process holds nothing durable — an in-memory
  // copy of a dataset that is code — so it is simply dropped.
  killSqlSandbox()
  // The Japanese voice's worker thread holds nothing durable (clips are
  // written under a .partial name and renamed), so it is simply terminated.
  stopActiveTts()
  // The quiz pool process only caches what it can rebuild; it goes before
  // closeDatabase() so its reader is not holding the WAL at the checkpoint.
  stopQuizPools()
  // Stop the achievement poll and take one last look at the emulator's save
  // file — quitting mid-session is the moment those unlocks would be lost.
  // Also must precede closeDatabase(): it writes unlock rows.
  stopAchievementWatcher()
  // The one child that is NOT killed: record the in-flight play session and
  // let the game outlive the app (it was spawned detached for exactly this).
  // Must run before closeDatabase() — it writes the session row.
  finalizeActiveGameSession()
  closeDatabase()
  closeCatalogDb()
  closeLaunchboxDb()
  closeDictDb()
  // LAST, and synchronous: every step above can log, and this is the flush that
  // gets those lines onto disk before the process goes away.
  logInfo('app', 'shutting down')
  stopFileSink()
})
