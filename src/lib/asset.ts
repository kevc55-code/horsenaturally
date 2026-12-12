// The preview is published under a sub-folder (kevc55-code.github.io/horsenaturally),
// the final site at the domain root. Links made with next/link get that prefix
// automatically; plain file addresses (photos, videos, icon) go through here.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export function asset(src?: string): string {
  if (!src) return ''
  return src.startsWith('/') && !src.startsWith('//') ? `${basePath}${src}` : src
}
