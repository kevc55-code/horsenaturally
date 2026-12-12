import type { Metadata } from 'next'
import { defaultLocale, locales, localizePath, type Locale } from './i18n'

// Where the site is published. The preview build sets these (scripts/build-site.mjs).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://horsenaturally.com').replace(/\/$/, '')
export const SITE_NAME = 'Horse Naturally'
// The preview must stay out of search engines.
export const noIndex = process.env.NEXT_PUBLIC_NOINDEX === '1'

export const siteDescription: Record<Locale, string> = {
  fr: "Horse naturally vous propose une pension pour chevaux en pleine nature, des produits fermiers locaux de qualité et l'opportunité de bénéficier d'un coaching individuel avec la participation du cheval-coach.",
  de: 'Horse naturally bietet Ihnen eine Pferdepension in der Natur, hochwertige lokale Hofprodukte und Mountain Trail an der Grenze zur Schweiz.',
}

const ogLocale: Record<Locale, string> = { fr: 'fr_FR', de: 'de_DE' }

function plain(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*?([^*]+)\*\*?/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function truncate(text: string, max = 160) {
  if (text.length <= max) return text
  return text.slice(0, text.lastIndexOf(' ', max - 1)) + '…'
}

// Title, description, canonical address and language versions of one page.
// `path` has no language: '/pension-chevaux', or '/' for the home page.
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: { title?: string; description?: string } = {},
): Metadata {
  const desc = truncate(plain(description || siteDescription[locale]))
  const url = localizePath(locale, path) + '/'
  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localizePath(l, path) + '/'])),
        'x-default': localizePath(defaultLocale, path) + '/',
      },
    },
    openGraph: {
      title: title ? `${title} | ${SITE_NAME}` : SITE_NAME,
      description: desc,
      url,
      siteName: SITE_NAME,
      locale: ogLocale[locale],
      type: 'website',
    },
  }
}

// The original pages' titles end in " - Horse Naturally"; the layout adds it back.
export function cleanTitle(title?: string) {
  return title?.replace(/\s*[-–|]\s*Horse naturally\s*$/i, '').trim() || undefined
}
