/**
 * Builds `.design-sync/dist/`, the package that `/design-sync` reads.
 *
 * `@launchkit/design-system` ships its TypeScript source and has no build, but
 * the sync needs type declarations and a compiled stylesheet. This writes both
 * beside an entry that re-exports `src/index.ts`, so the package itself stays
 * as it is. Run it from the root of the repository.
 */
import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { compile, optimize } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'

const here = dirname(fileURLToPath(import.meta.url))
const root = dirname(here)
const dist = join(here, 'dist')

rmSync(dist, { recursive: true, force: true })
mkdirSync(dist, { recursive: true })

const { name, version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
writeFileSync(
  join(dist, 'package.json'),
  `${JSON.stringify({ name, version, private: true, type: 'module', module: 'index.ts', types: 'types/index.d.ts' }, null, 2)}\n`,
)
writeFileSync(join(dist, 'index.ts'), "export * from '../../src/index'\n")

const tsc = spawnSync(
  process.execPath,
  [join(root, 'node_modules/@typescript/native/bin/tsc'), '-p', join(here, 'tsconfig.types.json')],
  { cwd: root, stdio: 'inherit' },
)
if (tsc.status !== 0) process.exit(tsc.status ?? 1)

const input = join(here, 'styles.css')
const compiler = await compile(readFileSync(input, 'utf8'), { base: here, onDependency() {} })
const scanner = new Scanner({ sources: compiler.sources })
const css = compiler.build(scanner.scan())
writeFileSync(join(dist, 'styles.css'), optimize(css, { file: 'styles.css', minify: false }).code)
