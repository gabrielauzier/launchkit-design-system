import { useContext } from 'react'
import { useTranslation } from 'react-i18next'

import { resolveSupportedLang } from '../lib/lang'
import { DisplayLocaleContext } from '../providers/design-system-provider'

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

// SPEC_DEVIATION: design.md describes only `useDisplayLocale` in this module.
// Reason: `date-picker-input.tsx` imports `useDateLocale` from the same path,
// and the copy must not change it.
/**
 * Resolve the locale used for displaying *dates*: the convention of the UI
 * language. It is what the app's hook returns while its admin date and number
 * formats are on "auto"; the package has no setting to read.
 */
export function useDateLocale(): string {
  const { i18n } = useTranslation()

  const language = resolveSupportedLang(i18n.resolvedLanguage ?? i18n.language)
  return language === 'en' ? 'en-US' : language
}
