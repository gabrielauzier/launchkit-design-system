# Building with Launchkit

React 19 components on Tailwind CSS 4 classes and Radix. Everything below is on `window.Launchkit`.

## Setup

Wrap the whole screen once. Without the wrapper `DateRangePicker` shows raw i18n keys and `Tooltip` throws.

```jsx
const { LaunchkitPreviewProvider, Button } = window.Launchkit
<LaunchkitPreviewProvider locale="pt-BR">{/* "en" or "pt-BR" */}
  <div className="min-h-screen bg-background text-foreground p-6">…</div>
</LaunchkitPreviewProvider>
```

- **React:** on a page you control, load `components/lib/react.js` (React 19). Where the surface supplies its own React, such as a design canvas, check `React.version`. On 18:
  - a popover, menu or tooltip whose trigger is a `Button` opens off screen. Put a span between them: `<PopoverTrigger asChild><span className="inline-flex"><Button>…</Button></span></PopoverTrigger>`. This works on 19 too, so use it whenever unsure.
  - `DateRangePicker` shows its calendars off screen: show it closed.
  - `DesignSystemProvider` (optional; date and number formats) does not render: leave it out.
- **Dark theme:** put the class `dark` on `<html>`, not on an inner element: dialogs, menus and popovers render into `<body>`.
- **Page ground is `bg-background`, panels are `bg-card`.** Set the ground yourself.
- **Toasts:** render one `<Toaster />` and call `toast.success('…')`, with `toast` from `window.Launchkit`.
- **Forms:** `useForm` is on `window.Launchkit` too. `<Form {...form}>` takes what it returns.
- **Icons are not exported.** Draw them as inline `<svg>` with `stroke="currentColor"`; buttons size them.

## Parts

Compound components are flat names, never `Dialog.Content`:

- `Card` + `Header` `Title` `Description` `Action` `Content` `Footer` (`CardHeader`, …)
- `Dialog` + `Trigger` `Content` `Header` `Title` `Description` `Footer` `Close`; `Sheet` has the same parts, and `SheetContent` takes `side`
- `DropdownMenu` + `Trigger` `Content` `Group` `Label` `Item` `CheckboxItem` `RadioGroup` `RadioItem` `Separator` `Shortcut` `Sub` `SubTrigger` `SubContent`
- `Select` + `Trigger` `Value` `Content` `Group` `Label` `Item` `Separator`
- `Popover` + `Trigger` `Content` `Anchor`; `Tooltip` + `Trigger` `Content`
- `Table` + `Header` `Body` `Footer` `Row` `Head` `Cell` `Caption`; `Tabs` + `List` `Trigger` `Content`
- `Command` + `Input` `List` `Empty` `Group` `Item` `Separator`; `ToggleGroup` + `Item`
- `Form` + `Field` `Item` `Label` `Control` `Description` `Message`; `Avatar` + `Image` `Fallback` `Badge` `Group` `GroupCount`

A trigger that wraps a `Button` takes `asChild` (on React 18 with the span above).

## Styling

Change a component with its props (`variant`, `size`) first. For your own layout use the classes below. Tailwind does not run here: **a class missing from `components/bundle.css` does nothing**, arbitrary values such as `w-[340px]` included. Use `style` for a one-off size, and `var(--token)` for a colour.

| Need | Classes |
|---|---|
| Surfaces | `bg-background` `bg-card` `bg-muted` `bg-secondary` `bg-accent` `bg-sidebar` |
| Text | `text-foreground` `text-muted-foreground` `text-primary` `text-accent-foreground` `text-destructive` |
| Status (state only) | `bg-status-good` `-warning` `-serious` `-critical` (also `text-`, `border-`) |
| Charts, in order | `bg-chart-1` … `bg-chart-8` |
| Layout | `flex` `grid` `grid-cols-1…6,12` `col-span-*` `gap-1…12` `items-*` `justify-*`, with `sm:` `md:` `lg:` |
| Space | `p-*` `px-*` `py-*` `m*-*`: 0 1 2 3 4 5 6 8 10 12 16 |
| Width | `w-full` `w-1/2` `w-64` `max-w-sm` … `max-w-7xl` |
| Type | `text-xs` … `text-5xl`, `font-medium` `font-semibold`, `tabular-nums` `truncate` |
| Shape | `border` `border-b` `rounded-md` `rounded-lg` `rounded-xl` `shadow-sm` |

`primary` is for the main action of a screen: one default `Button`, the others `outline`, `secondary` or `ghost`. The typeface is Geist: `bundle.css` loads it and sets it on `body`. Do not add `font-sans`: that is the system font.

## Where the truth lives

Values: `tokens.json`, `tokens.css`. Classes: `components/bundle.css`. Props: `components/index.d.ts`. Composition, from the real stories: `components/<Name>/README.md`; read it before using a component.

## Example

```jsx
const { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } = window.Launchkit
<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Site novo</CardTitle>
    <CardDescription>12 tarefas, 4 concluídas</CardDescription>
  </CardHeader>
  <CardContent className="flex items-center justify-between gap-3">
    <span className="text-sm text-muted-foreground tabular-nums">32 h nesta semana</span>
    <Badge variant="secondary">Em andamento</Badge>
  </CardContent>
  <CardFooter className="gap-2">
    <Button>Abrir</Button>
    <Button variant="outline">Arquivar</Button>
  </CardFooter>
</Card>
```
