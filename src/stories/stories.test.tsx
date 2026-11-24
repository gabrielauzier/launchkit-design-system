/**
 * Renders every story of the package, one test per story, with the same
 * decorators and globals the Storybook uses. A story that throws fails the
 * run under its own name.
 */
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { beforeAll, describe, expect, it } from 'vitest'

import preview from '../../.storybook/preview'
import * as buttonStories from './button.stories'

type StoriesModule = Parameters<typeof composeStories>[0]
// All the test needs from a composed story: mount it and run its play function.
type RunnableStory = { run: () => Promise<void> }

const storyModules = import.meta.glob<StoriesModule>('./**/*.stories.tsx', { eager: true })

const annotations = setProjectAnnotations([preview])
beforeAll(annotations.beforeAll)

describe('stories', () => {
  for (const [path, storyModule] of Object.entries(storyModules)) {
    const file = path.replace(/^\.\//, '')
    const stories = composeStories(storyModule) as Record<string, RunnableStory>
    for (const [name, Story] of Object.entries(stories)) {
      it(`${file} > ${name}`, async () => {
        await Story.run()
      })
    }
  }
})

describe('theme control', () => {
  it('puts the dark class on the document root only while the theme global is dark', async () => {
    const dark = composeStories(buttonStories, { initialGlobals: { theme: 'dark' } })
    await dark.Default.run()
    expect(document.documentElement).toHaveClass('dark')

    const light = composeStories(buttonStories, { initialGlobals: { theme: 'light' } })
    await light.Default.run()
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
