import type { MetadataRoute } from 'next'
import { noIndex, SITE_URL } from '@/lib/metadata'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(noIndex ? {} : { sitemap: `${SITE_URL}/sitemap.xml` }),
  }
}
