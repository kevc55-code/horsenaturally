import Link from 'next/link'
import Blocks from '@/components/Blocks'
import { asset } from '@/lib/asset'
import { getContent, getPosts } from '@/lib/content'
import { Inline } from '@/lib/markdown'
import { getHeaderNav } from '@/lib/nav'
import type { Locale } from '@/lib/i18n'
import { cleanTitle, pageMetadata, SITE_NAME } from '@/lib/metadata'

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const c = getContent(params.locale, 'home')
  const meta = pageMetadata(params.locale, '/', { title: cleanTitle(c.seo?.title), description: c.seo?.description })
  return { ...meta, title: { absolute: c.seo?.title || SITE_NAME } }
}

// Home page laid out like horsenaturally.com: name, farm and place, big photo,
// the three activities, logos, then the page blocks and the latest news.
export default function HomePage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale
  const content = getContent(locale, 'home')
  const posts = getPosts(locale)
  // Each part of the headline links to its page when it matches a menu entry, in order.
  const nav = getHeaderNav(locale).slice(0, 3)
  const parts = (content.headline || '').split(/\s+[–-]\s+/).filter(Boolean)

  return (
    <div>
      <section className="bg-white px-6 pt-6 pb-8 text-center">
        <h1 className="text-[36px] md:text-[48px] leading-[1.4]">{content.hero.title}</h1>
        {content.banner ? <p className="font-heading font-medium text-[26px] md:text-[36px] leading-tight">{content.banner}</p> : null}
        {content.hero.intro ? (
          <p className="mt-5 text-lg">
            <Inline text={content.hero.intro} locale={locale} />
          </p>
        ) : null}
      </section>

      {content.hero.image?.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(content.hero.image.src)} alt={content.hero.image.alt || ''} className="block w-full h-auto" />
      ) : null}

      {parts.length || content.logos?.src ? (
        <section className="bg-white px-6 pt-[25px] pb-4 text-center">
          {parts.length ? (
            <h2 className="max-w-site mx-auto text-[28px] md:text-[48px] leading-[1.4]">
              {parts.map((part, i) => (
                <span key={i}>
                  {i > 0 ? ' – ' : null}
                  {nav[i] ? (
                    <Link href={nav[i].href} className="hover:text-brand">
                      {part}
                    </Link>
                  ) : (
                    part
                  )}
                </span>
              ))}
            </h2>
          ) : null}
          {content.logos?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(content.logos.src)} alt={content.logos.alt || ''} className="mx-auto mt-6 h-auto w-full max-w-[800px]" />
          ) : null}
          <hr className="mx-auto mt-8 max-w-site border-brand-light" />
        </section>
      ) : null}

      <Blocks blocks={content.blocks} locale={locale} posts={posts} />

      {content.bandImage?.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(content.bandImage.src)} alt={content.bandImage.alt || ''} loading="lazy" className="block w-full h-auto" />
      ) : null}
    </div>
  )
}
