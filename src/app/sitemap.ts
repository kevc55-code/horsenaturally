import type { MetadataRoute } from 'next'
import { getPageSlugs, getPostSlugs } from '@/lib/content'
import { locales, localizePath } from '@/lib/i18n'
import { noIndex, SITE_URL } from '@/lib/metadata'

export const dynamic = 'force-static'

// Every page and news post, in French with its German version.
export default function sitemap(): MetadataRoute.Sitemap {
  if (noIndex) return []
  const paths = ['/', ...getPageSlugs().map((s) => `/${s}`), ...getPostSlugs().map((s) => `/actualites/${s}`)]
  return paths.map((path) => ({
    url: `${SITE_URL}${localizePath('fr', path)}/`,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}${localizePath(l, path)}/`])) },
  }))
}
