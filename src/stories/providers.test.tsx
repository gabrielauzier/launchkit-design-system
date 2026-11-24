/**
 * A component that needs a provider gets it from its own stories. For the
 * toast that provider is the theme provider of next-themes, which the
 * `Toaster` reads as it does in the app: the story passes it no `theme`.
 */
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import preview from '../../.storybook/preview'
import * as sonnerStories from './sonner.stories'

setProjectAnnotations([preview])

/** Renders the toast story under a toolbar theme and fires its toast. */
async function renderToastStoryUnder(theme: 'light' | 'dark') {
  const { Default } = composeStories(sonnerStories, { initialGlobals: { theme } })
  await Default.run()
  await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))
  // sonner draws the list of toasts, which carries the theme, with the first
  // toast. Its toasts outlive a story, so a second run finds more than one.
  await screen.findAllByText('Tarefa salva')
  const toasters = document.querySelectorAll('[data-sonner-toaster]')
  expect(toasters).toHaveLength(1)
  return {
    toasterTheme: toasters[0].getAttribute('data-sonner-theme'),
    // What the theme provider of the story writes on the document root.
    providerTheme: document.documentElement.getAttribute('data-toast-theme'),
  }
}

it('sonner: the Toaster of the toast story takes the toolbar theme from the theme provider', async () => {
  expect(await renderToastStoryUnder('dark')).toEqual({ toasterTheme: 'dark', providerTheme: 'dark' })
  expect(await renderToastStoryUnder('light')).toEqual({
    toasterTheme: 'light',
    providerTheme: 'light',
  })
})
