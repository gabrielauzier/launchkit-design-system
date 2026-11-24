import { useContext } from 'react'
import { useTranslation } from 'react-i18next'

import { resolveSupportedLang } from '../lib/lang'
import { DateLocaleContext, DisplayLocaleContext } from '../providers/design-system-provider'

/**
 * Resolve the BCP-47 locale used for displaying numbers and dates.
 *
 * The app sets it through `DesignSystemProvider`. Without one, the
 * separators follow the UI language.
 */
export function useDisplayLocale(): string {
  const { i18n } = useTranslation()
  const displayLocale = useContext(DisplayLocaleContext)

  const fallback = i18n.language === 'en' ? 'en-US' : i18n.language
  return displayLocale ?? fallback
}

/**
 * Resolve the locale used for displaying *dates*.
 *
 * The app sets it through `DesignSystemProvider`. Without one, dates follow
 * the convention of the UI language, which is what the app's own hook returns
 * while its admin date and number formats are on "auto".
 */
export function useDateLocale(): string {
  const { i18n } = useTranslation()
  const dateLocale = useContext(DateLocaleContext)

  const language = resolveSupportedLang(i18n.resolvedLanguage ?? i18n.language)
  return dateLocale ?? (language === 'en' ? 'en-US' : language)
}
