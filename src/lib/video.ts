// Turns a pasted YouTube/Vimeo link into a privacy-friendly embed address.
// Anything else (a file in public/videos) is played by the browser itself.
export function toEmbedUrl(url?: string): string | null {
  if (!url) return null
  const trimmed = url.trim()
  const youtube = trimmed.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`
  const vimeo = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1`
  return null
}
