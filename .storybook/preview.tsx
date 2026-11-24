import type { Decorator, Preview } from '@storybook/react-vite'
import { DecoratorHelpers } from '@storybook/addon-themes'
import { createInstance, type i18n as I18n } from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { addons } from 'storybook/preview-api'

import './preview.css'
import { DesignSystemProvider, designSystemResources } from '../src/index'
import {
  applyTheme,
  findParentPreviewDocument,
  followThemeGlobal,
  mirrorParentTheme,
  themeOf,
} from './theme-sync'

type StoryLocale = keyof typeof designSystemResources

function createI18n(lng: StoryLocale): I18n {
  const instance = createInstance()
  void instance.use(initReactI18next).init({
    lng,
    fallbackLng: 'en',
    resources: {
      en: { translation: designSystemResources.en },
      'pt-BR': { translation: designSystemResources['pt-BR'] },
    },
    // Initialise synchronously, so the first render already has the texts.
    initAsync: false,
    interpolation: { escapeValue: false },
  })
  return instance
}

const i18nByLocale: Record<StoryLocale, I18n> = {
  en: createI18n('en'),
  'pt-BR': createI18n('pt-BR'),
}

/**
 * What every component may need from the app: the texts of the package and
 * the locale providers. A component that needs a provider of its own (tooltip,
 * toast, form) gets it from its stories. A story renders in English unless it
 * sets `parameters: { locale: 'pt-BR' }`.
 */
const withProviders: Decorator = (Story, context) => {
  const locale: StoryLocale = context.parameters.locale === 'pt-BR' ? 'pt-BR' : 'en'
  return (
    <I18nextProvider i18n={i18nByLocale[locale]}>
      <DesignSystemProvider>
        <Story />
      </DesignSystemProvider>
    </I18nextProvider>
  )
}

// Adds the theme control to the toolbar. It writes the `theme` global.
DecoratorHelpers.initializeThemeState(['light', 'dark'], 'light')

// The class goes on <html>, the one ancestor shared by the story, the docs
// page and the layers that Radix portals into <body>. A story frame inside a
// documentation page gets no globals, so it copies the page that holds it.
const parentPreviewDocument = findParentPreviewDocument(window)
if (parentPreviewDocument) {
  mirrorParentTheme(parentPreviewDocument, document)
} else {
  followThemeGlobal(addons.getChannel(), document)
}

const preview: Preview = {
  decorators: [withProviders],
  // A story frame inside a documentation page starts with the theme of that
  // page as its own `theme` global, so a story that reads the global (the
  // toast) agrees with the class. The page loads its frames again when the
  // toolbar changes.
  initialGlobals: { theme: parentPreviewDocument ? themeOf(parentPreviewDocument) : 'light' },
  // A story composed outside Storybook (the tests) has no channel events, so
  // the theme of its globals is also applied before it renders.
  beforeEach: ({ globals }) => {
    if (!parentPreviewDocument) applyTheme(document, globals.theme)
  },
  parameters: {
    controls: { expanded: true },
    // The sidebar starts with the introduction page; inside each group the
    // entries stay in alphabetical order.
    options: {
      storySort: { method: 'alphabetical', order: ['Introdução', 'Fundamentos', 'Componentes'] },
    },
  },
}

export default preview
