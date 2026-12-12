import { Button } from '@/components/Blocks'
import NewsCard from '@/components/NewsCard'
import SmartImage from '@/components/SmartImage'
import VideoEmbed from '@/components/VideoEmbed'
import { toEmbedUrl } from '@/lib/video'
import { asset } from '@/lib/asset'
import { getDictionary } from '@/lib/dictionary'
import { getPost, getPosts, getPostSlugs } from '@/lib/content'
import { Markdown } from '@/lib/markdown'
import { locales, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => getPostSlugs().map((slug) => ({ locale, slug })))
}

export function generateMetadata({ params }: { params: { locale: Locale; slug: string } }) {
  const p = getPost(params.locale, params.slug)
  return pageMetadata(params.locale, `/actualites/${params.slug}`, { title: p.title, description: p.excerpt || p.body })
}

function formatDate(date: string, locale: Locale) {
  const d = new Date(`${date}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(locale === 'de' ? 'de-DE' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

// A news post as on the original: title, photo beside the text, videos, then a contact button.
export default function PostPage({ params }: { params: { locale: Locale; slug: string } }) {
  const { locale, slug } = params
  const t = getDictionary(locale)
  const post = getPost(locale, slug)
  const others = getPosts(locale).filter((p) => p.slug !== slug).slice(0, 3)
  const videos = (post.videos ?? []).filter((v) => v.url)

  return (
    <article>
      <div className="max-w-site mx-auto px-6 pt-[50px] pb-[50px]">
        <h1 className="text-[28px] md:text-[36px] leading-tight pb-2.5">{post.title}</h1>
        {post.date ? <p className="mb-8 text-sm italic">{formatDate(post.date, locale)}</p> : null}
        <div className="grid items-start gap-8 md:grid-cols-[37%_1fr] md:gap-[5.5%]">
          {post.image?.src ? <SmartImage image={post.image} /> : <div />}
          <Markdown text={post.body} locale={locale} />
        </div>

        {videos.length ? (
          <div className="mt-12">
            {post.videosHeading ? <h2 className="mb-6 text-2xl">{post.videosHeading}</h2> : null}
            <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((v, i) =>
                toEmbedUrl(v.url) ? (
                  <VideoEmbed key={i} label={post.title} url={v.url} locale={locale} />
                ) : (
                  <video key={i} src={asset(v.url)} controls preload="metadata" className="w-full bg-black" />
                ),
              )}
            </div>
          </div>
        ) : null}

        {post.buttonLabel ? (
          <div className="mt-12 text-center">
            <Button label={post.buttonLabel} href={post.buttonHref || '/contact'} locale={locale} />
          </div>
        ) : null}
      </div>

      {others.length ? (
        <section className="bg-brand-dark on-dark">
          <div className="max-w-site mx-auto px-6 py-[50px]">
            <h2 className="mb-10 text-[28px] md:text-[36px] text-white">{t.otherNews}</h2>
            <div className="grid gap-x-[5.5%] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <NewsCard key={p.slug} post={p} locale={locale} onDark />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  )
}
