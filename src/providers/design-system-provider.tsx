import { createContext, type ReactNode } from 'react'

/** The display locale set by the app; undefined when no provider sets one. */
export const DisplayLocaleContext = createContext<string | undefined>(undefined)

/** The date locale set by the app; undefined when no provider sets one. */
export const DateLocaleContext = createContext<string | undefined>(undefined)

export interface DesignSystemProviderProps {
  /** BCP-47 locale for numbers and dates, e.g. the app's admin-wide setting. */
  displayLocale?: string
  /** BCP-47 locale that sets the field order of dates, e.g. the app's admin-wide date format. */
  dateLocale?: string
  children: ReactNode
}

export function DesignSystemProvider({ displayLocale, dateLocale, children }: DesignSystemProviderProps) {
  return (
    <DisplayLocaleContext value={displayLocale}>
      <DateLocaleContext value={dateLocale}>{children}</DateLocaleContext>
    </DisplayLocaleContext>
  )
}
