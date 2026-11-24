import { useContext } from 'react'
import { useTranslation } from 'react-i18next'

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
