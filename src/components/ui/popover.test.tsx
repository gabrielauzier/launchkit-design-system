import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'

import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { renderWithProviders } from '../../test/utils'

function Example({ contained }: { contained: boolean }) {
  const [region, setRegion] = useState<HTMLElement | null>(null)
  return (
    <div data-testid="region" ref={setRegion}>
      <Popover defaultOpen>
        <PopoverTrigger>Settings</PopoverTrigger>
        <PopoverContent container={contained ? region : undefined}>panel</PopoverContent>
      </Popover>
    </div>
  )
}

describe('PopoverContent container', () => {
  it('renders the layer inside the given element', () => {
    renderWithProviders(<Example contained />)

    expect(screen.getByTestId('region')).toContainElement(screen.getByRole('dialog'))
  })

  it('renders the layer in the document body without one', () => {
    renderWithProviders(<Example contained={false} />)

    expect(screen.getByTestId('region')).not.toContainElement(screen.getByRole('dialog'))
    expect(document.body).toContainElement(screen.getByRole('dialog'))
  })
})
