/**
 * The tokens must keep the values the app has today. The expected values are
 * written here, not read from the app's stylesheet: the package must not
 * depend on a file of `frontend/`, which the migration will change.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const STYLES_FOLDER = import.meta.dirname

const LIGHT_TOKENS: Record<string, string> = {
  '--background': '#F8F9FB',
  '--foreground': '#0F172A',
  '--card': '#FFFFFF',
  '--card-foreground': '#0F172A',
  '--popover': '#FFFFFF',
  '--popover-foreground': '#0F172A',
  '--primary': '#8545ED',
  '--primary-foreground': '#FFFFFF',
  '--secondary': '#F1F5F9',
  '--secondary-foreground': '#0F172A',
  '--muted': '#F1F5F9',
  '--muted-foreground': '#64748B',
  '--accent': '#F3EEFE',
  '--accent-foreground': '#6D28D9',
  '--destructive': '#F43F5E',
  '--destructive-foreground': '#FFFFFF',
  '--border': '#E8ECF1',
  '--input': '#E8ECF1',
  '--ring': '#8545ED',
  '--radius': '0.625rem',
  '--chart-1': '#2a78d6',
  '--chart-2': '#eb6834',
  '--chart-3': '#1baf7a',
  '--chart-4': '#eda100',
  '--chart-5': '#e87ba4',
  '--chart-6': '#008300',
  '--chart-7': '#4a3aa7',
  '--chart-8': '#e34948',
  '--status-good': '#0ca30c',
  '--status-warning': '#fab219',
  '--status-serious': '#ec835a',
  '--status-critical': '#d03b3b',
  '--sidebar': '#FFFFFF',
  '--sidebar-foreground': '#0F172A',
  '--sidebar-primary': '#8545ED',
  '--sidebar-primary-foreground': '#FFFFFF',
  '--sidebar-accent': '#F1F5F9',
  '--sidebar-accent-foreground': '#6D28D9',
  '--sidebar-border': '#E8ECF1',
  '--sidebar-ring': '#8545ED',
  '--sidebar-muted': '#64748B',
}

const DARK_TOKENS: Record<string, string> = {
  '--background': '#0C0D12',
  '--foreground': '#F0F0F5',
  '--card': '#16171F',
  '--card-foreground': '#F0F0F5',
  '--popover': '#16171F',
  '--popover-foreground': '#F0F0F5',
  '--primary': '#AE83F3',
  '--primary-foreground': '#FFFFFF',
  '--secondary': '#252836',
  '--secondary-foreground': '#F0F0F5',
  '--muted': '#252836',
  '--muted-foreground': '#8A8F9E',
  '--accent': '#2A1B4B',
  '--accent-foreground': '#C9A8FF',
  '--destructive': '#FB7185',
  '--destructive-foreground': '#0C0D12',
  '--border': '#2A2D3A',
  '--input': '#2A2D3A',
  '--ring': '#AE83F3',
  '--sidebar': '#16171F',
  '--sidebar-foreground': '#F0F0F5',
  '--sidebar-primary': '#AE83F3',
  '--sidebar-primary-foreground': '#FFFFFF',
  '--sidebar-accent': '#252836',
  '--sidebar-accent-foreground': '#C9A8FF',
  '--sidebar-border': '#2A2D3A',
  '--sidebar-ring': '#AE83F3',
  '--sidebar-muted': '#8A8F9E',
  '--chart-1': '#3987e5',
  '--chart-2': '#d95926',
  '--chart-3': '#199e70',
  '--chart-4': '#c98500',
  '--chart-5': '#d55181',
  '--chart-6': '#008300',
  '--chart-7': '#9085e9',
  '--chart-8': '#e66767',
}

// Tokens of the agenda feature of trackzyn. They are not part of the base
// system and must never reach the package.
const AGENDA_TOKENS = [
  '--session-tint',
  '--session-tint-hover',
  '--session-edge',
  '--scheduled-tint',
  '--scheduled-edge',
]

const readStylesheet = (name: string) =>
  readFileSync(path.join(STYLES_FOLDER, name), 'utf8')

const stylesheetNames = readdirSync(STYLES_FOLDER)
  .filter((name) => name.endsWith('.css'))
  .sort()

/** The custom properties declared in the block of `selector`, by name. */
function readTokenBlock(css: string, selector: string): Record<string, string> {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const escaped = selector.replace(/[.:]/g, '\\$&')
  const block = new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`).exec(withoutComments)
  if (!block) throw new Error(`tokens.css has no ${selector} block`)
  return Object.fromEntries(
    [...block[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.trim(),
    ]),
  )
}

describe('stylesheet tokens', () => {
  it('defines every light token with the value the app has', () => {
    expect(readTokenBlock(readStylesheet('tokens.css'), ':root')).toEqual(LIGHT_TOKENS)
  })

  it('defines every dark token with the value the app has', () => {
    expect(readTokenBlock(readStylesheet('tokens.css'), '.dark')).toEqual(DARK_TOKENS)
  })

  it('leaves the five agenda tokens out of every stylesheet', () => {
    const found = stylesheetNames.flatMap((name) => {
      const css = readStylesheet(name)
      return AGENDA_TOKENS.filter((token) => css.includes(token)).map(
        (token) => `${name}: ${token}`,
      )
    })
    expect(found).toEqual([])
  })

  it('loads no remote resource from any stylesheet', () => {
    expect(stylesheetNames).toEqual(['index.css', 'theme.css', 'tokens.css'])
    const remote = /url\(\s*['"]?(?:https?:)?\/\/|@import\s+url\(|@import\s+['"](?:https?:)?\/\//i
    const offenders = stylesheetNames.filter((name) => remote.test(readStylesheet(name)))
    expect(offenders).toEqual([])
  })
})
