/**
 * The open story of each overlay component must show its layer as soon as it
 * renders: the documentation page cannot ask the reader to click first. Every
 * query below runs right after the render, with no user event. The layers are
 * portalled into `document.body`, which is where `screen` looks.
 */
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import preview from '../../.storybook/preview'
import * as commandStories from './command.stories'
import * as dialogStories from './dialog.stories'
import * as dropdownMenuStories from './dropdown-menu.stories'
import * as popoverStories from './popover.stories'
import * as selectStories from './select.stories'
import * as sheetStories from './sheet.stories'
import * as tooltipStories from './tooltip.stories'

setProjectAnnotations([preview])

describe('open stories of the overlay components', () => {
  it('dialog: shows the dialog with its title', async () => {
    await composeStories(dialogStories).Open.run()

    expect(screen.getByRole('dialog', { name: 'Excluir tarefa' })).toBeInTheDocument()
  })

  it('sheet: shows the panel with its title', async () => {
    await composeStories(sheetStories).Open.run()

    expect(screen.getByRole('dialog', { name: 'Sobre esta tela' })).toBeInTheDocument()
  })

  it('popover: shows the content of the popover', async () => {
    await composeStories(popoverStories).Open.run()

    const popover = screen.getByRole('dialog')
    expect(within(popover).getByLabelText('Estimativa')).toBeInTheDocument()
  })

  it('tooltip: shows the text of the tooltip', async () => {
    await composeStories(tooltipStories).Open.run()

    expect(screen.getByRole('tooltip')).toHaveTextContent('Iniciar cronômetro')
  })

  it('dropdown-menu: shows the items of the menu', async () => {
    await composeStories(dropdownMenuStories).Open.run()

    const menu = screen.getByRole('menu')
    expect(within(menu).getByRole('menuitem', { name: 'Excluir tarefa' })).toBeInTheDocument()
  })

  it('select: shows the options of the list', async () => {
    await composeStories(selectStories).Open.run()

    const list = screen.getByRole('listbox')
    expect(within(list).getByRole('option', { name: 'Em andamento' })).toBeInTheDocument()
  })

  it('command: shows the list inside the open popover', async () => {
    await composeStories(commandStories).Open.run()

    const popover = screen.getByRole('dialog')
    expect(within(popover).getByRole('option', { name: 'Site novo' })).toBeInTheDocument()
  })

  // The four layers an app can place inside a region of its own.
  it.each([
    ['popover', popoverStories],
    ['select', selectStories],
    ['sheet', sheetStories],
    ['tooltip', tooltipStories],
  ])('%s: documents the container of its layer in the props table', (_name, stories) => {
    const [primary] = Object.values(composeStories(stories)) as {
      argTypes?: Record<string, { description?: string }>
    }[]

    expect(primary.argTypes?.container?.description).toMatch(/elemento em que a camada é desenhada/)
  })
})
