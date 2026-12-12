import Blocks from '@/components/Blocks'
import PageHero from '@/components/PageHero'
import { asset } from '@/lib/asset'
import { getContent, getPageSlugs, getPosts } from '@/lib/content'
import { locales, type Locale } from '@/lib/i18n'
import { cleanTitle, pageMetadata } from '@/lib/metadata'

export const dynamicParams = false

// One address per file in content/ (except home and settings), in each language.
export function generateStaticParams() {
  return locales.flatMap((locale) => getPageSlugs().map((slug) => ({ locale, slug })))
}

export function generateMetadata({ params }: { params: { locale: Locale; slug: string } }) {
  const c = getContent(params.locale, params.slug)
  return pageMetadata(params.locale, `/${params.slug}`, {
    title: cleanTitle(c.seo?.title) || c.hero.title,
    description: c.seo?.description,
  })
}

export default function ContentPage({ params }: { params: { locale: Locale; slug: string } }) {
  const { locale, slug } = params
  const content = getContent(locale, slug)
  const needsPosts = content.blocks.some((b) => b.type === 'news')
  return (
    <div>
      <PageHero
        title={content.hero.title}
        intro={content.hero.intro}
        image={content.hero.image}
        align={content.hero.align}
        tone={content.hero.tone}
        large={content.layout === 'legal'}
        locale={locale}
      />
      <Blocks blocks={content.blocks} locale={locale} posts={needsPosts ? getPosts(locale) : []} compact={content.layout === 'legal'} />
      {content.bandImage?.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(content.bandImage.src)} alt={content.bandImage.alt || ''} loading="lazy" className="block w-full h-auto" />
      ) : null}
    </div>
  )
}
