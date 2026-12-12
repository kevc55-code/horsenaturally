'use client'

import { useState } from 'react'
import { getDictionary } from '@/lib/dictionary'
import type { Locale } from '@/lib/i18n'
import { toEmbedUrl } from '@/lib/video'

// Nothing is loaded from YouTube/Vimeo until the visitor clicks play, so the
// page sets no third-party cookies and needs no consent banner.
export default function VideoEmbed({ label, url, locale }: { label: string; url?: string; locale: Locale }) {
  const t = getDictionary(locale)
  const [playing, setPlaying] = useState(false)
  const embed = toEmbedUrl(url)

  if (!embed) {
    return (
      <div className="aspect-video bg-brand-dark flex items-center justify-center text-white/60 text-sm text-center px-6">
        {label}
      </div>
    )
  }

  if (playing) {
    return (
      <div className="aspect-video overflow-hidden bg-black">
        <iframe
          src={embed}
          title={label}
          className="w-full h-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group w-full aspect-video bg-brand-dark flex flex-col items-center justify-center gap-4 text-white px-6"
    >
      <span className="h-16 w-16 rounded-full bg-brand group-hover:bg-brand-darker transition-colors flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-7 w-7 ml-1" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="text-sm md:text-base font-medium text-center">{label}</span>
      <span className="text-xs text-white/70 max-w-md text-center">{t.videoNotice}</span>
    </button>
  )
}
