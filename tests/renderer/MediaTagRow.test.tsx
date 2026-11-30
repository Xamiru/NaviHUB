import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import MediaTagRow, { TAG_ROW_LIMIT } from '@/components/MediaTagRow'
import type { MediaTag, MediaTagGroup } from '@shared/types'
import { expectNoAxeViolations } from './accessibility'

let nextId = 1
const tag = (
  name: string,
  group: MediaTagGroup | null = null,
  weight: number | null = null,
  category: string | null = 'VNDB'
): MediaTag => ({ id: nextId++, name, category, weight, group })

const renderRow = (tags: MediaTag[]) =>
  render(
    // The expanded state is kept per history entry, so each render gets its own.
    <MemoryRouter initialEntries={[{ pathname: '/vn/1', key: `entry-${nextId++}` }]}>
      <MediaTagRow tags={tags} />
    </MemoryRouter>
  )

describe('MediaTagRow', () => {
  it('shows a short list whole with no toggle', () => {
    renderRow([tag('Mystery', 'content', 1), tag('ADV', 'technical', 0.8)])
    expect(screen.getAllByRole('link').map((l) => l.textContent)).toEqual(['Mystery', 'ADV'])
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('collapses a long list to its strongest tags and expands into source groups', async () => {
    const content = Array.from({ length: TAG_ROW_LIMIT + 5 }, (_, i) => tag(`Content ${i}`, 'content', 1 - i / 100))
    const tags = [
      tag('Drama', null, null, 'genre'),
      tag('Sexual One', 'sexual', 1),
      ...content,
      tag('ADV', 'technical', 0.2),
      tag('Hand Tag', null, null, null)
    ]
    const { container } = renderRow(tags)

    // Genres and the user's own tags always show; the strongest fill the rest.
    const links = screen.getAllByRole('link').map((l) => l.textContent)
    expect(links).toHaveLength(TAG_ROW_LIMIT)
    expect(links[0]).toBe('Drama')
    expect(links[1]).toBe('Content 0')
    expect(links.at(-1)).toBe('Hand Tag')
    expect(links).not.toContain('Sexual One')

    const toggle = screen.getByRole('button', { name: `Show all ${tags.length} tags` })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveTextContent('Show fewer tags')

    const regions = screen.getAllByRole('region').map((r) => r.getAttribute('aria-label'))
    expect(regions).toEqual(['General tags', 'Content tags', 'Technical tags', 'Sexual content tags'])
    expect(
      within(screen.getByRole('region', { name: 'General tags' }))
        .getAllByRole('link')
        .map((l) => l.textContent)
    ).toEqual(['Drama', 'Hand Tag'])
    expect(within(screen.getByRole('region', { name: 'Content tags' })).getAllByRole('link')).toHaveLength(
      content.length
    )
    expect(within(screen.getByRole('region', { name: 'Sexual content tags' })).getByRole('link')).toHaveTextContent(
      'Sexual One'
    )
    await expectNoAxeViolations(container)
  })

  it('expands an ungrouped list flat', async () => {
    const tags = Array.from({ length: TAG_ROW_LIMIT + 1 }, (_, i) => tag(`Tag ${i}`))
    renderRow(tags)
    await userEvent.click(screen.getByRole('button', { name: `Show all ${tags.length} tags` }))
    expect(screen.queryAllByRole('region')).toHaveLength(0)
    expect(screen.getAllByRole('link')).toHaveLength(tags.length)
  })
})
