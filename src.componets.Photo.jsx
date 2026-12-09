import { useState } from 'react'

// Photos live in src/assets/photos and are matched to slots by file name
// (e.g. hero.jpg, dry-cleaning.webp). A slot with no file renders a quiet tonal
// panel instead of a broken image, so the site is always presentable.
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,webp,png,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const bySlot = {}
for (const [path, url] of Object.entries(files)) {
  bySlot[path.split('/').pop().replace(/\.[^.]+$/, '')] = url
}

export default function Photo({ slot, alt, eager = false, className = '' }) {
  const src = bySlot[slot]
  const [loaded, setLoaded] = useState(false)

  if (!src) {
    return (
      <div className={`photo photo--empty ${className}`} aria-hidden="true" data-slot={slot}>
        {import.meta.env.DEV && <span className="photo__dev">Add src/assets/photos/{slot}.jpg</span>}
      </div>
    )
  }

  return (
    <div className={`photo ${loaded ? 'is-loaded' : ''} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          e.currentTarget.style.display = 'none'
        }}
      />
    </div>
  )
}
