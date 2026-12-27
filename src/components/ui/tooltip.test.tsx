import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'
import { renderWithProviders } from '../../test/utils'

function Example({ contained }: { contained: boolean }) {
  const [region, setRegion] = useState<HTMLElement | null>(null)
  return (
    <div data-testid="region" ref={setRegion}>
      <TooltipProvider>
        <Tooltip defaultOpen>
          <TooltipTrigger>Play</TooltipTrigger>
          <TooltipContent container={contained ? region : undefined}>Start the song</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}

// The tooltip role is on a hidden copy of the text; the layer is the element
// that carries the slot.
const layer = () => document.querySelector('[data-slot="tooltip-content"]') as HTMLElement

describe('TooltipContent container', () => {
  it('renders the layer inside the given element', () => {
    renderWithProviders(<Example contained />)

    expect(screen.getByRole('tooltip')).toHaveTextContent('Start the song')
    expect(screen.getByTestId('region')).toContainElement(layer())
  })

  it('renders the layer in the document body without one', () => {
    renderWithProviders(<Example contained={false} />)

    expect(layer()).toBeInTheDocument()
    expect(screen.getByTestId('region')).not.toContainElement(layer())
  })
})
