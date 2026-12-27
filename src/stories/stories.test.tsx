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

// The component files, never loaded here: only their paths are read. A
// component is a module of components/ui that is not a test.
const componentFiles = import.meta.glob(['../components/ui/*.tsx', '!../components/ui/*.test.tsx'])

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

describe('completeness', () => {
  const components = Object.keys(componentFiles)
    .map((path) => /\/([^/]+)\.tsx$/.exec(path)?.[1] ?? path)
    .sort()

  it('has a stories file with a documentation page for each of the 30 components', () => {
    // A component's stories file sits at the top of this folder, is named
    // after the component file, and asks for a docs page with `autodocs`.
    const documented = Object.entries(storyModules).flatMap(([path, storyModule]) => {
      const name = /^\.\/([^/]+)\.stories\.tsx$/.exec(path)?.[1]
      const tags: unknown = (storyModule as { default?: { tags?: unknown } }).default?.tags
      return name && Array.isArray(tags) && tags.includes('autodocs') ? [name] : []
    })

    expect(components).toHaveLength(30)
    expect(components.filter((component) => !documented.includes(component))).toEqual([])
    expect(documented.filter((name) => components.includes(name))).toHaveLength(30)
  })

  it('documents at least one prop on the page of each of the 30 components', () => {
    type DocumentedStory = { argTypes?: Record<string, { description?: string; type?: unknown }> }

    // The props table of a documentation page is the one of its first story.
    // A row counts when it says what the prop is or what type it takes.
    const undocumented = components.filter((component) => {
      const storyModule = storyModules[`./${component}.stories.tsx`]
      if (!storyModule) return true
      const [primary] = Object.values(composeStories(storyModule)) as DocumentedStory[]
      const rows = Object.values(primary?.argTypes ?? {})
      return !rows.some((row) => Boolean(row.description) || Boolean(row.type))
    })

    expect(components).toHaveLength(30)
    expect(undocumented).toEqual([])
  })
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
