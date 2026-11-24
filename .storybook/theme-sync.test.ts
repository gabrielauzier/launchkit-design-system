import { describe, expect, it } from 'vitest'

import {
  applyTheme,
  findParentPreviewDocument,
  followThemeGlobal,
  mirrorParentTheme,
  themeOf,
} from './theme-sync'

type GlobalsPayload = { globals?: Record<string, unknown> }
type Listener = (this: { source?: string }, payload: GlobalsPayload) => void

// Like Storybook's channel, it calls a listener with the event as `this`, and
// an event that came from another frame carries the origin it came from.
function createFakeChannel() {
  const listeners = new Map<string, Listener[]>()
  const deliver = (event: string, payload: GlobalsPayload, source?: string) => {
    for (const listener of listeners.get(event) ?? []) listener.call({ source }, payload)
  }
  return {
    on(event: string, listener: Listener) {
      listeners.set(event, [...(listeners.get(event) ?? []), listener])
    },
    /** An event of this preview. */
    emit: (event: string, payload: GlobalsPayload) => deliver(event, payload),
    /** An event posted by another frame. */
    receive: (event: string, payload: GlobalsPayload) => deliver(event, payload, 'http://localhost:6007'),
  }
}

// Documents with no window of their own, which stand for the preview page and
// the frame. jest-dom's matchers refuse their elements, so the class is read.
const newDocument = () => document.implementation.createHTMLDocument('')
const isDark = (target: Document) => target.documentElement.classList.contains('dark')
// A MutationObserver reports in a microtask.
const nextMutation = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('applyTheme', () => {
  it('sets the dark class only for the dark theme', () => {
    const target = newDocument()

    applyTheme(target, 'dark')
    expect(isDark(target)).toBe(true)

    applyTheme(target, 'light')
    expect(isDark(target)).toBe(false)

    applyTheme(target, 'dark')
    applyTheme(target, undefined)
    expect(isDark(target)).toBe(false)
  })
})

describe('themeOf', () => {
  it('reads dark from a document with the dark class and light from any other', () => {
    const source = newDocument()
    expect(themeOf(source)).toBe('light')

    source.documentElement.className = 'sb-show-main dark'
    expect(themeOf(source)).toBe('dark')
  })
})

describe('followThemeGlobal', () => {
  // The two events a preview frame gets with the whole set of globals: one
  // when it starts, one each time a page is selected or the toolbar changes.
  it.each(['setGlobals', 'globalsUpdated'])(
    'adds the class on a %s to dark and removes it on one to light',
    (event) => {
      const channel = createFakeChannel()
      const target = newDocument()
      followThemeGlobal(channel, target)

      channel.emit(event, { globals: { theme: 'dark' } })
      expect(isDark(target)).toBe(true)

      channel.emit(event, { globals: { theme: 'light' } })
      expect(isDark(target)).toBe(false)
    },
  )

  // The story frames of a documentation page post their own events to the
  // page, with their own globals, which know nothing of the toolbar.
  it.each(['setGlobals', 'globalsUpdated'])('ignores a %s posted by another frame', (event) => {
    const channel = createFakeChannel()
    const target = newDocument()
    followThemeGlobal(channel, target)
    channel.emit('globalsUpdated', { globals: { theme: 'dark' } })

    channel.receive(event, { globals: { theme: '' } })

    expect(isDark(target)).toBe(true)
  })

  it('keeps the other classes of the document element', () => {
    const channel = createFakeChannel()
    const target = newDocument()
    target.documentElement.className = 'sb-show-main'
    followThemeGlobal(channel, target)

    channel.emit('globalsUpdated', { globals: { theme: 'dark' } })
    expect(target.documentElement.className).toBe('sb-show-main dark')

    channel.emit('globalsUpdated', { globals: { theme: 'light' } })
    expect(target.documentElement.className).toBe('sb-show-main')
  })
})

describe('mirrorParentTheme', () => {
  it('copies the dark class of the parent document at once', () => {
    const parent = newDocument()
    const frame = newDocument()
    parent.documentElement.classList.add('dark')

    mirrorParentTheme(parent, frame)

    expect(isDark(frame)).toBe(true)
  })

  it('leaves the frame light when the parent is light', () => {
    const parent = newDocument()
    const frame = newDocument()
    frame.documentElement.classList.add('dark')

    mirrorParentTheme(parent, frame)

    expect(isDark(frame)).toBe(false)
  })

  it('follows the parent when its class changes', async () => {
    const parent = newDocument()
    const frame = newDocument()
    mirrorParentTheme(parent, frame)

    parent.documentElement.classList.add('dark')
    await nextMutation()
    expect(isDark(frame)).toBe(true)

    parent.documentElement.classList.remove('dark')
    await nextMutation()
    expect(isDark(frame)).toBe(false)
  })
})

describe('findParentPreviewDocument', () => {
  const asWindow = (value: object) => value as unknown as Window

  it('returns the document of a parent that is a Storybook preview', () => {
    const parentDocument = newDocument()
    const parent = { __STORYBOOK_PREVIEW__: {}, document: parentDocument }

    expect(findParentPreviewDocument(asWindow({ parent }))).toBe(parentDocument)
  })

  it('returns nothing for a top-level window', () => {
    const top: { parent?: object } = {}
    top.parent = top

    expect(findParentPreviewDocument(asWindow(top))).toBeUndefined()
  })

  it('returns nothing when the parent is the Storybook manager', () => {
    const parent = { document: newDocument() }

    expect(findParentPreviewDocument(asWindow({ parent }))).toBeUndefined()
  })

  it('returns nothing when the parent is of another origin', () => {
    const parent = new Proxy(
      {},
      {
        has() {
          throw new DOMException('Blocked a frame from accessing a cross-origin frame.', 'SecurityError')
        },
      },
    )

    expect(findParentPreviewDocument(asWindow({ parent }))).toBeUndefined()
  })
})
