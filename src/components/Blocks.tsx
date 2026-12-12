import Link from 'next/link'
import SmartImage from './SmartImage'
import VideoEmbed from './VideoEmbed'
import { toEmbedUrl } from '@/lib/video'
import NewsCard from './NewsCard'
import { CardRow, Gallery, MapEmbed, PhotoCarousel, ReadMore } from './Interactive'
import { MailIcon, PhoneIcon } from './Icons'
import { isDark, toneClass } from './tones'
import { asset } from '@/lib/asset'
import { Markdown } from '@/lib/markdown'
import { getDictionary } from '@/lib/dictionary'
import type { Block, Post, Tone } from '@/lib/content'
import type { Locale } from '@/lib/i18n'

// Every block is a full-width band, as on the original pages. Its colour comes
// from the CMS ("Couleur de fond"); without one, card blocks sit on the green
// band and the others on white.
function defaultTone(block: Block): Tone {
  if (block.tone) return block.tone
  if (block.type === 'cards' || block.type === 'rows') return 'green'
  if (block.type === 'news') return 'olive'
  return 'white'
}

function linkHref(locale: Locale, href?: string) {
  if (!href) return ''
  if (href.startsWith('/') && !/^\/(images|videos)\//.test(href)) return `/${locale}${href === '/' ? '' : href}`
  return href
}

export function Button({ label, href, locale, tone = 'white', className = '' }: { label?: string; href?: string; locale: Locale; tone?: Tone; className?: string }) {
  if (!label || !href) return null
  const h = linkHref(locale, href)
  const cls = `inline-flex items-center gap-2 rounded-[20px] px-5 py-2 font-bold transition-transform hover:scale-105 ${
    isDark(tone) ? 'bg-white text-brand-darker' : 'bg-brand-darker text-white'
  } ${className}`
  if (h.startsWith('/')) return <Link href={h} className={cls}>{label}</Link>
  return <a href={h} className={cls} {...(/^https?:/.test(h) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>
}

function H2({ children, tone, center = false, small = false }: { children: React.ReactNode; tone: Tone; center?: boolean; small?: boolean }) {
  if (!children) return null
  return (
    <h2
      className={`${small ? 'text-[22px] md:text-[26px] mb-3' : 'text-[28px] md:text-[36px] mb-5'} leading-tight pb-2.5 ${isDark(tone) ? 'text-white' : 'text-ink'} ${center ? 'text-center' : ''}`}
    >
      {children}
    </h2>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-[3px] h-5 w-5 shrink-0 text-brand-darker" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m8 12.5 3 3 5.5-6.5" />
    </svg>
  )
}

function Stars() {
  return (
    <span className="mt-4 block text-[22px] leading-none tracking-[1px] text-[#EC971F]" aria-label="5/5">
      ★★★★★
    </span>
  )
}

function shorten(text: string, max = 115) {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '').replace(/\s+/g, ' ').trim()
  return plain.length <= max ? { text: plain, cut: false } : { text: plain.slice(0, plain.lastIndexOf(' ', max)) + '…', cut: true }
}

function BlockView({ block, locale, tone, posts, small }: { block: Block; locale: Locale; tone: Tone; posts: Post[]; small: boolean }) {
  const t = getDictionary(locale)
  const arrows = { previous: t.previous, next: t.next, close: t.close }

  switch (block.type) {
    case 'text':
      return (
        <div className={block.align === 'center' ? 'text-center' : ''}>
          {block.image?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(block.image.src)} alt={block.image.alt || ''} className="mx-auto mb-6 h-[200px] w-auto" />
          ) : null}
          <H2 tone={tone} small={small}>{block.heading}</H2>
          <Markdown text={block.body} locale={locale} className={block.align === 'center' ? 'mx-auto max-w-3xl' : ''} />
          {block.buttonLabel ? (
            <div className="mt-6">
              <Button label={block.buttonLabel} href={block.buttonHref} locale={locale} tone={tone} />
            </div>
          ) : null}
        </div>
      )

    case 'split': {
      const right = block.imageSide === 'right'
      const cols = block.imageSize === 'small' ? (right ? 'md:grid-cols-[1fr_23%]' : 'md:grid-cols-[23%_1fr]') : right ? 'md:grid-cols-[1fr_37%]' : 'md:grid-cols-[37%_1fr]'
      return (
        <div className={`grid items-start gap-8 md:gap-[3%] ${cols}`}>
          <div className={right ? 'md:order-2' : ''}>
            <SmartImage image={block.image} ratio="4/3" />
          </div>
          <div className={right ? 'md:order-1' : ''}>
            <H2 tone={tone}>{block.heading}</H2>
            <Markdown text={block.body} locale={locale} />
            {block.buttonLabel ? (
              <div className="mt-6">
                <Button label={block.buttonLabel} href={block.buttonHref} locale={locale} tone={tone} />
              </div>
            ) : null}
          </div>
        </div>
      )
    }

    case 'cards':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <div className="grid gap-[30px] md:grid-cols-2 md:gap-[6.7%] lg:px-[34px]">
            {(block.items ?? []).map((item, i) => (
              <article key={i} className="on-light overflow-hidden rounded-[10px] bg-brand-light shadow-card">
                <SmartImage image={item.image} ratio="4/3" />
                <div className="p-6">
                  <h3 className="mb-3 text-2xl text-ink">{item.title}</h3>
                  <Markdown text={item.body} locale={locale} />
                </div>
              </article>
            ))}
          </div>
        </>
      )

    case 'rows':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <div className="divide-y divide-white/60">
            {(block.items ?? []).map((item, i) => (
              <div key={i} className="grid items-center gap-6 py-8 first:pt-0 last:pb-0 md:grid-cols-2 md:gap-[3%]">
                <div>
                  <h3 className={`mb-3 text-[22px] md:text-[26px] ${isDark(tone) ? 'text-white' : ''}`}>{item.title}</h3>
                  <Markdown text={item.body} locale={locale} />
                </div>
                <SmartImage image={item.image} ratio="3/1" />
              </div>
            ))}
          </div>
        </>
      )

    case 'checklist':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <ul className="space-y-[18px] text-[18px]">
            {(block.points ?? []).map((item, i) => (
              <li key={i} className="flex gap-3 font-medium">
                <CheckIcon />
                <Markdown text={item} locale={locale} className="[&_p]:mb-0" />
              </li>
            ))}
          </ul>
          {block.results?.length ? (
            <>
              {block.resultsHeading ? <h3 className="mb-4 mt-10 text-2xl">{block.resultsHeading}</h3> : null}
              <ul className="space-y-[18px] text-[18px]">
                {block.results.map((item, i) => (
                  <li key={i} className="flex gap-3 font-medium">
                    <CheckIcon />
                    <Markdown text={item} locale={locale} className="[&_p]:mb-0" />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </>
      )

    case 'table':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm md:text-[15px]">
              <thead>
                <tr className="bg-brand text-white">
                  <th className="p-3 text-left" />
                  {(block.columns ?? []).map((c, i) => (
                    <th key={i} className="p-3 text-left font-heading font-medium">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(block.rows ?? []).map((r, i) => (
                  <tr key={i} className={i % 2 ? 'bg-brand-pale' : 'bg-white'}>
                    <th scope="row" className="border-b border-brand-light p-3 text-left font-bold">{r.label}</th>
                    {(r.cells ?? []).map((c, j) => (
                      <td key={j} className="border-b border-brand-light p-3">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )

    case 'tiles':
      return (
        <>
          <H2 tone={tone} center>{block.heading}</H2>
          <div className={`grid gap-x-[3%] gap-y-10 sm:grid-cols-2 lg:grid-cols-5 ${block.variant === 'team' ? 'lg:-mx-[28px]' : ''}`}>
            {(block.items ?? []).map((item, i) => (
              <div key={i} className={block.variant === 'team' ? 'text-left' : 'text-center'}>
                <SmartImage image={item.image} ratio="1/1" className="mb-4" />
                <Markdown text={item.text} locale={locale} className={block.variant === 'team' ? 'text-[15px]' : 'text-sm font-medium [&_p]:mb-0'} />
              </div>
            ))}
          </div>
        </>
      )

    case 'faq':
      if (!block.items?.length) return null
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <div className="space-y-[10px]">
            {(block.items ?? []).map((item, i) => (
              <details key={i} className="group bg-brand on-dark">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-[20px] font-heading text-lg font-medium text-white [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <Markdown text={item.answer} locale={locale} className="px-5 pb-5" />
              </details>
            ))}
          </div>
        </>
      )

    case 'testimonials':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <CardRow labels={arrows}>
            {(block.items ?? []).map((item, i) => {
              const s = shorten(item.text)
              const person = (
                <>
                  <p className="mt-6 font-heading text-xl font-medium leading-snug">{item.name}</p>
                  {item.detail ? <p className="mt-2 text-sm font-light text-brand-dark">{item.detail}</p> : null}
                </>
              )
              const photo = (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(item.image?.src || '/images/avatar.png')} alt="" className="mx-auto h-[100px] w-[100px] rounded-full object-cover" />
              )
              return (
                <article key={i} className="flex h-full flex-col rounded-[15px] bg-white px-[10px] py-[15px] text-center shadow-card">
                  {photo}
                  <Stars />
                  <ReadMore
                    needed={s.cut}
                    more={t.readMore}
                    close={t.close}
                    short={<p className="mt-5 text-[18px] font-light leading-[1.5]">{s.text}</p>}
                    full={
                      <div className="text-center">
                        {photo}
                        <Stars />
                        <Markdown text={item.text} locale={locale} className="mt-3 text-left" />
                        {person}
                      </div>
                    }
                  />
                  <div className="mt-auto">{person}</div>
                </article>
              )
            })}
          </CardRow>
        </>
      )

    case 'gallery':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          <Markdown text={block.body} locale={locale} className="mb-8" />
          <Gallery photos={(block.photos ?? []).filter((p) => p.src)} labels={arrows} />
        </>
      )

    case 'news':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          {block.body || block.buttonLabel ? (
            <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-white">
              {block.body ? <p className="text-lg">{block.body}</p> : null}
              <Button label={block.buttonLabel} href={block.buttonHref} locale={locale} tone={tone} />
            </div>
          ) : null}
          <CardRow labels={arrows} onDark={isDark(tone)}>
            {posts.map((p) => (
              <NewsCard key={p.slug} post={p} locale={locale} onDark={isDark(tone)} />
            ))}
          </CardRow>
        </>
      )

    case 'contact':
      return (
        <>
          <div className="grid gap-10 md:grid-cols-3 md:gap-[5.5%]">
            {(block.items ?? []).map((item, i) => (
              <div key={i} className="text-center">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                  {item.icon === 'phone' ? <PhoneIcon className="h-6 w-6" /> : item.icon === 'email' ? <MailIcon className="h-6 w-6" /> : (
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                    </svg>
                  )}
                </span>
                <h2 className="mb-3 text-2xl">{item.title}</h2>
                <Markdown text={item.body} locale={locale} />
              </div>
            ))}
          </div>
          {block.mapEmbed ? (
            <div className="mt-12">
              <MapEmbed src={block.mapEmbed} title="Google Maps" label={t.showMap} notice={t.mapNotice} />
              {block.mapLink ? (
                <p className="mt-3 text-center">
                  <a href={block.mapLink} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-darker underline underline-offset-2">
                    {t.openInMaps}
                  </a>
                </p>
              ) : null}
            </div>
          ) : null}
        </>
      )

    case 'video':
      return (
        <>
          <H2 tone={tone}>{block.heading}</H2>
          {toEmbedUrl(block.url) ? (
            <VideoEmbed label={block.heading || ''} url={block.url} locale={locale} />
          ) : block.url ? (
            <video src={asset(block.url)} controls preload="metadata" className="mx-auto max-h-[80vh]" />
          ) : null}
        </>
      )

    default:
      return null
  }
}

// Full-width blocks that manage their own band.
function FullWidth({ block, locale }: { block: Block; locale: Locale }) {
  const t = getDictionary(locale)
  if (block.type === 'image') {
    if (!block.image?.src) return null
    return (
      <div
        role="img"
        aria-label={block.image.alt || ''}
        className="h-[260px] w-full bg-cover bg-center md:h-[475px] md:bg-fixed"
        style={{ backgroundImage: `url(${asset(block.image.src)})` }}
      />
    )
  }
  if (block.type === 'offer') {
    const tone = defaultTone(block)
    const right = block.imageSide === 'right'
    const media = block.photos?.length ? (
      <PhotoCarousel photos={block.photos} labels={{ previous: t.previous, next: t.next }} />
    ) : block.image?.src ? (
      <div className="h-full min-h-[320px] bg-cover bg-center" role="img" aria-label={block.image.alt || ''} style={{ backgroundImage: `url(${asset(block.image.src)})` }} />
    ) : (
      <div className="h-full min-h-[320px] bg-brand-light" />
    )
    return (
      <section id={block.anchor || undefined} className={`scroll-mt-28 ${toneClass[tone]}`}>
        <div className="grid md:min-h-[720px] md:grid-cols-2">
          <div className={right ? 'md:order-2' : ''}>{media}</div>
          <div className={`px-6 py-[50px] md:px-[8%] md:py-[70px] ${right ? 'md:order-1' : ''}`}>
            <h2 className={`text-[28px] md:text-[36px] leading-tight ${isDark(tone) ? 'text-white' : ''}`}>{block.heading}</h2>
            {block.subheading ? <p className={`mt-1 font-heading text-xl ${isDark(tone) ? 'text-white' : ''}`}>{block.subheading}</p> : null}
            {block.facts ? <Markdown text={block.facts} locale={locale} className="mt-6 font-heading text-lg [&_ul]:list-none [&_ul]:pl-0" /> : null}
            <Markdown text={block.body} locale={locale} className="mt-4" />
            {block.buttonLabel ? (
              <div className="mt-6">
                <Button label={block.buttonLabel} href={block.buttonHref} locale={locale} tone={tone} />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    )
  }
  return null
}

// `compact`: legal pages, where the sections follow each other closely.
export default function Blocks({ blocks, locale, posts = [], compact = false }: { blocks: Block[]; locale: Locale; posts?: Post[]; compact?: boolean }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === 'image' || block.type === 'offer') return <FullWidth key={i} block={block} locale={locale} />
        if (block.type === 'faq' && !block.items?.length) return null
        const tone = defaultTone(block)
        return (
          <section key={i} className={toneClass[tone]}>
            <div className={`max-w-site mx-auto px-6 ${compact ? 'py-[18px] first:pt-[40px]' : 'py-[50px] md:py-[60px]'}`}>
              <BlockView block={block} locale={locale} tone={tone} posts={posts} small={compact} />
            </div>
          </section>
        )
      })}
    </>
  )
}
