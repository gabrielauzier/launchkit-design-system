/**
 * The provider that wraps the previews of `/design-sync`. It is not part of
 * the package: `src/index.ts` does not export it.
 *
 * It does not use `DesignSystemProvider`, which renders `<Context value>`.
 * React 18 cannot render that, and the previews may run on React 18. Without
 * it the date formats follow the language given here.
 */
import type { ReactNode } from 'react'
import { createInstance, type i18n as I18n } from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'

import { designSystemResources, TooltipProvider } from '../src/index'

type PreviewLocale = keyof typeof designSystemResources

function createI18n(lng: PreviewLocale): I18n {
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

const i18nByLocale: Record<PreviewLocale, I18n> = {
  en: createI18n('en'),
  'pt-BR': createI18n('pt-BR'),
}

export interface LaunchkitPreviewProviderProps {
  /** Language of the component texts. English by default, as in the Storybook. */
  locale?: PreviewLocale
  children?: ReactNode
}

export function LaunchkitPreviewProvider({ locale = 'en', children }: LaunchkitPreviewProviderProps) {
  return (
    <I18nextProvider i18n={i18nByLocale[locale]}>
      <TooltipProvider>{children}</TooltipProvider>
    </I18nextProvider>
  )
}
