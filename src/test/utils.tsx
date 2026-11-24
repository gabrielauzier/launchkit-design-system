/**
 * Shared render helper for the package's tests.
 *
 * i18n is a real instance loaded with the texts the package ships, in
 * English, not a stub that echoes keys back. A test asserting on "Apply"
 * fails when someone deletes the key.
 */
import type { ReactElement, ReactNode } from 'react'
import { createInstance } from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { render, type RenderOptions, type RenderResult } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { designSystemResources } from '../i18n/resources'
import { DesignSystemProvider } from '../providers/design-system-provider'

const i18n = createInstance()

void i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  resources: {
    en: { translation: designSystemResources.en },
    'pt-BR': { translation: designSystemResources['pt-BR'] },
  },
  // Initialise synchronously, so `t` works at module scope of a test file.
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
})

export type ProviderOptions = Omit<RenderOptions, 'wrapper'>

export interface ProviderRenderResult extends RenderResult {
  /** Pre-bound user-event instance, so tests do not each call `setup()`. */
  user: ReturnType<typeof userEvent.setup>
}

export function renderWithProviders(
  ui: ReactElement,
  options: ProviderOptions = {},
): ProviderRenderResult {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <I18nextProvider i18n={i18n}>
        <DesignSystemProvider>{children}</DesignSystemProvider>
      </I18nextProvider>
    )
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
    user: userEvent.setup(),
  }
}

/** Translate through the shipped texts, so tests assert on the real copy. */
export function t(key: string, options?: Record<string, unknown>): string {
  return i18n.t(key, options) as string
}

export { i18n }
