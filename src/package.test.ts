/**
 * Facts about the package that live in one line of a config file or of the
 * introduction page, and that nothing else would miss if the line changed:
 * its name and folder, the port of its Storybook, and what the introduction
 * page has to tell the reader.
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const PACKAGE_ROOT = path.resolve(import.meta.dirname, '..')
const REPOSITORY_ROOT = path.dirname(PACKAGE_ROOT)

const manifest = JSON.parse(readFileSync(path.join(PACKAGE_ROOT, 'package.json'), 'utf8')) as {
  name: string
  scripts: Record<string, string>
}

// The component each module of components/ui is known by: the name its
// documentation page and the introduction page use for it.
const MAIN_COMPONENT: Record<string, string> = {
  avatar: 'Avatar',
  badge: 'Badge',
  button: 'Button',
  calendar: 'Calendar',
  card: 'Card',
  checkbox: 'Checkbox',
  command: 'Command',
  'date-picker-input': 'DatePickerInput',
  'date-range-picker': 'DateRangePicker',
  dialog: 'Dialog',
  'dropdown-menu': 'DropdownMenu',
  'duration-input': 'DurationInput',
  form: 'Form',
  input: 'Input',
  label: 'Label',
  monthpicker: 'MonthPicker',
  popover: 'Popover',
  progress: 'Progress',
  select: 'Select',
  separator: 'Separator',
  skeleton: 'Skeleton',
  sonner: 'Toaster',
  switch: 'Switch',
  table: 'Table',
  tabs: 'Tabs',
  tooltip: 'Tooltip',
}

const componentModules = import.meta.glob<Record<string, unknown>>(
  ['./components/ui/*.tsx', '!./components/ui/*.test.tsx'],
  { eager: true },
)

describe('package', () => {
  it('is named @launchkit/design-system and lives in design-system-launchkit at the repository root', () => {
    expect(manifest.name).toBe('@launchkit/design-system')
    expect(path.basename(PACKAGE_ROOT)).toBe('design-system-launchkit')
    // The repository root is the folder that holds the app and the workflows.
    expect(existsSync(path.join(REPOSITORY_ROOT, 'frontend'))).toBe(true)
    expect(existsSync(path.join(REPOSITORY_ROOT, '.github'))).toBe(true)
  })

  it('serves its Storybook on port 6007', () => {
    expect(manifest.scripts.storybook).toMatch(/^storybook dev (?:.* )?-p 6007(?: |$)/)
  })
})

describe('introduction page', () => {
  // Line breaks of the prose are not part of what the page says.
  const page = readFileSync(path.join(PACKAGE_ROOT, 'src/docs/Introducao.mdx'), 'utf8')
  const prose = page.replace(/\s+/g, ' ')

  it('shows how to import the package, lists the 26 components and says the frontend consumes it', () => {
    // The usage example: the stylesheet, then a component, both by the
    // package name.
    const usage =
      /^import '@launchkit\/design-system\/styles\.css'\nimport \{ (\w+) \} from '@launchkit\/design-system'$/m.exec(
        page,
      )
    expect(usage?.[1]).toBeDefined()
    expect(Object.values(MAIN_COMPONENT)).toContain(usage?.[1])

    // The list is the section "Componentes"; a name counts as a whole word,
    // so `Input` is not found inside `DurationInput`.
    const components = /\n## Componentes\n(.*?)\n## /s.exec(page)?.[1] ?? ''
    const modules = Object.entries(componentModules).map(([file, exports]) => ({
      module: /\/([^/]+)\.tsx$/.exec(file)?.[1] ?? file,
      exports,
    }))
    expect(modules).toHaveLength(26)
    const notExported = modules.filter(({ module, exports }) => !(MAIN_COMPONENT[module] in exports))
    expect(notExported.map(({ module }) => module)).toEqual([])
    const notListed = modules
      .map(({ module }) => MAIN_COMPONENT[module])
      .filter((name) => !new RegExp(`\\b${name}\\b`).test(components))
    expect(notListed).toEqual([])

    expect(prose).toContain('O `frontend/` usa este pacote.')
  })

  // The app swapped its own copy for the package (AD-017); the page must not
  // still describe two copies or an app that does not use it.
  it.each([
    ['the section on the two copies', /Duas cópias/i],
    ['a sentence that the frontend does not use the package', /não usa(?:m)? (?:este|o) pacote/i],
    ['a sentence that no app uses the package yet', /nenhum app deste repositório o usa/i],
  ])('does not contain %s', (_case, pattern) => {
    expect(prose).not.toMatch(pattern)
  })

  it('tells how to refresh the copy in the frontend and in its development container', () => {
    const frontendManifest = JSON.parse(readFileSync(path.join(REPOSITORY_ROOT, 'frontend/package.json'), 'utf8')) as {
      scripts: Record<string, string>
    }

    // The script the page names is the one the app defines.
    expect(frontendManifest.scripts['ds:refresh']).toBe('rm -rf node_modules/@launchkit/design-system && npm install')
    expect(prose).toContain('`npm run ds:refresh`')
    // The container installs node_modules at image build, in an anonymous
    // volume that a plain restart keeps.
    expect(prose).toContain('`docker compose up --build --renew-anon-volumes frontend`')
  })

  it('states how to install the package: a dependency on its folder, by the package name', () => {
    // The install block is the manifest fragment an app adds to its own
    // `package.json`.
    const fragment = /^```json\n(.*?)\n```$/ms.exec(page)?.[1] ?? '{}'

    expect(JSON.parse(fragment)).toEqual({
      dependencies: { '@launchkit/design-system': 'file:../design-system-launchkit' },
    })
  })

  it('tells the app to install the folder as a copy, not as a link', () => {
    // A linked folder brings neither the package's dependencies nor a single
    // copy of react; the app needs `install-links=true` in its own `.npmrc`.
    const npmrc = /^```ini\n(.*?)\n```$/ms.exec(page)?.[1] ?? ''

    expect(npmrc.trim()).toBe('install-links=true')
  })
})
