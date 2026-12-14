export const SUPPORTED_LANGUAGES = ['en', 'ta', 'hi'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

export interface LocalizedText {
  en: string
  ta?: string | null
  hi?: string | null
}

export interface TranslationResolution {
  value: string
  language: SupportedLanguage
  fallbackUsed: boolean
}

export function normalizeLanguage(raw?: unknown): SupportedLanguage {
  if (typeof raw !== 'string') return 'en'
  const cleaned = raw.trim().toLowerCase()
  if (cleaned === 'ta' || cleaned === 'tamil' || cleaned === 'தமிழ்') return 'ta'
  if (cleaned === 'hi' || cleaned === 'hindi' || cleaned === 'हिंदी') return 'hi'
  return 'en'
}

/**
 * Resolves localized content without silently dropping fallback metadata.
 * Callers receive `fallbackUsed: true` whenever the requested language is missing.
 */
export function resolveLocalizedText(
  localized: LocalizedText | string | undefined | null,
  lang: SupportedLanguage,
): TranslationResolution {
  if (!localized) {
    return { value: '', language: lang, fallbackUsed: false }
  }

  if (typeof localized === 'string') {
    return { value: localized, language: 'en', fallbackUsed: lang !== 'en' }
  }

  const candidate = localized[lang]?.trim()
  if (candidate) {
    return { value: candidate, language: lang, fallbackUsed: false }
  }

  return {
    value: localized.en?.trim() ?? '',
    language: 'en',
    fallbackUsed: lang !== 'en',
  }
}

export function resolveLocalizedList(
  items: readonly (LocalizedText | string)[] | undefined,
  lang: SupportedLanguage,
): { values: string[]; fallbackUsed: boolean } {
  if (!items || items.length === 0) {
    return { values: [], fallbackUsed: false }
  }

  let fallbackUsed = false
  const values = items.map((item) => {
    const resolved = resolveLocalizedText(item, lang)
    if (resolved.fallbackUsed) fallbackUsed = true
    return resolved.value
  })

  return { values, fallbackUsed }
}
