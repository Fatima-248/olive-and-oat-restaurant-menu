import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export function SafeImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return (
    <div role="img" aria-label={alt} className={`grid place-items-center bg-sage ${className}`}>
      <ImageOff aria-hidden className="text-forest" />
    </div>
  )
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
