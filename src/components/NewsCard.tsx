import Link from 'next/link'
import SmartImage from './SmartImage'
import { getDictionary } from '@/lib/dictionary'
import type { Post } from '@/lib/content'
import type { Locale } from '@/lib/i18n'

function excerpt(text = '', max = 230) {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*#]/g, '').replace(/\s+/g, ' ').trim()
  return plain.length <= max ? plain : plain.slice(0, plain.lastIndexOf(' ', max)) + '…'
}

// One news item in a grid: photo, title, first lines, "read more".
export default function NewsCard({ post, locale, onDark = false }: { post: Post; locale: Locale; onDark?: boolean }) {
  const t = getDictionary(locale)
  const href = `/${locale}/actualites/${post.slug}`
  return (
    <article className={onDark ? 'text-white' : ''}>
      <Link href={href} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <SmartImage image={post.image} ratio="313/270" imgClassName="transition-transform duration-300 hover:scale-105" />
      </Link>
      <h3 className="mt-4 text-lg leading-snug">
        <Link href={href} className={`hover:underline ${onDark ? 'text-white' : 'text-ink'}`}>
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed">{excerpt(post.excerpt || post.body)}</p>
      <Link href={href} className={`mt-2 inline-block text-sm font-bold underline underline-offset-2 ${onDark ? 'text-white' : 'text-brand-darker'}`}>
        {t.readMore}
      </Link>
    </article>
  )
}
