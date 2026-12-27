/**
 * The radius and typography pages show what the components use: every radius
 * class and every text size class found in the sources of `components/ui`
 * has to be on its page, by name.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import preview from '../../../.storybook/preview'
import * as radiusStories from './radius.stories'
import * as typographyStories from './typography.stories'

setProjectAnnotations([preview])
const { Steps } = composeStories(radiusStories)
const { Scale } = composeStories(typographyStories)

const COMPONENTS_FOLDER = path.resolve(import.meta.dirname, '../../components/ui')
const componentSources = readdirSync(COMPONENTS_FOLDER)
  .filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'))
  .map((file) => readFileSync(path.join(COMPONENTS_FOLDER, file), 'utf8'))

/** The distinct classes the components use that match the pattern, sorted. */
function classesInUse(pattern: RegExp): string[] {
  const found = componentSources.flatMap((source) => [...source.matchAll(pattern)].map(([match]) => match))
  return [...new Set(found)].sort()
}

// A class starts after a space, a quote or a variant prefix (`md:`), never in
// the middle of another name.
// `rounded`, `rounded-md`, `rounded-full`, `rounded-[4px]`.
const RADIUS_CLASS = /(?<![\w-])rounded(?:-(?:\[[^\]\s]+\]|[a-z0-9]+))*(?![\w-])/g
// `text-sm`, `text-2xl`, `text-[11px]`: sizes only, not colours (`text-foreground`).
const TEXT_SIZE_CLASS = /(?<![\w-])text-(?:xs|sm|base|lg|\d?xl|\[[\d.]+(?:px|rem|em)\])(?![\w-])/g

const namedOnThePage = (className: string) =>
  screen.queryAllByText(className, { selector: 'code' }).length > 0

it('shows on the radius page every radius class the components use', async () => {
  const inUse = classesInUse(RADIUS_CLASS)
  expect(componentSources).toHaveLength(30)
  // The scan sees the theme steps and the classes outside the theme alike.
  expect(inUse).toEqual(
    expect.arrayContaining(['rounded-md', 'rounded-xs', 'rounded-full', 'rounded-none', 'rounded-[4px]']),
  )

  await Steps.run()

  expect(inUse.filter((className) => !namedOnThePage(className))).toEqual([])
})

it('shows on the typography page every text size class the components use', async () => {
  const inUse = classesInUse(TEXT_SIZE_CLASS)
  expect(inUse).toEqual(expect.arrayContaining(['text-xs', 'text-sm', 'text-[11px]']))

  await Scale.run()

  expect(inUse.filter((className) => !namedOnThePage(className))).toEqual([])
})
