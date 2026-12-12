import type { Locale } from './i18n'

// Menu labels as on the original horsenaturally.com, in each language.
// Addresses are the same in both languages: /fr/pension-chevaux, /de/pension-chevaux.
export type NavItem = { label: string; href: string }

const menu: { path: string; label: Record<Locale, string> }[] = [
  { path: '/pension-chevaux', label: { fr: 'Pension chevaux', de: 'Pferdepension' } },
  { path: '/mountain-trail', label: { fr: 'Mountain Trail', de: 'Mountain Trail' } },
  { path: '/produits-fermiers', label: { fr: 'Produits fermiers', de: 'Landwirtschaftliche Produkte' } },
  { path: '/a-propos', label: { fr: 'À propos', de: 'In Bezug auf' } },
]

export const contactPath = '/contact'

export function getHeaderNav(locale: Locale): NavItem[] {
  return menu.map((m) => ({ label: m.label[locale], href: `/${locale}${m.path}` }))
}

export const legalPaths = ['/mentions-legales', '/cgu', '/cookies'] as const
