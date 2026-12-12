'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { getDictionary } from '@/lib/dictionary'
import { locales, type Locale } from '@/lib/i18n'

// Round "back to top" button in the bottom-right corner, shown once the
// visitor has scrolled down, as on the original site.
export default function BackToTop() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const locale = (locales.find((l) => pathname.startsWith(`/${l}`)) ?? 'fr') as Locale

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={getDictionary(locale).backToTop}
      className="fixed bottom-5 right-5 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-brand-darker shadow-md hover:bg-white"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="m6 12 6-6 6 6M6 19l6-6 6 6" />
      </svg>
    </button>
  )
}
