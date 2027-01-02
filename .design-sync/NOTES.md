# design-sync notes

## Setup

- The package ships TypeScript source with no build. `build-dist.mjs` (the `buildCmd`) writes `.design-sync/dist/`: an entry that re-exports `src/index.ts`, the type declarations and the compiled stylesheet. The converter takes that folder as the package, so `cssEntry`, `extraFonts` and `extraEntries` are relative to it.
- `styles.css` is the package stylesheet plus a fixed list of utilities. Tailwind does not run on claude.ai, so a class outside the list has no effect there. `conventions.md` documents the list: change both together.
- `fonts.css` declares "Geist" as `.storybook/preview.css` does.
- `sonner`, `next-themes` and `react-hook-form` are in `extraEntries` so that `toast`, `ThemeProvider` and `useForm` share state with the components. Their `Toaster` and `Form` lose to ours (`[EXPORT_COLLISION]`), as wanted.
- `cfg.provider` replaces the decorator of `.storybook/preview.tsx`, which follows Storybook globals.
- Ignore rules: `.design-sync/.gitignore` here; `.ds-sync/` and `ds-bundle/` are in `.git/info/exclude`, per clone. Add them again in a fresh clone.
- The browser is the installed Google Chrome, through `DS_CHROMIUM_PATH`. The user did not want the Playwright Chromium downloaded. Ask before downloading.
- The build takes about two minutes, nearly all in type extraction.

## Owned previews

- `DateRangePicker`, `DatePickerInput`: the open stories use `play`, and `Portuguese` uses `parameters.locale`. A preview runs neither, so these focus and click the trigger on mount and wrap in the pt-BR provider.
- `Tooltip`, `Select`: the stories use `layout: 'centered'`. Without the room above, the layer changes side.

## Known warnings

- `[FONT_MISSING] "Inter"`: only the second name in the font stack. Geist comes first and ships.
- `[EXPORT_COLLISION]` for `sonner` and `react-hook-form`: see Setup.
- The preview page is white and the Storybook page is `--background`. This is framing, not a difference in a component.

## React 18

The artifact carries React 19 (`components/lib/react.js`) and its previews use it, but the generated README says a design canvas supplies its own React. All 123 stories were also rendered on React 18.3.1. They render, but the components take `ref` as a prop, which React 18 drops: every layer anchored to a `Button` (`Command`, `DateRangePicker`, `DropdownMenu`, `Popover`, `Tooltip`) opens off screen. `conventions.md` gives the span that avoids it, tested on both versions. `DateRangePicker` has the `Button` inside and no way around it.

The Type page of the artifact may not list Geist: its rules have `unicode-range`, so the sync embeds the font in `bundle.css` and `tokens.json` lists no font file. Designs do load it.

## Left out

- `Fundamentos/Cores`, `Raio` and `Tipografia` (`titleMap` null): documentation pages, not components. The tokens reach the artifact by the stylesheet.

## Re-sync risks

- A new story with `play`, `parameters.locale` or `layout: 'centered'` needs an owned preview, as above.
- A new or renamed export of an owned preview's story file must be mirrored in `previews/`.
- A new module needs its parts added to `conventions.md`.
- Only the light theme was compared. Dark was not.
- Hover states, open toasts and the open submenu were not compared: the stories do not open them.
- Compare was run with `--max-stories 7`, which covers every story today.
