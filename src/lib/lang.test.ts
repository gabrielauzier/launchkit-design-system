import { describe, expect, it } from 'vitest'

import { resolveSupportedLang } from './lang'

describe('resolveSupportedLang', () => {
  it.each(['pt', 'pt-PT', 'pt-BR'])('maps %s to the Portuguese bundle', (tag) => {
    expect(resolveSupportedLang(tag)).toBe('pt-BR')
  })

  it('keeps en as English', () => {
    expect(resolveSupportedLang('en')).toBe('en')
  })

  it.each(['', null, 'fr'])('falls back to English for %j', (tag) => {
    expect(resolveSupportedLang(tag)).toBe('en')
  })
})
