import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { CitationProvider, QuoteBlock } from '@/components/history/Citations'
import HistoryTimeline from '@/components/history/HistoryTimeline'
import type { HistoryArticleView, HistoryTimelineItem } from '@shared/types'
import type { HistorySource, Quote } from '@shared/history/schema'
import { expectNoAxeViolations } from './accessibility'

const apiMock = vi.hoisted(() => ({
  history: {
    article: vi.fn(),
    setMark: vi.fn(async () => ({ read: '2026-10-12 10:00:00', favorite: false })),
    saveNote: vi.fn(),
    imageStatus: vi.fn(async () => ({ running: false, done: 0, total: 0 })),
    archiveJobs: vi.fn(async () => []),
    sources: vi.fn(async () => []),
    search: vi.fn(async () => []),
    saveUserEntity: vi.fn(),
    userEntity: vi.fn(),
    removeUserEntity: vi.fn(),
    attachFile: vi.fn(),
    downloadSuggestion: vi.fn(),
    linkMedia: vi.fn(),
    unlinkMedia: vi.fn(),
    notes: vi.fn(async () => []),
    requests: vi.fn(async () => []),
    addRequest: vi.fn(),
    setRequestDone: vi.fn(async () => true),
    removeRequest: vi.fn(),
    browse: vi.fn(async () => [])
  },
  search: { global: vi.fn() },
  quotes: { save: vi.fn(async () => 1) },
  app: { openExternal: vi.fn() }
}))

vi.mock('@/lib/api', () => ({ api: apiMock }))
vi.mock('@/lib/player', () => ({ usePlayerControls: () => ({ playQueue: vi.fn() }) }))

const source: HistorySource = {
  v: 1,
  kind: 'source',
  id: 'book-a',
  type: 'book',
  title: 'A Fixture History',
  lang: 'en',
  contributors: [{ name: 'A. Historian', role: 'author' }],
  publisher: 'Fixture Press',
  date: '2008'
}

const quote = (id: string, text: string, lang = 'en'): Quote => ({
  id,
  text,
  lang,
  cite: { source: 'book-a', loc: { page: '155' } },
  provenance: { via: 'local-copy', at: '2026-10-12' }
})

function withQuery(ui: React.ReactNode, path = '/'): ReturnType<typeof render> {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
    </QueryClientProvider>
  )
}

beforeAll(() => {
  // Give the timeline a real width so it lays out lanes and ticks.
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private cb: ResizeObserverCallback) {}
      observe(): void {
        this.cb([{ contentRect: { width: 1000 } } as ResizeObserverEntry], this as unknown as ResizeObserver)
      }
      unobserve(): void {}
      disconnect(): void {}
    }
  )
  vi.stubGlobal('IntersectionObserver', class { observe(): void {} disconnect(): void {} })
})

beforeEach(() => vi.clearAllMocks())

describe('History citations', () => {
  it('renders quotes in their own script and opens the numbered citation', async () => {
    const user = userEvent.setup()
    const { container } = withQuery(
      <CitationProvider order={['book-a']} sources={{ 'book-a': source }}>
        <QuoteBlock quote={quote('q1', 'متن نمونه', 'fa')} />
      </CitationProvider>
    )
    const block = container.querySelector('blockquote')!
    expect(block.getAttribute('lang')).toBe('fa')
    expect(block.getAttribute('dir')).toBe('auto')
    await user.click(screen.getByRole('button', { name: /Citation 1: A Fixture History, p\. 155/ }))
    const region = screen.getByRole('region', { name: 'Citation 1' })
    expect(within(region).getByText(/Fixture Press/)).toBeTruthy()
    expect(within(region).getByText('Locator: p. 155')).toBeTruthy()
    expect(within(region).getByText(/Copied from your local copy on 2026-10-12/)).toBeTruthy()
    await expectNoAxeViolations(container)

    // The quote goes to the quote book verbatim, attributed to its source and locator.
    await user.click(within(region).getByRole('button', { name: 'Save to Quotes' }))
    await waitFor(() =>
      expect(apiMock.quotes.save).toHaveBeenCalledWith({
        text: 'متن نمونه',
        translation: null,
        speakerName: 'A. Historian',
        sourceTitle: 'A Fixture History, 2008',
        locator: 'p. 155',
        origin: 'manual'
      })
    )
    expect(within(region).getByRole('button', { name: 'Saved to Quotes' }).hasAttribute('disabled')).toBe(true)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('region', { name: 'Citation 1' })).toBeNull()
  })
})

const items: HistoryTimelineItem[] = [
  { ref: 'event:a', kind: 'event', title: 'Sample Revolution', native: null, typeLabel: 'Revolution', s: 1978, e: 1979.2, lane: 'iran', regions: ['iran'], prominence: 1, read: true, personal: false, image: null },
  { ref: 'event:b', kind: 'event', title: 'Faraway War', native: null, typeLabel: 'War', s: 1950.5, e: 1953.5, lane: 'east-asia', regions: ['east-asia'], prominence: 1, read: false, personal: false, image: null }
]

describe('History timeline', () => {
  it('selects events, zooms from the keyboard and offers the same data as a table', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { container } = withQuery(
      <HistoryTimeline items={items} periods={[]} range={{ min: 1950, max: 1980 }} selected={null} onSelect={onSelect} />
    )
    await user.click(screen.getByRole('button', { name: 'Sample Revolution, 1978 to 1979' }))
    expect(onSelect).toHaveBeenCalledWith('event:a')
    await expectNoAxeViolations(container)
    await user.click(screen.getByRole('button', { name: 'List' }))
    const table = screen.getByRole('table')
    expect(within(table).getByRole('link', { name: 'Faraway War' })).toBeTruthy()
    expect(within(table).getByText('✓ read')).toBeTruthy()
    await expectNoAxeViolations(container)
    await user.click(screen.getByRole('button', { name: 'Timeline' }))
    const track = screen.getByLabelText(/^Timeline \d{4} to \d{4}\./)
    const before = track.getAttribute('aria-label')
    track.focus()
    await user.keyboard('+')
    expect(track.getAttribute('aria-label')).not.toBe(before)
  })
})

function articleView(): HistoryArticleView {
  return {
    ref: 'event:sample',
    mapYear: null,
    rulers: [],
    successors: [],
    dependencies: [],
    events: [],
    themes: [],
    furtherReading: [],
    territory: [],
    family: [],
    rulingFamily: [],
    entity: {
      v: 1,
      kind: 'event',
      id: 'sample',
      names: [
        { text: 'Sample Revolution', lang: 'en', role: 'primary' },
        { text: 'انقلاب نمونه', lang: 'fa', role: 'native' }
      ],
      researched: '2026-10-12',
      type: 'revolution',
      start: { alts: [{ value: { d: '1979-02-11' }, cites: [{ source: 'book-a', loc: { page: '1' } }] }] },
      regions: ['iran'],
      prominence: 1,
      sections: [{ kind: 'overview', quotes: [quote('q1', 'The first quoted passage.')] }]
    },
    personal: false,
    refs: {},
    sources: { 'book-a': source },
    sourceOrder: ['book-a'],
    hero: null,
    interpretations: [
      {
        v: 1,
        kind: 'interpretation',
        id: 'sample-causes',
        about: ['event:sample'],
        topic: 'causes',
        researched: '2026-10-12',
        positions: [
          { id: 'a', category: 'scholarly', holders: [{ kind: 'scholar', name: 'A. Historian', discipline: 'historian' }], statements: [quote('s1', 'A scholarly view.')] },
          {
            id: 'b',
            category: 'fringe',
            holders: [{ kind: 'public', name: 'Various' }],
            statements: [quote('s2', 'A fringe view.')],
            reception: [quote('s3', 'How historians judged it.')]
          },
          {
            id: 'c',
            category: 'official',
            holders: [{ kind: 'state', name: 'A State' }],
            statements: [quote('s4', 'What the government said.')],
            reception: [quote('s5', 'What an inquiry found.')]
          }
        ]
      }
    ],
    children: [],
    inbound: [],
    appearsIn: [],
    meanwhile: [],
    contemporaries: [],
    media: [],
    archive: [],
    mark: { read: null, favorite: false },
    note: null,
    solarHijri: true,
    lunarHijri: true,
    datedNarration: { share: 0.75, oldest: 1911 }
  }
}

describe('History article page', () => {
  it('shows dates in both calendars, labelled interpretations and marks the page read', async () => {
    const { default: HistoryArticlePage } = await import('@/pages/HistoryArticlePage')
    apiMock.history.article.mockResolvedValue(articleView())
    const user = userEvent.setup()
    withQuery(
      <Routes>
        <Route path="/history/event/:id" element={<HistoryArticlePage kind="event" />} />
      </Routes>,
      '/history/event/sample'
    )
    expect(await screen.findByRole('heading', { level: 1, name: 'Sample Revolution' })).toBeTruthy()
    expect(screen.getAllByText(/22 Bahman 1357 SH/).length).toBeGreaterThan(0)
    expect(screen.getByText('Fringe')).toBeTruthy()
    expect(screen.getByText('How scholars received it')).toBeTruthy()
    // A government's words are a claim, answered by an independent assessment.
    expect(screen.getByText('Government claim')).toBeTruthy()
    expect(screen.getByText('Independent assessment')).toBeTruthy()
    // Most of the narrative rests on older scholarship: the Sources section says so.
    expect(screen.getByText(/rests on works published before 1950, the oldest from 1911/)).toBeTruthy()
    expect(screen.getByText('The first quoted passage.')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Mark as read' }))
    await waitFor(() => expect(apiMock.history.setMark).toHaveBeenCalledWith('event:sample', 'read', true))
  })
})

describe('History reading progress', () => {
  it('counts read events by region and era and links each row to what is left', async () => {
    const { default: ReadingProgress } = await import('@/components/history/ReadingProgress')
    const { container } = withQuery(<ReadingProgress items={items} />)
    const iran = screen.getByRole('link', { name: /Iran.*1 of 1 read/ })
    expect(iran.getAttribute('href')).toBe('/history/browse?kind=event&region=iran&status=unread')
    expect(screen.getByRole('link', { name: /East Asia.*0 of 1 read/ })).toBeTruthy()
    expect(screen.getByRole('link', { name: /1900s.*1 of 2 read/ }).getAttribute('href')).toBe('/history/browse?kind=event&era=c1900&status=unread')
    await expectNoAxeViolations(container)
  })
})

describe('History family', () => {
  const ref = (r: string, title: string) => ({
    ref: r, kind: 'person' as const, title, native: null, years: null, sub: null, image: null, region: null, personal: false, missing: false
  })
  it('lists a person\'s cited relatives by tie and a state\'s ruling family as a tree', async () => {
    const { FamilyList, RulingFamilyTree } = await import('@/components/history/FamilyTree')
    const cites = [{ source: 'book-a', loc: { page: '9' } }]
    const view: HistoryArticleView = {
      ...articleView(),
      refs: { 'person:father': ref('person:father', 'The Father'), 'person:son': ref('person:son', 'The Son'), 'person:prince': ref('person:prince', 'A Prince') },
      family: [
        { person: 'person:son', rel: 'child', cites },
        { person: 'person:father', rel: 'parent', cites }
      ],
      rulingFamily: [
        {
          person: 'person:father',
          ruler: true,
          children: [{ person: 'person:prince', ruler: false, children: [{ person: 'person:son', ruler: true, children: [] }] }]
        }
      ]
    }
    const { container } = withQuery(
      <CitationProvider order={['book-a']} sources={{ 'book-a': source }}>
        <FamilyList view={view} />
        <RulingFamilyTree view={view} />
      </CitationProvider>
    )
    const groups = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(groups).toEqual(['Parents', 'Children'])
    expect(screen.getAllByRole('button', { name: /Citation 1: A Fixture History, p\. 9/ })).toHaveLength(2)
    const tree = screen.getByRole('list', { name: /Ruling family/ })
    expect(within(tree).getByText('(held no office here)')).toBeTruthy()
    expect(within(tree).getByRole('link', { name: 'The Son' }).getAttribute('href')).toBe('/history/person/son')
    await expectNoAxeViolations(container)
  })
})

describe('History editor', () => {
  it('refuses to save until the validator is satisfied and lists what is missing', async () => {
    const { default: HistoryEditPage } = await import('@/pages/HistoryEditPage')
    apiMock.history.saveUserEntity.mockResolvedValue({
      ok: false,
      id: null,
      issues: [{ severity: 'error', code: 'uncited', message: 'start.alts[0]: at least one citation is required' }]
    })
    const user = userEvent.setup()
    withQuery(
      <Routes>
        <Route path="/history/new/:kind" element={<HistoryEditPage />} />
      </Routes>,
      '/history/new/event'
    )
    await user.type(await screen.findByLabelText('Name'), 'My event')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    const alert = await screen.findByRole('alert')
    expect(within(alert).getByText(/at least one citation is required/)).toBeTruthy()
    expect(apiMock.history.saveUserEntity).toHaveBeenCalledWith(expect.objectContaining({ kind: 'event', names: [expect.objectContaining({ text: 'My event' })] }))
  })
})

describe('History requests', () => {
  it('asks for a page, lists open and resolved requests and marks one done', async () => {
    const { default: HistoryCorrectionsPage } = await import('@/pages/HistoryCorrectionsPage')
    apiMock.history.requests.mockResolvedValue([
      { id: 1, query: 'Kingdom of Benin', body: 'the 1897 expedition', createdAt: '2026-10-18 09:00:00', doneAt: null, resolved: null },
      {
        id: 2,
        query: 'Sample Revolution',
        body: '',
        createdAt: '2026-10-17 09:00:00',
        doneAt: null,
        resolved: { ref: 'event:sample-revolution', kind: 'event', title: 'Sample Revolution', native: null, years: '1978', sub: 'Revolution', image: null }
      }
    ] as never)
    apiMock.history.addRequest.mockResolvedValue({ id: 3, query: 'Roman Empire', body: '', createdAt: '2026-10-18 10:00:00', doneAt: null } as never)
    const user = userEvent.setup()
    const { container } = withQuery(<HistoryCorrectionsPage />, '/history/corrections')
    await user.click(await screen.findByRole('button', { name: /Requests/ }))
    expect(await screen.findByText('Kingdom of Benin')).toBeTruthy()
    expect(screen.getByText('the 1897 expedition')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Now available: Sample Revolution' })).toBeTruthy()

    await user.type(screen.getByLabelText('Name to look up'), 'Roman Empire')
    await user.click(screen.getByRole('button', { name: 'Request page' }))
    await waitFor(() => expect(apiMock.history.addRequest).toHaveBeenCalledWith('Roman Empire', ''))

    await user.click(screen.getAllByRole('button', { name: 'Mark done' })[0])
    expect(apiMock.history.setRequestDone).toHaveBeenCalledWith(1, true)
    await expectNoAxeViolations(container)
  })
})

describe('History browse', () => {
  const info = (ref: string, title: string, kind: string, sub: string | null = null) => ({
    ref, kind, title, native: null, years: null, sub, image: null, region: null, personal: false, missing: false
  })
  it('opens on the kind in the URL, filters by status and lists debates by their subject', async () => {
    const { default: HistoryBrowsePage } = await import('@/pages/HistoryBrowsePage')
    apiMock.history.browse.mockResolvedValue([
      { info: info('person:mosaddegh', 'Mohammad Mosaddegh', 'person', 'Prime minister'), s: 1882, regions: ['iran'], types: ['statesman'], prominence: null, read: true, favorite: false, about: [] },
      { info: info('person:curzon', 'Lord Curzon', 'person'), s: 1859, regions: ['europe'], types: ['statesman'], prominence: null, read: false, favorite: false, about: [] },
      { info: info('event:coup', '1953 Iranian coup', 'event'), s: 1953, regions: ['iran'], types: ['coup'], prominence: 1, read: false, favorite: false, about: [] },
      {
        info: info('interpretation:coup-causes', 'Causes', 'interpretation'),
        s: 1953,
        regions: ['iran'],
        types: ['causes'],
        prominence: null,
        read: false,
        favorite: false,
        about: [info('event:coup', '1953 Iranian coup', 'event')]
      }
    ] as never)
    const user = userEvent.setup()
    const { container } = withQuery(<HistoryBrowsePage />, '/history/browse?kind=person')
    expect(await screen.findByText('Mohammad Mosaddegh')).toBeTruthy()
    expect(screen.getByText('Lord Curzon')).toBeTruthy()
    expect(screen.queryByText('1953 Iranian coup')).toBeNull()
    expect(screen.getByRole('button', { name: /People 2/ }).getAttribute('aria-pressed')).toBe('true')

    await user.selectOptions(screen.getByLabelText('Status'), 'unread')
    expect(screen.queryByText('Mohammad Mosaddegh')).toBeNull()
    expect(screen.getByText('Lord Curzon')).toBeTruthy()

    await user.click(screen.getByRole('button', { name: /Debates 1/ }))
    expect(screen.getByRole('link', { name: '1953 Iranian coup' }).getAttribute('href')).toBe('/history/event/coup')
    await expectNoAxeViolations(container)
  })
})
