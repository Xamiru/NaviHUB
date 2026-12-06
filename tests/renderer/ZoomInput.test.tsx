import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ZoomField, parseZoomPercent } from '@/components/reader/ZoomInput'

describe('parseZoomPercent', () => {
  it('reads a percent, with or without the sign, and clamps to 50-400', () => {
    expect(parseZoomPercent('150')).toBe(1.5)
    expect(parseZoomPercent(' 175 % ')).toBe(1.75)
    expect(parseZoomPercent('133.4')).toBe(1.33)
    expect(parseZoomPercent('20')).toBe(0.5)
    expect(parseZoomPercent('900')).toBe(4)
  })

  it('rejects anything that is not a positive number', () => {
    for (const bad of ['', 'abc', '-50', '0', '1e2', '12x']) expect(parseZoomPercent(bad), bad).toBeNull()
  })
})

function Host({ onChange }: { onChange: (z: number) => void }) {
  const [zoom, setZoom] = useState(1)
  return (
    <ZoomField
      zoom={zoom}
      onChange={(z) => {
        onChange(z)
        setZoom(z)
      }}
    />
  )
}

describe('ZoomField', () => {
  it('applies a typed zoom on Enter and shows it', async () => {
    const onChange = vi.fn()
    render(<Host onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: 'Zoom percent' })
    expect(input).toHaveValue('100')
    await userEvent.click(input)
    await userEvent.keyboard('{Control>}a{/Control}240{Enter}')
    expect(onChange).toHaveBeenCalledWith(2.4)
    expect(input).toHaveValue('240')
    expect(input).not.toHaveFocus()
  })

  it('snaps back on a bad value or Escape without changing the zoom', async () => {
    const onChange = vi.fn()
    render(<Host onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: 'Zoom percent' })
    await userEvent.click(input)
    await userEvent.keyboard('{Control>}a{/Control}abc{Enter}')
    expect(input).toHaveValue('100')
    await userEvent.click(input)
    await userEvent.keyboard('{Control>}a{/Control}300{Escape}')
    expect(input).toHaveValue('100')
    expect(onChange).not.toHaveBeenCalled()
  })
})
