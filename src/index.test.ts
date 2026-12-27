/**
 * The names the 30 modules of the app's components/ui export at runtime,
 * written out when the package was created. A literal list, not one derived
 * from the modules: `export *` drops a name two modules share without an
 * error, and only a list that does not come from the barrel notices.
 * Exported types have no runtime value; index.test-d.ts covers them.
 */
import { describe, expect, it } from 'vitest'

import * as entryPoint from './index'

const COMPONENT_NAMES = [
  // avatar
    'Avatar', 'AvatarImage', 'AvatarFallback', 'AvatarBadge', 'AvatarGroup',
    'AvatarGroupCount',
  // badge
    'Badge',
  // button
    'Button',
  // calendar
    'Calendar',
  // card
    'Card', 'CardHeader', 'CardFooter', 'CardTitle', 'CardAction', 'CardDescription',
    'CardContent',
  // checkbox
    'Checkbox',
  // command
    'Command', 'CommandInput', 'CommandList', 'CommandEmpty', 'CommandGroup',
    'CommandItem', 'CommandSeparator',
  // date-picker-input
    'DatePickerInput',
  // date-range-picker
    'DateRangePicker',
  // dialog
    'Dialog', 'DialogClose', 'DialogContent', 'DialogDescription', 'DialogFooter',
    'DialogHeader', 'DialogOverlay', 'DialogPortal', 'DialogTitle', 'DialogTrigger',
  // dropdown-menu
    'DropdownMenu', 'DropdownMenuPortal', 'DropdownMenuTrigger', 'DropdownMenuContent',
    'DropdownMenuGroup', 'DropdownMenuLabel', 'DropdownMenuItem',
    'DropdownMenuCheckboxItem', 'DropdownMenuRadioGroup', 'DropdownMenuRadioItem',
    'DropdownMenuSeparator', 'DropdownMenuShortcut', 'DropdownMenuSub',
    'DropdownMenuSubTrigger', 'DropdownMenuSubContent',
  // duration-input
    'DurationInput',
  // form
    'Form', 'FormItem', 'FormLabel', 'FormControl', 'FormDescription', 'FormMessage',
    'FormField',
  // input
    'Input',
  // label
    'Label',
  // monthpicker
    'MonthPicker',
  // popover
    'Popover', 'PopoverTrigger', 'PopoverContent', 'PopoverAnchor',
  // progress
    'Progress',
  // select
    'Select', 'SelectContent', 'SelectGroup', 'SelectItem', 'SelectLabel',
    'SelectScrollDownButton', 'SelectScrollUpButton', 'SelectSeparator',
    'SelectTrigger', 'SelectValue',
  // separator
    'Separator',
  // sheet
    'Sheet', 'SheetClose', 'SheetContent', 'SheetDescription', 'SheetFooter',
    'SheetHeader', 'SheetTitle', 'SheetTrigger',
  // skeleton
    'Skeleton',
  // slider
    'Slider',
  // sonner
    'Toaster',
  // switch
    'Switch',
  // table
    'Table', 'TableHeader', 'TableBody', 'TableFooter', 'TableHead', 'TableRow',
    'TableCell', 'TableCaption',
  // tabs
    'Tabs', 'TabsList', 'TabsTrigger', 'TabsContent',
  // toggle
    'Toggle', 'toggleVariants',
  // toggle-group
    'ToggleGroup', 'ToggleGroupItem',
  // tooltip
    'Tooltip', 'TooltipTrigger', 'TooltipContent', 'TooltipProvider',
]

const PACKAGE_NAMES = ['DesignSystemProvider', 'useDisplayLocale', 'useDateLocale', 'designSystemResources']

describe('entry point', () => {
  it('exports every name of the 30 component modules', () => {
    const exported: Record<string, unknown> = entryPoint
    const missing = COMPONENT_NAMES.filter((name) => exported[name] === undefined)

    expect(COMPONENT_NAMES).toHaveLength(110)
    expect(missing).toEqual([])
  })

  it('exports the provider, the display locale hook and the translations', () => {
    const exported: Record<string, unknown> = entryPoint
    const missing = PACKAGE_NAMES.filter((name) => exported[name] === undefined)

    expect(missing).toEqual([])
  })
})
