/**
 * Loads the preview configuration the way Storybook does: the module runs
 * once per preview window, against that window and the preview's channel.
 * Each test prepares the window, loads the module afresh and reads what it
 * did to the document, to the channel and to its own exported globals.
 */
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { addons, mockChannel } from 'storybook/preview-api'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import config from './main'

// The event the themes addon listens to in the manager to draw the toolbar
// control with the list of themes.
const REGISTER_THEMES = 'storybook/themes/REGISTER_THEMES'

type RegisteredThemes = { themes: string[]; defaultTheme: string }

const newDocument = () => document.implementation.createHTMLDocument('')
// A MutationObserver reports in a microtask.
const nextMutation = () => new Promise((resolve) => setTimeout(resolve, 0))

/** A preview page that holds this window as one of its story frames. */
function nestInPreview(parentDocument: Document) {
  vi.stubGlobal('parent', { __STORYBOOK_PREVIEW__: {}, document: parentDocument })
}

/** Runs the preview module as a new preview window would, on a channel of its own. */
async function loadPreview() {
  const channel = mockChannel()
  const registered: RegisteredThemes[] = []
  channel.on(REGISTER_THEMES, (payload: RegisteredThemes) => registered.push(payload))
  addons.setChannel(channel)

  vi.resetModules()
  const { default: preview } = await import('./preview')
  return { preview, channel, registered }
}

beforeEach(() => {
  document.documentElement.classList.remove('dark')
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.classList.remove('dark')
})

describe('preview loaded as a top-level window', () => {
  it('follows the theme global of its own channel', async () => {
    const { channel } = await loadPreview()

    channel.emit(GLOBALS_UPDATED, { globals: { theme: 'dark' } })
    expect(document.documentElement).toHaveClass('dark')

    channel.emit(GLOBALS_UPDATED, { globals: { theme: 'light' } })
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('starts with the light theme as its theme global', async () => {
    const { preview } = await loadPreview()

    expect(preview.initialGlobals?.theme).toBe('light')
  })

  it('registers the toolbar theme control with the light and dark themes', async () => {
    const { registered } = await loadPreview()

    expect(registered).toEqual([{ themes: ['light', 'dark'], defaultTheme: 'light' }])
  })
})

describe('preview loaded as a frame nested in a preview', () => {
  it('takes the dark theme of its parent, as class and as initial theme global, and follows the parent', async () => {
    const parentDocument = newDocument()
    parentDocument.documentElement.classList.add('dark')
    nestInPreview(parentDocument)

    const { preview } = await loadPreview()

    expect(document.documentElement).toHaveClass('dark')
    expect(preview.initialGlobals?.theme).toBe('dark')

    parentDocument.documentElement.classList.remove('dark')
    await nextMutation()
    expect(document.documentElement).not.toHaveClass('dark')

    parentDocument.documentElement.classList.add('dark')
    await nextMutation()
    expect(document.documentElement).toHaveClass('dark')
  })

  it('takes the light theme of a light parent', async () => {
    const parentDocument = newDocument()
    document.documentElement.classList.add('dark')
    nestInPreview(parentDocument)

    const { preview } = await loadPreview()

    expect(document.documentElement).not.toHaveClass('dark')
    expect(preview.initialGlobals?.theme).toBe('light')
  })
})

describe('Storybook config', () => {
  it('lists the themes addon, which draws the toolbar control', () => {
    expect(config.addons).toContain('@storybook/addon-themes')
  })
})
