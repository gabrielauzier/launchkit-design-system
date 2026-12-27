import { describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './sheet'
import { renderWithProviders } from '../../test/utils'

function Example({
  side,
  showCloseButton,
  onOpenChange,
  defaultOpen = false,
}: {
  side?: 'top' | 'right' | 'bottom' | 'left'
  showCloseButton?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
}) {
  return (
    <Sheet defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <SheetTrigger>Help</SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>About this screen</SheetTitle>
          <SheetDescription>How to read the notes.</SheetDescription>
        </SheetHeader>
        <SheetClose>Done</SheetClose>
      </SheetContent>
    </Sheet>
  )
}

describe('Sheet', () => {
  it('stays closed until the trigger is clicked, then shows a dialog named by its title', async () => {
    const onOpenChange = vi.fn()
    const { user } = renderWithProviders(<Example onOpenChange={onOpenChange} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Help' }))

    expect(onOpenChange).toHaveBeenCalledWith(true)
    const dialog = screen.getByRole('dialog', { name: 'About this screen' })
    expect(dialog).toHaveAccessibleDescription('How to read the notes.')
  })

  it('closes with Escape', async () => {
    const onOpenChange = vi.fn()
    const { user } = renderWithProviders(<Example defaultOpen onOpenChange={onOpenChange} />)

    await user.keyboard('{Escape}')

    expect(onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('closes with the corner button and with a SheetClose inside the panel', async () => {
    const onOpenChange = vi.fn()
    const { user, unmount } = renderWithProviders(<Example defaultOpen onOpenChange={onOpenChange} />)
    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    unmount()

    onOpenChange.mockClear()
    const again = renderWithProviders(<Example defaultOpen onOpenChange={onOpenChange} />)
    await again.user.click(screen.getByRole('button', { name: 'Done' }))
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
  })

  it('leaves out the corner button when asked', () => {
    renderWithProviders(<Example defaultOpen showCloseButton={false} />)

    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument()
  })

  it.each([
    [undefined, 'right'],
    ['left', 'left'],
    ['top', 'top'],
    ['bottom', 'bottom'],
  ] as const)('side %s docks the panel to the %s edge', (side, edge) => {
    renderWithProviders(<Example defaultOpen side={side} />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('data-side', edge)
    expect(dialog).toHaveClass(`${edge}-0`)
  })
})
