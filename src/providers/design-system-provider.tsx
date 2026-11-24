import { createContext, type ReactNode } from 'react'

/** The display locale set by the app; undefined when no provider sets one. */
export const DisplayLocaleContext = createContext<string | undefined>(undefined)

export interface DesignSystemProviderProps {
  /** BCP-47 locale for numbers and dates, e.g. the app's admin-wide setting. */
  displayLocale?: string
  children: ReactNode
}

export function DesignSystemProvider({ displayLocale, children }: DesignSystemProviderProps) {
  return <DisplayLocaleContext value={displayLocale}>{children}</DisplayLocaleContext>
}
