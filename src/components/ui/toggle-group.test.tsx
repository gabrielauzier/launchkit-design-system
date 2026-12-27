import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'

import { ToggleGroup, ToggleGroupItem } from './toggle-group'
import { renderWithProviders } from '../../test/utils'

const items = (
  <>
    <ToggleGroupItem value="guitar">Guitar</ToggleGroupItem>
    <ToggleGroupItem value="keyboard">Keyboard</ToggleGroupItem>
    <ToggleGroupItem value="voice" disabled>
      Voice
    </ToggleGroupItem>
  </>
)

describe('ToggleGroup', () => {
  it('single: marks the chosen item and reports the value of the one clicked', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <ToggleGroup type="single" defaultValue="guitar" aria-label="Instrument" onValueChange={onValueChange}>
        {items}
      </ToggleGroup>,
    )

    expect(screen.getByRole('radio', { name: 'Guitar' })).toBeChecked()

    await user.click(screen.getByRole('radio', { name: 'Keyboard' }))

    expect(onValueChange).toHaveBeenCalledWith('keyboard')
    expect(screen.getByRole('radio', { name: 'Keyboard' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Guitar' })).not.toBeChecked()
  })

  it('single: clicking the chosen item clears the choice, reported as an empty value', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <ToggleGroup type="single" defaultValue="guitar" onValueChange={onValueChange}>
        {items}
      </ToggleGroup>,
    )

    await user.click(screen.getByRole('radio', { name: 'Guitar' }))

    expect(onValueChange).toHaveBeenCalledWith('')
  })

  it('multiple: keeps every pressed item and reports them all', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <ToggleGroup type="multiple" defaultValue={['guitar']} onValueChange={onValueChange}>
        {items}
      </ToggleGroup>,
    )

    await user.click(screen.getByRole('button', { name: 'Keyboard' }))

    expect(onValueChange).toHaveBeenCalledWith(['guitar', 'keyboard'])
    expect(screen.getByRole('button', { name: 'Guitar' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Keyboard' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('does not choose a disabled item', async () => {
    const onValueChange = vi.fn()
    const { user } = renderWithProviders(
      <ToggleGroup type="single" onValueChange={onValueChange}>
        {items}
      </ToggleGroup>,
    )

    await user.click(screen.getByRole('radio', { name: 'Voice' }))

    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('names the group and gives every item the variant and size of the group', () => {
    renderWithProviders(
      <ToggleGroup type="single" variant="outline" size="sm" aria-label="Instrument">
        {items}
      </ToggleGroup>,
    )

    // A single-choice group is a radio group to assistive tech.
    expect(screen.getByRole('radiogroup', { name: 'Instrument' })).toBeInTheDocument()
    for (const item of screen.getAllByRole('radio')) {
      expect(item).toHaveAttribute('data-variant', 'outline')
      expect(item).toHaveAttribute('data-size', 'sm')
    }
  })
})
