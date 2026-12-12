import { asset } from '@/lib/asset'
import { Inline } from '@/lib/markdown'
import type { Img, Tone } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import { toneClass } from './tones'

// Inner-page header as on the original: a full-width photo banner, then the
// page title in the 1080px column, with an optional larger lead line.
export default function PageHero({
  title,
  intro,
  image,
  align = 'left',
  tone = 'white',
  large = false,
  locale,
}: {
  title: string
  intro?: string
  image?: Img
  align?: 'left' | 'center'
  tone?: Tone
  large?: boolean
  locale: Locale
}) {
  return (
    <>
      {image?.src ? (
        // Full width at the photo's own proportions, as on the original.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(image.src)} alt={image.alt || ''} className="block w-full h-auto bg-brand-light" />
      ) : null}
      <div className={toneClass[tone || 'white']}>
        <div className={`max-w-site mx-auto px-6 pt-[50px] ${align === 'center' ? 'text-center' : ''}`}>
          <h1 className={`${large ? 'text-[34px] md:text-[48px]' : 'text-[28px] md:text-[36px]'} leading-tight pb-2.5`}>{title}</h1>
          {intro ? (
            <p className="mt-4 font-heading text-lg leading-relaxed">
              <Inline text={intro} locale={locale} />
            </p>
          ) : null}
        </div>
      </div>
    </>
  )
}
