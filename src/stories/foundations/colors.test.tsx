import { readFileSync } from 'node:fs'
import path from 'node:path'
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'

import preview from '../../../.storybook/preview'
import * as colorStories from './colors.stories'

setProjectAnnotations([preview])
const { Palette } = composeStories(colorStories)

// A colour token is a custom property of `:root` whose value is a colour.
// `--radius` is the one token of the stylesheet that is not.
const tokensCss = readFileSync(
  path.resolve(import.meta.dirname, '../../styles/tokens.css'),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//g, '')
const rootBlock = /:root\s*\{([^}]*)\}/.exec(tokensCss)?.[1] ?? ''
const colorTokens = [...rootBlock.matchAll(/(--[\w-]+)\s*:\s*#[0-9a-fA-F]+\s*;/g)].map(
  ([, name]) => name,
)

// jsdom loads no stylesheet, so each token gets a value of its own on the
// document root; the page must show that value, read from the computed style.
const valueOf = (index: number) => `#${String(index).padStart(6, '0')}`

afterEach(() => {
  document.documentElement.removeAttribute('style')
})

it('lists every colour token of tokens.css with its computed value', async () => {
  expect(colorTokens).toHaveLength(40)
  colorTokens.forEach((token, index) => {
    document.documentElement.style.setProperty(token, valueOf(index))
  })

  await Palette.run()

  const shown = colorTokens.map((token) => {
    const name = screen.getByText(token, { selector: 'code' })
    const value = name.parentElement?.querySelector('[data-token-value]')
    return [token, value?.textContent]
  })
  expect(shown).toEqual(colorTokens.map((token, index) => [token, valueOf(index)]))
})
