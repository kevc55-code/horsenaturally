import type { Tone } from '@/lib/content'

// Section backgrounds used on the original site.
export const toneClass: Record<Tone, string> = {
  white: 'bg-white',
  pale: 'bg-brand-light', // #D8E2C1
  sage: 'bg-brand-sage', // #AABC81
  green: 'bg-brand on-dark', // #82A731
  olive: 'bg-brand-dark on-dark', // #5A663D
}

export const isDark = (tone: Tone) => tone === 'green' || tone === 'olive'
