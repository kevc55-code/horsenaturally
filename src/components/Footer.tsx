import Link from 'next/link'
import { DocumentIcon, FacebookIcon, MailIcon, PhoneIcon } from './Icons'
import { asset } from '@/lib/asset'
import { getDictionary } from '@/lib/dictionary'
import type { SiteSettings } from '@/lib/content'
import type { Locale } from '@/lib/i18n'

function ColumnHeading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-medium uppercase text-white mb-6">
      {icon}
      {children}
    </h2>
  )
}

// Green three-column footer as on horsenaturally.com: logo and address,
// legal pages, newsletter. Address, phone and links come from Réglages du site.
export default function Footer({ locale, settings }: { locale: Locale; settings: SiteSettings }) {
  const t = getDictionary(locale)
  const legal = [
    { href: `/${locale}/mentions-legales`, label: t.legalNotice },
    { href: `/${locale}/cgu`, label: t.terms },
    { href: `/${locale}/cookies`, label: t.cookies },
  ]
  // The newsletter sign-up page (Brevo) once it is set; until then an e-mail to the farm.
  const subscribeHref =
    settings.newsletterUrl ||
    (settings.email ? `mailto:${settings.email}?subject=${encodeURIComponent(t.newsletterMailSubject)}` : '')

  return (
    <footer className="bg-brand text-white" id="newsletter">
      <div className="max-w-site mx-auto px-6 pt-[50px] pb-[25px]">
        <div className="grid gap-10 md:grid-cols-3 md:gap-[5.5%]">
          <div className="text-sm font-bold leading-[1.9]">
            <Link href={`/${locale}`} className="inline-block bg-white mb-5" aria-label="Horse naturally">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(settings.logo || '/images/logo-horsenaturally.jpg')} alt="Horse naturally" className="h-[100px] w-auto" />
            </Link>
            {settings.address ? <p className="whitespace-pre-line">{settings.address}</p> : null}
            {settings.phone ? (
              <p>
                <a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-1.5 hover:underline">
                  <PhoneIcon /> {settings.phone}
                </a>
              </p>
            ) : null}
            {settings.email ? (
              <p>
                <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-1.5 hover:underline">
                  <MailIcon /> {settings.email}
                </a>
              </p>
            ) : null}
            {settings.facebook ? (
              <p>
                <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                  <FacebookIcon className="h-3.5 w-3.5" /> Facebook
                </a>
              </p>
            ) : null}
          </div>

          <div>
            <ColumnHeading icon={<DocumentIcon />}>{t.legalHeading}</ColumnHeading>
            <ul className="space-y-2 text-sm font-bold">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="underline underline-offset-2 hover:text-brand-darker">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading icon={<MailIcon className="h-5 w-5" />}>{t.newsletterHeading}</ColumnHeading>
            <p className="mb-4 text-sm font-bold">{t.newsletterText}</p>
            {subscribeHref ? (
              <a
                href={subscribeHref}
                {...(subscribeHref.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="block w-full bg-white px-4 py-2 text-center text-sm font-bold uppercase tracking-wide text-ink hover:bg-brand-light"
              >
                {t.subscribe}
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-10 border-t border-white/70 pt-5 text-center text-sm italic">
          Copyright &copy; {new Date().getFullYear()} – {t.copyright}
        </div>
      </div>
    </footer>
  )
}
