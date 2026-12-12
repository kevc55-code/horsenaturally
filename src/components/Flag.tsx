import type { Locale } from '@/lib/i18n'

// Small inline flags: emoji flags don't render on Windows.
export default function Flag({ locale, className = 'h-[11px] w-4' }: { locale: Locale; className?: string }) {
  if (locale === 'fr') {
    return (
      <svg viewBox="0 0 3 2" className={className} aria-hidden="true">
        <path fill="#002654" d="M0 0h1v2H0z" />
        <path fill="#fff" d="M1 0h1v2H1z" />
        <path fill="#CE1126" d="M2 0h1v2H2z" />
      </svg>
    )
  }
  if (locale === 'de') {
    return (
      <svg viewBox="0 0 5 3" className={className} aria-hidden="true">
        <path fill="#000" d="M0 0h5v1H0z" />
        <path fill="#DD0000" d="M0 1h5v1H0z" />
        <path fill="#FFCE00" d="M0 2h5v1H0z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <clipPath id="flag-gb-clip">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path fill="#012169" d="M0 0v30h60V0z" />
      <path stroke="#fff" strokeWidth="6" d="m0 0 60 30m0-30L0 30" />
      <path stroke="#C8102E" strokeWidth="4" d="m0 0 60 30m0-30L0 30" clipPath="url(#flag-gb-clip)" />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#C8102E" strokeWidth="6" d="M30 0v30M0 15h60" />
    </svg>
  )
}
