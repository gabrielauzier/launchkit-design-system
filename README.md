# Launchkit Design System

The 26 base React components and the colour, radius and typography tokens shared by the apps built on [launchkit](https://github.com/gabrielauzier/launchkit), as the package `@launchkit/design-system`.

Storybook: https://gabrielauzier.github.io/launchkit-design-system/

The package ships its TypeScript and Tailwind CSS 4 source, with no build step. The consuming app compiles it with its own bundler.

## Install

The package is not published to a registry. Depend on a tag of this repository:

```json
{
  "dependencies": {
    "@launchkit/design-system": "github:gabrielauzier/launchkit-design-system#v0.1.0"
  }
}
```

Then import the stylesheet once, at the app entry, and the components where needed:

```tsx
import '@launchkit/design-system/styles.css'
import { Button } from '@launchkit/design-system'
```

The app provides the peer dependencies listed in `package.json` (React 19, i18next, react-i18next, react-hook-form, next-themes).

## Develop

| Command | What it does |
| --- | --- |
| `npm run storybook` | Opens the Storybook on port 6007 |
| `npm run typecheck` | Checks the types |
| `npm test` | Runs the component tests and renders every story |
| `npm run build-storybook` | Builds the static Storybook |

The Storybook introduction page (`src/docs/Introducao.mdx`) documents usage, theming and i18n in detail. Every push to `main` publishes the Storybook to GitHub Pages.

## Release

Bump `version` in `package.json`, commit, then tag the commit `vX.Y.Z` and push the tag. Consumers move to the new version by changing the tag in their own `package.json`.

## License

AGPL-3.0. See `LICENSE`.
