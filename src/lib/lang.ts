export type SupportedLang = 'en' | 'pt-BR'

// Normalise any browser/i18n language tag to one of our supported keys.
// Match on the primary subtag so 'pt', 'pt-PT' and 'pt-BR' all land on the
// Portuguese bundle instead of silently falling back to English.
export function resolveSupportedLang(lng?: string | null): SupportedLang {
  const tag = (lng ?? '').toLowerCase()
  if (tag.startsWith('pt')) return 'pt-BR'
  return 'en'
}
