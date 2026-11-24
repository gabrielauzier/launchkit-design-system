import type { ReactNode } from 'react'
import { createInstance, type i18n as I18n } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DesignSystemProvider } from '../providers/design-system-provider'
import { useDateLocale, useDisplayLocale } from './use-display-locale'

async function i18nIn(language: string): Promise<I18n> {
  const instance = createInstance()
  await instance.init({ lng: language, resources: {} })
  return instance
}

describe('useDisplayLocale', () => {
  it('returns the locale given to DesignSystemProvider', async () => {
    const i18n = await i18nIn('en')
    const wrapper = ({ children }: { children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>
        <DesignSystemProvider displayLocale="de-DE">{children}</DesignSystemProvider>
      </I18nextProvider>
    )

    const { result } = renderHook(() => useDisplayLocale(), { wrapper })

    expect(result.current).toBe('de-DE')
  })

  it('returns en-US without a provider when the interface is in English', async () => {
    const i18n = await i18nIn('en')
    const wrapper = ({ children }: { children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    )

    const { result } = renderHook(() => useDisplayLocale(), { wrapper })

    expect(result.current).toBe('en-US')
  })

  it('returns the interface language without a provider when it is not English', async () => {
    const i18n = await i18nIn('pt-BR')
    const wrapper = ({ children }: { children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    )

    const { result } = renderHook(() => useDisplayLocale(), { wrapper })

    expect(result.current).toBe('pt-BR')
  })
})

describe('useDateLocale', () => {
  it('returns the date locale given to DesignSystemProvider, not the display locale', async () => {
    const i18n = await i18nIn('en')
    const wrapper = ({ children }: { children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>
        <DesignSystemProvider displayLocale="de-DE" dateLocale="en-GB">
          {children}
        </DesignSystemProvider>
      </I18nextProvider>
    )

    const { result } = renderHook(() => useDateLocale(), { wrapper })

    expect(result.current).toBe('en-GB')
  })

  it.each([
    ['en', 'en-US'],
    ['pt-BR', 'pt-BR'],
  ])('returns the date convention of the interface language: %s gives %s', async (language, expected) => {
    const i18n = await i18nIn(language)
    const wrapper = ({ children }: { children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    )

    const { result } = renderHook(() => useDateLocale(), { wrapper })

    expect(result.current).toBe(expected)
  })
})
