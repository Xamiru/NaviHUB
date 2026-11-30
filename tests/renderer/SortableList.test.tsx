import { useMemo } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import {
  SortableList,
  SortableRow,
  useOptimisticReorder
} from '@/components/SortableList'

const SOURCE = [
  { itemId: 1, label: 'First' },
  { itemId: 2, label: 'Second' }
]

function Harness({ persist }: { persist: (items: typeof SOURCE) => Promise<void> }) {
  const source = useMemo(() => SOURCE, [])
  const reorder = useOptimisticReorder(source, persist, () => undefined)
  return (
    <SortableList
      ids={reorder.items.map((item) => item.itemId)}
      sensors={reorder.sensors}
      onDragEnd={reorder.onDragEnd}
    >
      {reorder.items.map((item) => (
        <SortableRow key={item.itemId} id={item.itemId}>
          {(handle) => (
            <div>
              {handle}
              <span>{item.label}</span>
            </div>
          )}
        </SortableRow>
      ))}
    </SortableList>
  )
}

function MoveHarness({ persist }: { persist: (items: typeof SOURCE) => Promise<void> }) {
  const source = useMemo(() => SOURCE, [])
  const reorder = useOptimisticReorder(source, persist, () => undefined)
  return (
    <div>
      <button onClick={() => void reorder.moveTo(2, 0)}>Second to top</button>
      <ol>
        {reorder.items.map((item) => (
          <li key={item.itemId}>{item.label}</li>
        ))}
      </ol>
    </div>
  )
}

describe('useOptimisticReorder moveTo', () => {
  it('moves optimistically and persists the new order', async () => {
    const user = userEvent.setup()
    const persist = vi.fn<(items: typeof SOURCE) => Promise<void>>(async () => undefined)
    render(<MoveHarness persist={persist} />)
    await user.click(screen.getByRole('button', { name: 'Second to top' }))
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Second', 'First'])
    expect(persist).toHaveBeenCalledWith([SOURCE[1], SOURCE[0]])
  })

  it('rolls back when persisting fails', async () => {
    const user = userEvent.setup()
    const persist = vi.fn<(items: typeof SOURCE) => Promise<void>>(async () => {
      throw new Error('disk full')
    })
    render(<MoveHarness persist={persist} />)
    await user.click(screen.getByRole('button', { name: 'Second to top' }))
    await waitFor(() =>
      expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['First', 'Second'])
    )
  })
})

describe('SortableList keyboard reordering', () => {
  it('exposes a named handle that keyboard users can lift and cancel', async () => {
    const user = userEvent.setup()
    const persist = vi.fn<(items: typeof SOURCE) => Promise<void>>(async () => undefined)
    render(<Harness persist={persist} />)

    const handles = screen.getAllByRole('button', { name: 'Move item' })
    handles[0].focus()
    await user.keyboard(' ')
    await waitFor(() => expect(handles[0]).toHaveAttribute('aria-pressed', 'true'))
    await user.keyboard('{Escape}')

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('cancelled'))
    expect(handles[0]).not.toHaveAttribute('aria-pressed')
    expect(persist).not.toHaveBeenCalled()
  })
})
