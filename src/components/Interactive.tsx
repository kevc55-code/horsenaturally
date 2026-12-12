'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { asset } from '@/lib/asset'
import type { Img } from '@/lib/content'

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={dir === 'left' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
    </svg>
  )
}

// One photo at a time, with arrows and dots (the Rütle boarding photos).
export function PhotoCarousel({ photos, labels }: { photos: Img[]; labels: { previous: string; next: string } }) {
  const [i, setI] = useState(0)
  const n = photos.length
  if (!n) return null
  const go = (d: number) => setI((v) => (v + d + n) % n)
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden bg-brand-light">
      {photos.map((p, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={p.src}
          src={asset(p.src)}
          alt={p.alt || ''}
          loading={k === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${k === i ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      {n > 1 ? (
        <>
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-ink hover:bg-white">
            <Arrow dir="left" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-ink hover:bg-white">
            <Arrow dir="right" />
          </button>
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
            {photos.map((p, k) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setI(k)}
                aria-label={`${k + 1} / ${n}`}
                className={`h-2.5 w-2.5 rounded-full ${k === i ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}

// Photo grid; a click opens the photo full screen, with arrows and Esc to close.
export function Gallery({ photos, labels }: { photos: Img[]; labels: { previous: string; next: string; close: string } }) {
  const [open, setOpen] = useState<number | null>(null)
  const n = photos.length
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowLeft') setOpen((v) => (v === null ? v : (v - 1 + n) % n))
      if (e.key === 'ArrowRight') setOpen((v) => (v === null ? v : (v + 1) % n))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, n])
  return (
    <>
      <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4">
        {photos.map((p, k) => (
          <button key={`${p.src}-${k}`} type="button" onClick={() => setOpen(k)} className="block aspect-[4/3] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(p.src)} alt={p.alt || ''} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
          </button>
        ))}
      </div>
      {open !== null ? (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setOpen(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(photos[open].src)} alt={photos[open].alt || ''} className="max-h-[88vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" aria-label={labels.close} onClick={() => setOpen(null)} className="absolute right-4 top-4 text-3xl leading-none text-white">
            ×
          </button>
          {n > 1 ? (
            <>
              <button type="button" aria-label={labels.previous} onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n) }} className="absolute left-3 top-1/2 -translate-y-1/2 p-3 text-white">
                <Arrow dir="left" />
              </button>
              <button type="button" aria-label={labels.next} onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n) }} className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-white">
                <Arrow dir="right" />
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  )
}

// Google Maps loads only after a click, so the page sets no Google cookies by itself.
export function MapEmbed({ src, title, label, notice }: { src: string; title: string; label: string; notice: string }) {
  const [show, setShow] = useState(false)
  if (show) {
    return <iframe src={src} title={title} className="h-[450px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  }
  return (
    <button type="button" onClick={() => setShow(true)} className="flex h-[450px] w-full flex-col items-center justify-center gap-3 bg-brand-light px-6 text-center hover:bg-brand-pale">
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-brand-darker" fill="currentColor" aria-hidden="true">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
      <span className="rounded-[20px] bg-brand-darker px-4 py-1.5 font-bold text-white">{label}</span>
      <span className="max-w-md text-sm">{notice}</span>
    </button>
  )
}

// A review card: short version with "read more", full text in a pop-up.
export function ReadMore({ short, full, more, close, needed }: { short: ReactNode; full: ReactNode; more: string; close: string; needed: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      {short}
      {needed ? (
        <button type="button" onClick={() => ref.current?.showModal()} className="mt-2 text-sm font-bold text-brand-darker underline underline-offset-2">
          {more}
        </button>
      ) : null}
      <dialog ref={ref} className="max-w-xl rounded-[10px] p-0 backdrop:bg-black/60" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="relative p-8">
          <button type="button" onClick={() => ref.current?.close()} aria-label={close} className="absolute right-4 top-3 text-2xl leading-none">
            ×
          </button>
          {full}
        </div>
      </dialog>
    </>
  )
}

// Horizontal row of cards with arrows (reviews), three at a time on wide screens.
export function CardRow({ children, labels, onDark = false }: { children: ReactNode[]; labels: { previous: string; next: string }; onDark?: boolean }) {
  const btn = `rounded-full p-2 ${onDark ? 'bg-white text-brand-darker hover:bg-brand-light' : 'bg-brand-darker text-white hover:bg-brand-dark'}`
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth, behavior: 'smooth' })
  return (
    <div className="relative">
      <div ref={ref} className="flex snap-x snap-mandatory gap-[30px] overflow-x-auto px-1 pb-6 pt-1 [scrollbar-width:none]">
        {children.map((c, i) => (
          <div key={i} className="w-full shrink-0 snap-start sm:w-[calc(50%-15px)] lg:w-[calc((100%-60px)/3)]">
            {c}
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={() => scroll(-1)} aria-label={labels.previous} className={btn}>
          <Arrow dir="left" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={labels.next} className={btn}>
          <Arrow dir="right" />
        </button>
      </div>
    </div>
  )
}
