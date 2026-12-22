import { useState } from 'react'

export default function SafeImage({ src, alt, className = '', fallbackClassName = '' }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-academic-navy to-academic-blue flex items-center justify-center ${fallbackClassName || className}`}
      >
        <span className="text-academic-amber font-heading text-sm font-bold tracking-wide text-center px-4">{alt}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
}
