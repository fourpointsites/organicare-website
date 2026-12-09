import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import { SERVICES } from '../data/services.js'

export default function ServicesIndex() {
  const [active, setActive] = useState(0)

  return (
    <section className="section svx">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Services</p>
          <h2>What we take care of</h2>
        </Reveal>

        <div className="svx__layout">
          <div className="svx__stage" aria-hidden="true">
            {SERVICES.map((s, i) => (
              <div key={s.slug} className={`svx__frame ${i === active ? 'is-active' : ''}`}>
                <Photo slot={s.slot} alt="" />
              </div>
            ))}
          </div>

          <ol className="svx__list">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <Link
                  to={`/services#${s.slug}`}
                  className={i === active ? 'is-active' : ''}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="svx__num">{s.num}</span>
                  <span className="svx__body">
                    <span className="svx__thumb">
                      <Photo slot={s.slot} alt={s.alt} />
                    </span>
                    <span className="svx__title">{s.title}</span>
                    <span className="svx__short">{s.short}</span>
                  </span>
                  <ArrowRight size={20} strokeWidth={1.25} aria-hidden="true" className="svx__arrow" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
