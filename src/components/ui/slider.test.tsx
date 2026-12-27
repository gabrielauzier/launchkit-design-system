import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'

import { Slider } from './slider'
import { renderWithProviders } from '../../test/utils'

describe('Slider', () => {
  it('names the thumb, the element assistive tech reads, and exposes its range', () => {
    renderWithProviders(<Slider aria-label="Volume" defaultValue={[30]} min={0} max={80} />)

    const thumb = screen.getByRole('slider', { name: 'Volume' })
    expect(thumb).toHaveAttribute('aria-valuenow', '30')
    expect(thumb).toHaveAttribute('aria-valuemin', '0')
    expect(thumb).toHaveAttribute('aria-valuemax', '80')
  })

  it('moves one step with the arrow keys and reports the new value', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <Slider aria-label="Volume" defaultValue={[50]} step={5} onValueChange={onValueChange} />,
    )

    screen.getByRole('slider').focus()
    await user.keyboard('{ArrowRight}')
    expect(onValueChange).toHaveBeenLastCalledWith([55])

    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(onValueChange).toHaveBeenLastCalledWith([45])
  })

  it('stops at the ends of the range', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <Slider aria-label="Volume" defaultValue={[99]} onValueChange={onValueChange} />,
    )

    screen.getByRole('slider').focus()
    await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')

    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '100')
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it('follows the value it is given when controlled', () => {
    const { rerender } = renderWithProviders(<Slider aria-label="Volume" value={[20]} />)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '20')

    rerender(<Slider aria-label="Volume" value={[70]} />)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '70')
  })

  it('shows one thumb per value, and a single one at the minimum with no value', () => {
    const { unmount } = renderWithProviders(<Slider aria-label="Range" defaultValue={[10, 60]} />)
    expect(screen.getAllByRole('slider').map((thumb) => thumb.getAttribute('aria-valuenow'))).toEqual(['10', '60'])
    unmount()

    renderWithProviders(<Slider aria-label="Volume" min={5} />)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '5')
  })

  it('stays silent while disabled', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <Slider aria-label="Volume" defaultValue={[50]} disabled onValueChange={onValueChange} />,
    )

    screen.getByRole('slider').focus()
    await user.keyboard('{ArrowRight}')

    expect(onValueChange).not.toHaveBeenCalled()
  })
})
