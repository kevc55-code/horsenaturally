// French first: it is the farm's language and the default the bare domain
// redirects to (see scripts/postbuild.mjs). German as on the original site.
export const locales = ['fr', 'de'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export const languageNames: Record<Locale, string> = {
  fr: 'Français',
  de: 'Deutsch',
}

export function localizePath(locale: Locale, path: string): string {
  return `/${locale}${path === '/' ? '' : path}`
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}
