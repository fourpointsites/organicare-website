import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { MAP_EMBED_URL, MAP_VIEW_URL } from '../data/business.js'

// Click-to-load so the third-party map doesn't slow the first paint.
export default function MapEmbed() {
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)

  if (!active) {
    return (
      <div className="map map--idle">
        <MapPin size={28} strokeWidth={1.2} aria-hidden="true" />
        <p>1545 Palos Verdes Mall</p>
        <div className="map__actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setActive(true)}>
            <span>Load interactive map</span>
          </button>
          <a className="link-line" href={MAP_VIEW_URL} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={`map ${ready ? 'is-ready' : ''}`}>
      {!ready && <p className="map__loading">Loading map…</p>}
      <iframe
        title="Map showing OrganiCare Dry Cleaners at 1545 Palos Verdes Mall, Walnut Creek"
        src={MAP_EMBED_URL}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        onLoad={() => setReady(true)}
      />
    </div>
  )
}
