import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import PageHeader from '../components/PageHeader'
import CoverImage from '../components/CoverImage'
import Tabs, { TabPanel } from '../components/Tabs'
import KindleGuideDialog from '../components/kindle/KindleGuide'
import KindleImportDialog from '../components/kindle/KindleImportDialog'
import KindleMakeBooks from '../components/kindle/KindleMakeBooks'
import KindlePanel from '../components/kindle/KindlePanel'
import KindleUnfinishedSends from '../components/kindle/KindleUnfinishedSends'
import KindleLinkDialog from '../components/kindle/KindleLinkDialog'
import { api } from '../lib/api'
import { confirmDialog } from '../lib/confirm'
import { useSettings } from '../lib/hooks'
import { bytes, percent, readTime } from '../lib/kindle'
import { usePersistedState } from '../lib/navState'
import { qk } from '../lib/queryKeys'
import { toast } from '../lib/toast'
import type { KindleDeviceBook, KindleDeviceInfo, KindleDeviceSeries, KindleStatus } from '@shared/types'

// /books/kindle — the Kindle (KOReader) bridge. Nothing touches the device
// until Check Kindle is pressed; the check reads only, and keeps a copy of
// KOReader's data under userData/kindle/snapshots.
//
// Layout: the Kindle itself on the left (connect card, or the device strip,
// what needs linking, then what is linked as covers), and the tools that work
// without a device on the right (unfinished sends, making books, the copied
// folder). The guide opens in a dialog from the header.

// KOReader stores its "On hold" status as 'abandoned'.
const STATUS_LABEL = { reading: 'Reading', complete: 'Finished', abandoned: 'On hold' } as const

type ShelfTab = 'books' | 'manga'

export default function KindlePage() {
  const qc = useQueryClient()
  const { data: status, isLoading, isError, refetch } = useQuery({
    queryKey: qk.kindle.status,
    queryFn: () => api.kindle.status()
  })
  const { data: settings } = useSettings()
  const folder = settings?.['kindle.folder'] || ''
  const [checking, setChecking] = useState(false)
  const [importing, setImporting] = useState(false)
  const [guide, setGuide] = useState(false)
  const [linking, setLinking] = useState<KindleDeviceBook | null>(null)
  const [linkingSeries, setLinkingSeries] = useState<KindleDeviceSeries | null>(null)

  async function check(): Promise<void> {
    setChecking(true)
    try {
      const next = await api.kindle.check()
      qc.setQueryData<KindleStatus>(qk.kindle.status, next)
    } finally {
      setChecking(false)
    }
  }

  async function refresh(): Promise<void> {
    await qc.invalidateQueries({ queryKey: qk.kindle.all })
  }

  async function chooseFolder(): Promise<void> {
    const picked = await api.files.chooseFolder('Choose the copied Kindle folder', folder || undefined)
    if (!picked) return
    await api.settings.set('kindle.folder', picked)
    await qc.invalidateQueries({ queryKey: qk.settings.all })
  }

  async function forgetFolder(): Promise<void> {
    await api.settings.set('kindle.folder', '')
    await qc.invalidateQueries({ queryKey: qk.settings.all })
  }

  async function undo(): Promise<void> {
    const ok = await confirmDialog(
      'Undo the last Kindle import? Progress, status, quotes and reading days go back to how they were, except anything you have changed since.',
      { confirmLabel: 'Undo import' }
    )
    if (!ok) return
    const r = await api.kindle.undoLastImport()
    toast(
      r.kept > 0
        ? `Undone. ${r.kept} ${r.kept === 1 ? 'item was' : 'items were'} changed since the import and kept.`
        : 'The last Kindle import was undone.',
      'success'
    )
    void qc.invalidateQueries({ queryKey: qk.kindle.all })
    void qc.invalidateQueries({ queryKey: qk.media.all })
    void qc.invalidateQueries({ queryKey: qk.quotes.all })
    void qc.invalidateQueries({ queryKey: qk.checklist.all })
    // Undo can take imported words back out of the decks.
    void qc.invalidateQueries({ queryKey: qk.english.all })
    void qc.invalidateQueries({ queryKey: qk.japanese.all })
  }

  async function link(book: KindleDeviceBook, mediaId: number): Promise<void> {
    if (!book.partialMd5) return
    await api.kindle.link(book.partialMd5, mediaId)
    setLinking(null)
    await refresh()
  }

  async function unlink(book: KindleDeviceBook): Promise<void> {
    if (!book.partialMd5) return
    await api.kindle.unlink(book.partialMd5)
    await refresh()
  }

  async function linkSeries(series: KindleDeviceSeries, mediaId: number): Promise<void> {
    await api.kindle.linkSeries(series.key, mediaId)
    setLinkingSeries(null)
    await refresh()
  }

  async function unlinkSeries(series: KindleDeviceSeries): Promise<void> {
    await api.kindle.unlinkSeries(series.key)
    await refresh()
  }

  const device = status?.device ?? null
  const books = status?.books ?? []
  const series = status?.series ?? []

  return (
    <div className="mx-auto max-w-[1600px] p-6">
      <PageHeader
        title="Kindle"
        back={{ to: '/books', label: 'Books' }}
        subtitle="Reading progress, highlights and reading time from KOReader."
        actions={
          <>
            <button type="button" className="btn-ghost" onClick={() => setGuide(true)}>
              How it works
            </button>
            {status?.canUndoImport && (
              <button type="button" className="btn-ghost" onClick={() => void undo()}>
                Undo last import
              </button>
            )}
            {device && (
              <>
                <button type="button" className="btn-ghost" disabled={checking} onClick={() => void check()}>
                  {checking ? 'Checking…' : 'Check again'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={checking}
                  onClick={() => setImporting(true)}
                >
                  Import from Kindle…
                </button>
              </>
            )}
          </>
        }
      />

      {isError ? (
        <div className="text-sm">
          <p className="text-signal-anomaly">Could not read the Kindle status.</p>
          <button type="button" className="btn-ghost mt-2 text-xs" onClick={() => void refetch()}>
            Try again
          </button>
        </div>
      ) : isLoading ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-8">
            {status?.error && (
              <p role="alert" className="text-sm text-signal-anomaly">
                The last check failed: {status.error}
              </p>
            )}

            {device ? (
              <>
                <DeviceStrip
                  device={device}
                  checkedAt={status?.checkedAt ?? null}
                  lastImportAt={status?.lastImportAt ?? null}
                  books={books.length}
                  series={series.length}
                />
                <NeedsLinking
                  books={books.filter((b) => b.mediaId == null)}
                  series={series.filter((s) => s.mediaId == null)}
                  onLinkBook={setLinking}
                  onLinkSeries={setLinkingSeries}
                  onPickBook={(b, id) => void link(b, id)}
                  onPickSeries={(s, id) => void linkSeries(s, id)}
                />
                <Shelf
                  books={books.filter((b) => b.mediaId != null)}
                  series={series.filter((s) => s.mediaId != null)}
                  onUnlinkBook={(b) => void unlink(b)}
                  onUnlinkSeries={(s) => void unlinkSeries(s)}
                />
              </>
            ) : (
              <ConnectCard
                checked={!!status?.checkedAt}
                checking={checking}
                onCheck={() => void check()}
                folder={folder}
                onChooseFolder={() => void chooseFolder()}
                onForgetFolder={() => void forgetFolder()}
              />
            )}
          </div>

          <aside className="min-w-0 space-y-8" aria-label="Kindle tools">
            <KindleUnfinishedSends />
            <KindleMakeBooks />
            {device && (
              <CopiedFolder
                folder={folder}
                onChoose={() => void chooseFolder()}
                onForget={() => void forgetFolder()}
              />
            )}
          </aside>
        </div>
      )}

      {guide && <KindleGuideDialog onClose={() => setGuide(false)} />}
      {importing && status?.device && (
        <KindleImportDialog scanId={status.checkedAt ?? ''} onClose={() => setImporting(false)} />
      )}
      {linking && (
        <KindleLinkDialog
          name={linking.title}
          onPick={(id) => void link(linking, id)}
          onClose={() => setLinking(null)}
        />
      )}
      {linkingSeries && (
        <KindleLinkDialog
          name={linkingSeries.name}
          mediaType="manga"
          onPick={(id) => void linkSeries(linkingSeries, id)}
          onClose={() => setLinkingSeries(null)}
        />
      )}
    </div>
  )
}

function ConnectCard({
  checked,
  checking,
  onCheck,
  folder,
  onChooseFolder,
  onForgetFolder
}: {
  checked: boolean
  checking: boolean
  onCheck: () => void
  folder: string
  onChooseFolder: () => void
  onForgetFolder: () => void
}) {
  const headingId = useId()
  return (
    <section
      className="card grid overflow-hidden xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      aria-labelledby={headingId}
    >
      <div className="p-6">
        <h2 id={headingId} className="text-xl font-semibold">
          {checked ? 'No Kindle found' : 'Connect your Kindle'}
        </h2>
        <ol className="mt-4 space-y-3 text-sm">
          {[
            'Plug the Kindle in with USB.',
            'Unlock it and wait until it shows up in the file manager.',
            'Press Check Kindle. It only reads; nothing on the Kindle changes.'
          ].map((step, i) => (
            <li key={step} className="flex gap-3">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-subtle text-xs text-ink-secondary"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <span className="pt-0.5 text-ink-secondary">{step}</span>
            </li>
          ))}
        </ol>
        <button type="button" className="btn-primary mt-6" disabled={checking} onClick={onCheck}>
          {checking ? 'Checking…' : 'Check Kindle'}
        </button>
      </div>
      <div className="border-t border-line-subtle bg-base-900/40 p-6 xl:border-l xl:border-t-0">
        <h3 className="font-medium">No Kindle at hand?</h3>
        <p className="mt-2 text-sm text-gray-400">
          Copy the Kindle&apos;s <code>documents</code> and <code>koreader</code> folders into one folder and
          choose it here. This is the only way on Windows for now. A connected Kindle is always used first.
        </p>
        {folder && (
          <p className="mt-3 break-all rounded border border-line-subtle px-2 py-1.5 text-xs text-ink-secondary">
            {folder}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn-ghost text-xs" onClick={onChooseFolder}>
            {folder ? 'Change folder…' : 'Choose folder…'}
          </button>
          {folder && (
            <button type="button" className="btn-ghost text-xs" onClick={onForgetFolder}>
              Forget folder
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function DeviceStrip({
  device,
  checkedAt,
  lastImportAt,
  books,
  series
}: {
  device: KindleDeviceInfo
  checkedAt: string | null
  lastImportAt: string | null
  books: number
  series: number
}) {
  const known = device.freeBytes != null && device.totalBytes != null && device.totalBytes > 0
  const usedShare = known ? 1 - device.freeBytes! / device.totalBytes! : 0
  return (
    <section className="card p-5" aria-label="Device">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-xl font-semibold">{device.label}</h2>
        {checkedAt && (
          <span className="text-xs text-gray-400">Checked {new Date(checkedAt).toLocaleString()}</span>
        )}
      </div>
      <p className="mt-1 truncate text-xs text-gray-500" title={device.location}>
        {device.location}
      </p>

      <div className="mt-4">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-gray-400">Storage</span>
          <span>
            {known ? `${bytes(device.freeBytes!)} free of ${bytes(device.totalBytes!)}` : 'Free space unknown'}
          </span>
        </div>
        {known && (
          <div
            className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-base-700"
            role="img"
            aria-label={`${Math.round(usedShare * 100)}% used`}
          >
            <div className="h-full rounded-full bg-accent" style={{ width: `${Math.round(usedShare * 100)}%` }} />
          </div>
        )}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line-subtle pt-4 text-sm sm:grid-cols-4">
        <Fact label="KOReader" value={device.hasKoReader ? 'Installed' : 'Not found'} />
        <Fact label="Books" value={String(books)} />
        <Fact label="Manga series" value={String(series)} />
        <Fact
          label="Last import"
          value={lastImportAt ? new Date(`${lastImportAt}Z`).toLocaleDateString() : 'Never'}
        />
      </dl>
    </section>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-gray-400">{label}</dt>
      <dd className="truncate font-medium">{value}</dd>
    </div>
  )
}

function bookMeta(b: KindleDeviceBook): string {
  return [
    b.authors,
    b.status ? STATUS_LABEL[b.status] : null,
    percent(b.percent),
    b.highlights > 0 ? `${b.highlights} ${b.highlights === 1 ? 'highlight' : 'highlights'}` : null,
    b.readSeconds > 0 ? `read ${readTime(b.readSeconds)}` : null
  ]
    .filter(Boolean)
    .join(' · ')
}

// "volumes 1-3, 5", for the read volume files of a series.
function volumeRanges(volumes: number[]): string {
  const parts: string[] = []
  let start = volumes[0]
  let prev = volumes[0]
  for (const v of [...volumes.slice(1), NaN]) {
    if (v === prev + 1) {
      prev = v
      continue
    }
    parts.push(start === prev ? `${start}` : `${start}-${prev}`)
    start = v
    prev = v
  }
  return `${volumes.length === 1 ? 'volume' : 'volumes'} ${parts.join(', ')}`
}

// Manga series: one folder of comic files under documents/, linked as a whole
// to a library manga. Chapter progress comes from the chapter numbers in the
// file names, so the link is per series.
function seriesMeta(s: KindleDeviceSeries): string {
  return [
    `${s.files} ${s.files === 1 ? 'file' : 'files'}`,
    s.numbering === 'unclear'
      ? 'chapter numbers restart in each volume, so set progress by hand'
      : s.lastChapter != null
      ? s.numbering === 'per-volume'
        ? `read up to chapter ${s.lastChapter}, counted in volume order`
        : `read up to chapter ${s.lastChapter}`
      : null,
    s.volumesRead.length ? `read ${volumeRanges(s.volumesRead)}` : null,
    s.readSeconds > 0 ? `read ${readTime(s.readSeconds)}` : null
  ]
    .filter(Boolean)
    .join(' · ')
}

// Everything on the Kindle that is not linked yet: the one list to work
// through. Each row offers its best match as one button and a search for any
// other; a book KOReader has never opened has no fingerprint to link by.
function NeedsLinking({
  books,
  series,
  onLinkBook,
  onLinkSeries,
  onPickBook,
  onPickSeries
}: {
  books: KindleDeviceBook[]
  series: KindleDeviceSeries[]
  onLinkBook: (b: KindleDeviceBook) => void
  onLinkSeries: (s: KindleDeviceSeries) => void
  onPickBook: (b: KindleDeviceBook, mediaId: number) => void
  onPickSeries: (s: KindleDeviceSeries, mediaId: number) => void
}) {
  const total = books.length + series.length
  const rank = (b: KindleDeviceBook): number => (!b.partialMd5 ? 2 : b.suggestions.length ? 0 : 1)
  const orderedBooks = [...books].sort((a, b) => rank(a) - rank(b))
  const orderedSeries = [...series].sort(
    (a, b) => Number(!a.suggestions.length) - Number(!b.suggestions.length)
  )
  if (total === 0) {
    return (
      <KindlePanel title="Needs linking">
        <p className="text-sm text-gray-400">Everything on the Kindle is linked to your library.</p>
      </KindlePanel>
    )
  }
  return (
    <KindlePanel title="Needs linking" aside={`${total} to link`}>
      <p className="mb-3 text-xs text-gray-400">
        Link each one to your library to import its progress and highlights.
      </p>
      <ul className="card divide-y divide-line-subtle">
        {orderedBooks.map((b) => (
          <LinkRow
            key={b.key}
            kind="Book"
            name={b.title}
            path={b.devicePath}
            meta={bookMeta(b)}
            blocked={!b.partialMd5 ? 'Open it once in KOReader before it can be linked.' : null}
            suggestion={b.suggestions[0] ?? null}
            noun="book"
            onPick={(id) => onPickBook(b, id)}
            onSearch={() => onLinkBook(b)}
          />
        ))}
        {orderedSeries.map((s) => (
          <LinkRow
            key={`series:${s.key}`}
            kind="Manga"
            name={s.name}
            path={`documents/${s.key}`}
            meta={seriesMeta(s)}
            blocked={null}
            suggestion={s.suggestions[0] ?? null}
            noun="manga"
            onPick={(id) => onPickSeries(s, id)}
            onSearch={() => onLinkSeries(s)}
          />
        ))}
      </ul>
    </KindlePanel>
  )
}

function LinkRow({
  kind,
  name,
  path,
  meta,
  blocked,
  suggestion,
  noun,
  onPick,
  onSearch
}: {
  kind: string
  name: string
  path: string | null
  meta: string
  blocked: string | null
  suggestion: { mediaId: number; title: string } | null
  noun: string
  onPick: (mediaId: number) => void
  onSearch: () => void
}) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium" title={path ? `${name}\n${path}` : name}>
          <span className="mr-2 text-xs font-normal uppercase tracking-wider text-gray-500">{kind}</span>
          {name}
        </p>
        {meta && (
          <p className="truncate text-xs text-gray-400" title={meta}>
            {meta}
          </p>
        )}
        {blocked && <p className="text-xs text-gray-400">{blocked}</p>}
      </div>
      {!blocked && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {suggestion && (
            <button type="button" className="btn-ghost text-xs" onClick={() => onPick(suggestion.mediaId)}>
              Link to {suggestion.title}
            </button>
          )}
          <button type="button" className="btn-ghost text-xs" onClick={onSearch}>
            {suggestion ? 'Other…' : `Find the ${noun}…`}
          </button>
        </div>
      )}
    </li>
  )
}

// What is linked, as covers from the library: Books and Manga on two tabs.
function Shelf({
  books,
  series,
  onUnlinkBook,
  onUnlinkSeries
}: {
  books: KindleDeviceBook[]
  series: KindleDeviceSeries[]
  onUnlinkBook: (b: KindleDeviceBook) => void
  onUnlinkSeries: (s: KindleDeviceSeries) => void
}) {
  const [tab, setTab] = usePersistedState<ShelfTab>(
    'kindle.shelf',
    books.length === 0 && series.length > 0 ? 'manga' : 'books'
  )
  const tabsId = 'kindle-shelf'
  return (
    <KindlePanel title="Linked to your library">
      <Tabs
        id={tabsId}
        label="Linked items"
        tabs={[
          { key: 'books', label: 'Books', count: books.length },
          { key: 'manga', label: 'Manga', count: series.length }
        ]}
        value={tab}
        onChange={setTab}
        className="mb-4"
      />
      <TabPanel tabsId={tabsId} value={tab}>
        {tab === 'books' ? (
          books.length === 0 ? (
            <p className="text-sm text-gray-400">No book on the Kindle is linked yet.</p>
          ) : (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
              {books.map((b) => (
                <ShelfCard
                  key={b.key}
                  to={`/books/${b.mediaId}`}
                  title={b.mediaTitle ?? b.title}
                  path={b.devicePath}
                  cover={b.mediaCover}
                  share={b.percent}
                  meta={bookMeta(b)}
                  sent={b.link === 'sent'}
                  onUnlink={b.link === 'linked' ? () => onUnlinkBook(b) : null}
                />
              ))}
            </ul>
          )
        ) : series.length === 0 ? (
          <p className="text-sm text-gray-400">No manga series on the Kindle is linked yet.</p>
        ) : (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
            {series.map((s) => (
              <ShelfCard
                key={s.key}
                to={`/manga/${s.mediaId}`}
                title={s.mediaTitle ?? s.name}
                path={`documents/${s.key}`}
                cover={s.mediaCover}
                share={null}
                meta={[seriesMeta(s), s.mediaTitle !== s.name ? `folder ${s.name}` : null]
                  .filter(Boolean)
                  .join(' · ')}
                sent={false}
                onUnlink={() => onUnlinkSeries(s)}
              />
            ))}
          </ul>
        )}
      </TabPanel>
    </KindlePanel>
  )
}

function ShelfCard({
  to,
  title,
  path,
  cover,
  share,
  meta,
  sent,
  onUnlink
}: {
  to: string
  title: string
  path: string | null
  cover: string | null
  share: number | null
  meta: string
  sent: boolean
  onUnlink: (() => void) | null
}) {
  const line = [meta, sent ? 'sent from NaviHUB' : null].filter(Boolean).join(' · ')
  return (
    <li className="group flex min-w-0 flex-col">
      <Link to={to} className="block" tabIndex={-1} aria-hidden="true">
        <CoverImage path={cover} alt="" thumbWidth={320} className="aspect-[2/3] w-full" />
      </Link>
      {share != null && (
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-base-700" aria-hidden="true">
          <div className="h-full bg-accent" style={{ width: `${Math.round(share * 100)}%` }} />
        </div>
      )}
      <Link to={to} className="mt-2 line-clamp-2 text-sm font-medium hover:text-signal-link hover:underline">
        {title}
      </Link>
      <p
        className="mt-0.5 line-clamp-3 text-xs text-gray-400"
        title={[line, path].filter(Boolean).join('\n')}
      >
        {line}
      </p>
      {onUnlink && (
        <button
          type="button"
          className="mt-1 self-start text-xs text-gray-500 opacity-0 transition-opacity hover:text-ink focus:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100"
          onClick={onUnlink}
          aria-label={`Unlink ${title}`}
        >
          Unlink
        </button>
      )}
    </li>
  )
}

function CopiedFolder({
  folder,
  onChoose,
  onForget
}: {
  folder: string
  onChoose: () => void
  onForget: () => void
}) {
  return (
    <KindlePanel title="Copied folder">
      <p className="text-xs text-gray-400">
        {folder ? 'Used when no Kindle is connected.' : 'None. Used only when no Kindle is connected.'}
      </p>
      {folder && <p className="mt-2 break-all text-xs text-ink-secondary">{folder}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className="btn-ghost text-xs" onClick={onChoose}>
          {folder ? 'Change…' : 'Choose folder…'}
        </button>
        {folder && (
          <button type="button" className="btn-ghost text-xs" onClick={onForget}>
            Forget
          </button>
        )}
      </div>
    </KindlePanel>
  )
}
