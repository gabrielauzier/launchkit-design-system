import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'

import { Toggle } from './toggle'
import { renderWithProviders } from '../../test/utils'

describe('Toggle', () => {
  it('is a button that tells assistive tech whether it is pressed', () => {
    renderWithProviders(<Toggle aria-label="Mute" defaultPressed />)

    expect(screen.getByRole('button', { name: 'Mute' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('reports the flipped state on each click', async () => {
    const onPressedChange = vi.fn()
    const { user } = renderWithProviders(<Toggle aria-label="Mute" onPressedChange={onPressedChange} />)

    const toggle = screen.getByRole('button', { name: 'Mute' })
    await user.click(toggle)
    expect(onPressedChange).toHaveBeenLastCalledWith(true)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')

    await user.click(toggle)
    expect(onPressedChange).toHaveBeenLastCalledWith(false)
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })

  it('follows the state it is given when controlled', async () => {
    const onPressedChange = vi.fn()
    const { user } = renderWithProviders(
      <Toggle aria-label="Mute" pressed={false} onPressedChange={onPressedChange} />,
    )

    await user.click(screen.getByRole('button'))

    expect(onPressedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false')
  })

  it('stays silent while disabled', async () => {
    const onPressedChange = vi.fn()
    const { user } = renderWithProviders(<Toggle aria-label="Mute" disabled onPressedChange={onPressedChange} />)

    await user.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toBeDisabled()
    expect(onPressedChange).not.toHaveBeenCalled()
  })

  it('is type=button so it cannot submit the form around it', () => {
    renderWithProviders(<Toggle aria-label="Mute" />)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('marks the variant apart: only outline draws a border', () => {
    renderWithProviders(
      <>
        <Toggle aria-label="Plain" />
        <Toggle aria-label="Outlined" variant="outline" />
      </>,
    )

    expect(screen.getByRole('button', { name: 'Outlined' })).toHaveClass('border')
    expect(screen.getByRole('button', { name: 'Plain' })).not.toHaveClass('border')
  })
})
