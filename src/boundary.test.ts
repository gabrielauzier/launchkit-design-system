/**
 * The package is compiled by whoever consumes it, so two kinds of import
 * would break it: the `@/` alias, which the consumer's own alias captures,
 * and a relative path that walks out of the package into the app or the
 * other Design System.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const PACKAGE_ROOT = path.resolve(import.meta.dirname, '..')
const SCANNED_EXTENSIONS = new Set(['.ts', '.tsx', '.mts', '.mdx', '.css'])
const SKIPPED_FOLDERS = new Set(['node_modules', 'storybook-static'])

// Static and side-effect imports, re-exports, dynamic imports, `require`,
// vitest module mocks, and the CSS at-rules that load another file.
const SPECIFIER_PATTERNS = [
  /\b(?:from|import)\s*['"]([^'"]+)['"]/g,
  /\b(?:import|require|mock|doMock|unmock|importActual|importMock)\s*\(\s*['"]([^'"]+)['"]/g,
  /@(?:import|source|reference|plugin|config)\s+(?:url\(\s*)?['"]([^'"]+)['"]/g,
]

function findBoundaryViolations(filePath: string, source: string): string[] {
  const violations: string[] = []
  for (const pattern of SPECIFIER_PATTERNS) {
    for (const [, specifier] of source.matchAll(pattern)) {
      if (specifier.startsWith('@/')) {
        violations.push(`${filePath}: '${specifier}' uses the @/ alias`)
      } else if (specifier.startsWith('.')) {
        const target = path.resolve(path.dirname(filePath), specifier)
        const fromRoot = path.relative(PACKAGE_ROOT, target)
        if (fromRoot.startsWith('..')) {
          violations.push(`${filePath}: '${specifier}' leaves the package`)
        }
      }
    }
  }
  return violations
}

function listSourceFiles(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(folder, entry.name)
    if (entry.isDirectory()) {
      return SKIPPED_FOLDERS.has(entry.name) ? [] : listSourceFiles(entryPath)
    }
    return SCANNED_EXTENSIONS.has(path.extname(entry.name)) ? [entryPath] : []
  })
}

// The specifier is passed in, so no line of this file is itself an import of
// a forbidden path.
const importing = (specifier: string) => `import { thing } from '${specifier}'\n`
const componentFile = path.join(PACKAGE_ROOT, 'src/components/ui/button.tsx')

describe('package boundary', () => {
  it('rejects an import through the @/ alias', () => {
    expect(findBoundaryViolations(componentFile, importing('@/lib/utils'))).toEqual([
      `${componentFile}: '@/lib/utils' uses the @/ alias`,
    ])
  })

  it('rejects an import that reaches into frontend/', () => {
    const specifier = '../../../../frontend/src/lib/utils'
    expect(findBoundaryViolations(componentFile, importing(specifier))).toEqual([
      `${componentFile}: '${specifier}' leaves the package`,
    ])
  })

  it('rejects an import that reaches into design-system/', () => {
    const specifier = '../../../../design-system/src/index'
    expect(findBoundaryViolations(componentFile, importing(specifier))).toEqual([
      `${componentFile}: '${specifier}' leaves the package`,
    ])
  })

  it('rejects a mocked module path through the @/ alias', () => {
    const source = `vi.mock('${'@/hooks/use-display-locale'}', () => ({}))\n`
    expect(findBoundaryViolations(componentFile, source)).toHaveLength(1)
  })

  it('accepts relative imports that stay inside the package and bare packages', () => {
    const source =
      importing('../../lib/utils') + importing('./button') + importing('radix-ui') +
      importing('@testing-library/react')
    expect(findBoundaryViolations(componentFile, source)).toEqual([])
  })

  it('finds no violation in the source files of the package', () => {
    const files = listSourceFiles(PACKAGE_ROOT)
    expect(files.length).toBeGreaterThan(0)
    const violations = files.flatMap((file) =>
      findBoundaryViolations(file, readFileSync(file, 'utf8')),
    )
    expect(violations).toEqual([])
  })
})
