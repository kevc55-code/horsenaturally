import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import { asset } from '@/lib/asset'
import { getSettings } from '@/lib/content'
import { locales, type Locale } from '@/lib/i18n'
import { noIndex, SITE_NAME, SITE_URL, siteDescription } from '@/lib/metadata'
import '../globals.css'

// Fonts are stored in the repo (src/fonts, latin subset): Roboto for text,
// Poppins for headings, as on horsenaturally.com.
const roboto = localFont({
  src: [
    { path: '../../fonts/roboto-variable.woff2', weight: '100 900', style: 'normal' },
    { path: '../../fonts/roboto-italic-variable.woff2', weight: '100 900', style: 'italic' },
  ],
  variable: '--font-roboto',
  display: 'swap',
})

const poppins = localFont({
  src: [
    { path: '../../fonts/poppins-400.woff2', weight: '400', style: 'normal' },
    { path: '../../fonts/poppins-500.woff2', weight: '500', style: 'normal' },
    { path: '../../fonts/poppins-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
})

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return {
    metadataBase: new URL(`${SITE_URL}/`),
    title: { default: SITE_NAME, template: `%s - ${SITE_NAME}` },
    description: siteDescription[params.locale],
    icons: { icon: asset('/icon.png'), apple: asset('/icon.png') },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  }
}

// Each language is its own root layout so <html lang> matches the page.
export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: Locale } }) {
  const settings = getSettings()
  return (
    <html lang={params.locale}>
      <body className={`${roboto.variable} ${poppins.variable} font-sans antialiased bg-white text-ink`}>
        <Header
          locale={params.locale}
          logoSrc={settings.logo || '/images/logo-horsenaturally.jpg'}
          facebookUrl={settings.facebook || undefined}
        />
        <main>{children}</main>
        <Footer locale={params.locale} settings={settings} />
        <BackToTop />
      </body>
    </html>
  )
}
