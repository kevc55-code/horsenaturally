'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Flag from './Flag'
import { getDictionary } from '@/lib/dictionary'
import { languageNames, locales, type Locale } from '@/lib/i18n'

// Flag + language name with a drop-down of the other languages, as on the
// original Horse naturally header. `compact` is the mobile version: three
// flag buttons side by side.
export default function LanguageSwitcher({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const pathname = usePathname()
  const others = locales.filter((l) => l !== locale)
  const hrefFor = (l: Locale) => pathname.replace(`/${locale}`, `/${l}`)

  if (compact) {
    return (
      <div className="flex items-center gap-1" aria-label={getDictionary(locale).language}>
        {locales.map((l) => (
          <Link
            key={l}
            href={hrefFor(l)}
            hrefLang={l}
            aria-label={languageNames[l]}
            aria-current={l === locale ? 'true' : undefined}
            className={`flex items-center gap-1 rounded px-1.5 py-1 text-xs font-semibold text-white ${
              l === locale ? 'bg-white/20' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Flag locale={l} />
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
    )
  }

  return (
    <div className="relative group">
      <button
        type="button"
        aria-haspopup="true"
        aria-label={`${getDictionary(locale).language} : ${languageNames[locale]}`}
        className="flex items-center gap-1.5 py-3 text-[15px] font-semibold tracking-[0.5px] text-white hover:opacity-80 transition-opacity"
      >
        <Flag locale={locale} />
        {languageNames[locale]}
        <svg viewBox="0 0 10 6" className="h-1.5 w-2.5 opacity-80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="m1 1 4 4 4-4" />
        </svg>
      </button>
      <div className="absolute left-0 top-full z-30 hidden min-w-[200px] border-t-[3px] border-white bg-brand py-3 shadow-[0_2px_5px_rgba(0,0,0,0.1)] group-hover:block group-focus-within:block">
        {others.map((l) => (
          <Link
            key={l}
            href={hrefFor(l)}
            hrefLang={l}
            className="flex items-center gap-2 px-5 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            <Flag locale={l} />
            {languageNames[l]}
          </Link>
        ))}
      </div>
    </div>
  )
}
