import { enUS, ptBR } from 'date-fns/locale'
import { describe, expect, it } from 'vitest'

import { resolveDateFnsLocale } from './date-fns-locale'

describe('resolveDateFnsLocale', () => {
  it('returns the Brazilian Portuguese locale for a Portuguese tag', () => {
    expect(resolveDateFnsLocale('pt-PT')).toBe(ptBR)
  })

  it('returns the US English locale for an English tag', () => {
    expect(resolveDateFnsLocale('en-GB')).toBe(enUS)
  })
})
