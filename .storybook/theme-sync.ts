/**
 * Puts the theme of the toolbar on the document of every preview page.
 *
 * A story decorator is not enough: it does not run on an MDX page, nor on a
 * documentation page whose stories all render in frames of their own
 * (`docs.story.inline: false`), and the address of such a frame carries no
 * globals. So the class follows the `theme` global through the preview
 * channel, and a nested frame copies the class of the page that holds it.
 */
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'

const DARK_CLASS = 'dark'

type GlobalsPayload = { globals?: Record<string, unknown> }
type ChannelEvent = { source?: string }
type ThemeChannel = {
  on: (event: string, listener: (this: ChannelEvent, payload: GlobalsPayload) => void) => void
}

export function applyTheme(target: Document, theme: unknown): void {
  target.documentElement.classList.toggle(DARK_CLASS, theme === 'dark')
}

/**
 * The preview emits `SET_GLOBALS` when it starts and `GLOBALS_UPDATED` each
 * time a page is selected or the toolbar changes, both with every global.
 *
 * The story frames inside a documentation page post the same two events to
 * the page, with globals of their own. The channel calls a listener with the
 * event as `this`, and an event that was posted by a frame has a `source`;
 * only the events this preview emitted itself count.
 */
export function followThemeGlobal(channel: ThemeChannel, target: Document): void {
  for (const event of [SET_GLOBALS, GLOBALS_UPDATED]) {
    channel.on(event, function (this: ChannelEvent, { globals }) {
      if (this.source === undefined) applyTheme(target, globals?.theme)
    })
  }
}

/** The theme a document shows, read from its class. */
export function themeOf(source: Document): 'light' | 'dark' {
  return source.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light'
}

/** Copies the theme of the parent document now and whenever it changes. */
export function mirrorParentTheme(parent: Document, target: Document): void {
  const sync = () => applyTheme(target, themeOf(parent))
  sync()
  new MutationObserver(sync).observe(parent.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
}

/**
 * The document of the page that holds this frame, when that page is itself a
 * Storybook preview: the case of a story frame inside a documentation page.
 * The manager, a top-level window and a parent of another origin give nothing.
 */
export function findParentPreviewDocument(frame: Window): Document | undefined {
  try {
    const { parent } = frame
    return parent !== frame && '__STORYBOOK_PREVIEW__' in parent ? parent.document : undefined
  } catch {
    return undefined
  }
}
