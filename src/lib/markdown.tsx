import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { asset } from './asset'
import type { Locale } from './i18n'

// The light formatting editors type in Pages CMS:
//   blank line     new paragraph          - item     bullet point
//   line break     kept as a line break   ### Title  small heading
//   **bold**   *italic*   [text](address)
// Addresses starting with / are pages of this site, written without the
// language (/contact); the current language is added here.

function href(locale: Locale, url: string) {
  if (/^\/(images|videos)\//.test(url)) return { href: asset(url), internal: false }
  if (url.startsWith('/')) return { href: `/${locale}${url === '/' ? '' : url}`, internal: true }
  return { href: url, internal: false }
}

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([\s\S]+?)\*\*|\*([^*\n]+?)\*/

function inline(text: string, locale: Locale, key = 'i'): ReactNode[] {
  const out: ReactNode[] = []
  let rest = text
  let n = 0
  while (rest) {
    const m = rest.match(TOKEN)
    if (!m || m.index === undefined) {
      out.push(rest)
      break
    }
    if (m.index > 0) out.push(rest.slice(0, m.index))
    const k = `${key}-${n++}`
    if (m[1] !== undefined) {
      const { href: h, internal } = href(locale, m[2])
      const children = inline(m[1], locale, k)
      if (internal) out.push(<Link key={k} href={h}>{children}</Link>)
      else if (h.startsWith('#') || h.startsWith('mailto:') || h.startsWith('tel:')) out.push(<a key={k} href={h}>{children}</a>)
      else out.push(<a key={k} href={h} target="_blank" rel="noopener noreferrer">{children}</a>)
    } else if (m[3] !== undefined) {
      out.push(<strong key={k}>{inline(m[3], locale, k)}</strong>)
    } else {
      out.push(<em key={k}>{inline(m[4], locale, k)}</em>)
    }
    rest = rest.slice(m.index + m[0].length)
  }
  return out
}

function lines(text: string, locale: Locale, key: string) {
  return text.split('\n').map((line, i, all) => (
    <Fragment key={`${key}-${i}`}>
      {inline(line, locale, `${key}-${i}`)}
      {i < all.length - 1 ? <br /> : null}
    </Fragment>
  ))
}

export function Inline({ text, locale }: { text?: string; locale: Locale }) {
  if (!text) return null
  return <>{lines(text.trim(), locale, 'l')}</>
}

export function Markdown({ text, locale, className = '' }: { text?: string; locale: Locale; className?: string }) {
  if (!text?.trim()) return null
  const out: ReactNode[] = []
  text
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n\s*\n/)
    .forEach((para, pi) => {
      let list: string[] = []
      let plain: string[] = []
      const flushList = () => {
        if (!list.length) return
        const k = `ul-${pi}-${out.length}`
        out.push(
          <ul key={k}>
            {list.map((item, li) => (
              <li key={li}>{inline(item, locale, `${k}-${li}`)}</li>
            ))}
          </ul>,
        )
        list = []
      }
      const flushPlain = () => {
        if (!plain.length) return
        const k = `p-${pi}-${out.length}`
        out.push(<p key={k}>{lines(plain.join('\n'), locale, k)}</p>)
        plain = []
      }
      for (const line of para.split('\n')) {
        const heading = line.match(/^#{2,4}\s+(.*)$/)
        if (heading) {
          flushList()
          flushPlain()
          const k = `h-${pi}-${out.length}`
          out.push(<h3 key={k}>{inline(heading[1], locale, k)}</h3>)
        } else if (/^\s*[-•]\s+/.test(line)) {
          flushPlain()
          list.push(line.replace(/^\s*[-•]\s+/, ''))
        } else {
          flushList()
          plain.push(line)
        }
      }
      flushList()
      flushPlain()
    })
  return <div className={`prose-body ${className}`}>{out}</div>
}
