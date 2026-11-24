/**
 * Type-level checks of the entry point, run by `npm run typecheck`. Vitest
 * does not pick this file up.
 */
import type { CalendarProps, DateRangePickerProps } from './index'
// @ts-expect-error -- a name the package does not export must not compile.
import type { ComponentThatDoesNotExist } from './index'

/** The types the 26 modules export, which have no runtime value to assert on. */
export type ExportedTypes = [CalendarProps, DateRangePickerProps]

// Used here so the only error on the import above is the missing export, not
// an unused name: the directive then fails the day the import compiles.
export type UnknownImport = ComponentThatDoesNotExist
