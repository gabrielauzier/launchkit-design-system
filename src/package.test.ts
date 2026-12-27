/**
 * Facts about the package that live in one line of a config file or of the
 * introduction page, and that nothing else would miss if the line changed:
 * its name, the port of its Storybook, and what the introduction page has to
 * tell the reader.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const PACKAGE_ROOT = path.resolve(import.meta.dirname, '..')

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
  sheet: 'Sheet',
  skeleton: 'Skeleton',
  slider: 'Slider',
  sonner: 'Toaster',
  switch: 'Switch',
  table: 'Table',
  tabs: 'Tabs',
  toggle: 'Toggle',
  'toggle-group': 'ToggleGroup',
  tooltip: 'Tooltip',
}

const componentModules = import.meta.glob<Record<string, unknown>>(
  ['./components/ui/*.tsx', '!./components/ui/*.test.tsx'],
  { eager: true },
)

describe('package', () => {
  it('is named @launchkit/design-system', () => {
    expect(manifest.name).toBe('@launchkit/design-system')
  })

  it('serves its Storybook on port 6007', () => {
    expect(manifest.scripts.storybook).toMatch(/^storybook dev (?:.* )?-p 6007(?: |$)/)
  })
})

describe('introduction page', () => {
  // Line breaks of the prose are not part of what the page says.
  const page = readFileSync(path.join(PACKAGE_ROOT, 'src/docs/Introducao.mdx'), 'utf8')
  const prose = page.replace(/\s+/g, ' ')

  it('shows how to import the package, and lists the 30 components', () => {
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
    expect(modules).toHaveLength(30)
    const notExported = modules.filter(({ module, exports }) => !(MAIN_COMPONENT[module] in exports))
    expect(notExported.map(({ module }) => module)).toEqual([])
    const notListed = modules
      .map(({ module }) => MAIN_COMPONENT[module])
      .filter((name) => !new RegExp(`\\b${name}\\b`).test(components))
    expect(notListed).toEqual([])
  })

  // The package left the repository of the app; the page must not still
  // describe an install from a sibling folder of that repository.
  it.each([
    ['the section on the two copies', /Duas cópias/i],
    ['the folder the package had in the repository of the app', /design-system-launchkit/],
    ['the refresh script of the app', /ds:refresh/],
  ])('does not contain %s', (_case, pattern) => {
    expect(prose).not.toMatch(pattern)
  })

  it('states how to install the package: a dependency on a tag of its git repository', () => {
    // The install block is the manifest fragment an app adds to its own
    // `package.json`.
    const fragment = /^```json\n(.*?)\n```$/ms.exec(page)?.[1] ?? '{}'
    const spec = (JSON.parse(fragment) as { dependencies?: Record<string, string> }).dependencies?.[
      '@launchkit/design-system'
    ]

    expect(spec).toMatch(/^github:gabrielauzier\/launchkit-design-system#v\d+\.\d+\.\d+$/)
    expect(prose).toContain('troque a tag no `package.json` do app e rode `npm install`')
  })

  it('tells how to try an untagged change: a local clone installed as a copy, not as a link', () => {
    // A linked folder brings neither the package's dependencies nor a single
    // copy of react.
    expect(prose).toContain('`"file:../launchkit-design-system"`')
    expect(prose).toContain('`install-links=true`')
  })
})
