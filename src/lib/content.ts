import fs from 'fs'
import path from 'path'
import type { Locale } from './i18n'

// Content lives in content/pages/*.json, content/posts/*.json (news) and
// content/settings.json,
// one section per language, edited with Pages CMS (see .pages.yml).
// Photos are set in the French section; German reuses them by position
// unless it has its own (see inheritImages).

export type Img = { src?: string; alt?: string; caption?: string }

export type Tone = 'white' | 'pale' | 'green' | 'sage' | 'olive'

type Common = { tone?: Tone }
type ButtonFields = { buttonLabel?: string; buttonHref?: string }

export type Block = Common &
  (
    | ({ type: 'text'; heading?: string; body?: string; align?: 'left' | 'center'; image?: Img } & ButtonFields)
    | ({ type: 'split'; heading?: string; body?: string; image?: Img; imageSide?: 'left' | 'right'; imageSize?: 'small' | 'medium' } & ButtonFields)
    | ({
        type: 'offer'
        anchor?: string
        heading: string
        subheading?: string
        facts?: string
        body?: string
        image?: Img
        photos?: Img[]
        imageSide?: 'left' | 'right'
      } & ButtonFields)
    | { type: 'image'; image?: Img }
    | { type: 'cards'; heading?: string; items: { title: string; body: string; image?: Img }[] }
    | { type: 'rows'; heading?: string; items: { title: string; body: string; image?: Img }[] }
    | { type: 'checklist'; heading?: string; points: string[]; resultsHeading?: string; results?: string[] }
    | { type: 'table'; heading?: string; columns: string[]; rows: { label: string; cells: string[] }[] }
    | { type: 'tiles'; heading?: string; variant?: 'team'; items: { text: string; image?: Img }[] }
    | { type: 'faq'; heading?: string; items: { question: string; answer: string }[] }
    | { type: 'testimonials'; heading?: string; items: { name: string; detail?: string; text: string; image?: Img }[] }
    | { type: 'gallery'; heading?: string; body?: string; photos?: Img[] }
    | ({ type: 'news'; heading?: string; body?: string } & ButtonFields)
    | {
        type: 'contact'
        items: { icon: 'phone' | 'email' | 'address'; title: string; body: string }[]
        mapEmbed?: string
        mapLink?: string
      }
    | { type: 'video'; heading?: string; url?: string }
  )

export type PageContent = {
  seo?: { title?: string; description?: string }
  // 'legal': large title, smaller section headings (legal notice, terms, cookies)
  layout?: 'legal'
  hero: { title: string; intro?: string; image?: Img; align?: 'left' | 'center'; tone?: Tone }
  // Home page only
  banner?: string
  headline?: string
  logos?: Img
  blocks: Block[]
  // Full-width photo above the footer
  bandImage?: Img
}

export type Post = {
  slug: string
  date: string
  title: string
  excerpt?: string
  image?: Img
  body?: string
  videosHeading?: string
  videos?: { url: string }[]
  buttonLabel?: string
  buttonHref?: string
}

export type SiteSettings = {
  logo?: string
  email?: string
  phone?: string
  address?: string
  facebook?: string
  newsletterUrl?: string
}

const CONTENT = path.join(process.cwd(), 'content')

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, 'utf-8')) as T
}

export function getSettings(): SiteSettings {
  try {
    return readJson<SiteSettings>(path.join(CONTENT, 'settings.json'))
  } catch {
    return {}
  }
}

// Pages that have their own address (/fr/<slug>/). pages/home.json is the home page.
export function getPageSlugs(): string[] {
  return fs
    .readdirSync(path.join(CONTENT, 'pages'))
    .filter((f) => f.endsWith('.json') && f !== 'home.json')
    .map((f) => f.replace(/\.json$/, ''))
}

export function getContent(locale: Locale, slug: string): PageContent {
  const data = readJson<Record<Locale, PageContent>>(path.join(CONTENT, 'pages', `${slug}.json`))
  const page = structuredClone(data[locale] ?? data.fr)
  if (locale !== 'fr') inheritImages(page, data.fr)
  return page
}

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(path.join(CONTENT, 'posts'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
}

export function getPost(locale: Locale, slug: string): Post {
  const data = readJson<Record<Locale, Omit<Post, 'slug'>>>(path.join(CONTENT, 'posts', `${slug}.json`))
  const post = structuredClone(data[locale] ?? data.fr)
  if (locale !== 'fr') {
    const fr = data.fr
    if (!post.image?.src && fr.image?.src) post.image = { ...fr.image, ...post.image, src: fr.image.src }
    if (!post.videos?.length && fr.videos?.length) post.videos = fr.videos
  }
  return { slug, ...post }
}

// Newest first.
export function getPosts(locale: Locale): Post[] {
  return getPostSlugs()
    .map((s) => getPost(locale, s))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

// Copy French photos into another language where it has none of its own:
// same block, same position. Lists of different lengths keep their own photos.
function mergeImg(own: Img | undefined, fr: Img | undefined): Img | undefined {
  if (own?.src || !fr?.src) return own
  return { ...fr, ...own, src: fr.src, alt: own?.alt || fr.alt }
}

type WithImages = { image?: Img; photos?: Img[]; items?: unknown[] }

function inheritInto(target: WithImages, source: WithImages) {
  if ('image' in source || 'image' in target) target.image = mergeImg(target.image, source.image)
  if (!target.photos?.length && source.photos?.length) target.photos = source.photos
  if (Array.isArray(target.items) && Array.isArray(source.items) && target.items.length === source.items.length) {
    target.items.forEach((item, i) => {
      if (item && typeof item === 'object') inheritInto(item as WithImages, source.items![i] as WithImages)
    })
  }
}

function inheritImages(target: PageContent, source: PageContent) {
  target.hero.image = mergeImg(target.hero.image, source.hero.image)
  target.logos = mergeImg(target.logos, source.logos)
  target.bandImage = mergeImg(target.bandImage, source.bandImage)
  target.blocks.forEach((block, i) => {
    const src = source.blocks[i]
    if (src && src.type === block.type) inheritInto(block as WithImages, src as WithImages)
  })
}
