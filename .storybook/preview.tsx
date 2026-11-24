import type { Decorator, Preview } from '@storybook/react-vite'
import { withThemeByClassName } from '@storybook/addon-themes'
import { createInstance, type i18n as I18n } from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'

import './preview.css'
import { DesignSystemProvider, TooltipProvider, designSystemResources } from '../src/index'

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
 * What every component may need from the app: the texts of the package, the
 * locale providers and the tooltip provider. A story renders in English unless
 * it sets `parameters: { locale: 'pt-BR' }`.
 */
const withProviders: Decorator = (Story, context) => {
  const locale: StoryLocale = context.parameters.locale === 'pt-BR' ? 'pt-BR' : 'en'
  return (
    <I18nextProvider i18n={i18nByLocale[locale]}>
      <DesignSystemProvider>
        <TooltipProvider>
          <Story />
        </TooltipProvider>
      </DesignSystemProvider>
    </I18nextProvider>
  )
}

const preview: Preview = {
  decorators: [
    withProviders,
    // Adds the theme control to the toolbar and puts the class on <html>, the
    // one ancestor shared by the story, the docs page and the layers that
    // Radix portals into <body>.
    withThemeByClassName({
      themes: { light: '', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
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
