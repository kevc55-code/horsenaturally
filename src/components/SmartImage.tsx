import { asset } from '@/lib/asset'
import type { Img } from '@/lib/content'

// A photo from the CMS, or a pale placeholder while none is set.
export default function SmartImage({
  image,
  ratio,
  className = '',
  imgClassName = '',
}: {
  image?: Img
  ratio?: string
  className?: string
  imgClassName?: string
}) {
  if (!image?.src) {
    return <div style={ratio ? { aspectRatio: ratio } : undefined} className={`bg-brand-light ${className}`} aria-hidden="true" />
  }
  return (
    <figure className={className}>
      <div style={ratio ? { aspectRatio: ratio } : undefined} className="w-full h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(image.src)} alt={image.alt || ''} loading="lazy" className={`w-full h-full object-cover ${imgClassName}`} />
      </div>
      {image.caption ? <figcaption className="mt-2 text-sm italic">{image.caption}</figcaption> : null}
    </figure>
  )
}
