import { Clock, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import Photo from '../components/Photo.jsx'
import Button from '../components/Button.jsx'
import PickupDelivery from '../components/PickupDelivery.jsx'
import { FALLBACK } from '../sections/Turnaround.jsx'
import Reveal from '../components/Reveal.jsx'
import { PAGES } from '../data/seo.js'
import { SERVICES } from '../data/services.js'
import { TURNAROUND } from '../data/business.js'

const PICKUP_SLUGS = ['dry-cleaning', 'alterations']

export default function Services() {
  return (
    <>
      <Seo {...PAGES['/services']} />
      <PageHero eyebrow="Services" title="Care for what you wear, and what you walk in.">
        Dry cleaning, alterations, shoe repair and careful attention to stains. Here is what each service is for and what
        to bring.
      </PageHero>

      <div className="svc-page">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className={`svc ${i % 2 ? 'svc--flip' : ''}`}>
            <div className="wrap svc__grid">
              <Reveal className="svc__photo">
                <Photo slot={s.slot} alt={s.alt} />
              </Reveal>
              <Reveal className="svc__text" delay={100}>
                <p className="svc__num">{s.num}</p>
                <h2>{s.title}</h2>
                <p className="svc__lead">{s.lead}</p>

                {s.slug in TURNAROUND && (
                  <div className="svc__facts">
                    <p className="svc__time">
                      <Clock size={18} strokeWidth={1.4} aria-hidden="true" />
                      <strong>Turnaround</strong>
                      <span className={TURNAROUND[s.slug] ? '' : 'is-ask'}>{TURNAROUND[s.slug] || FALLBACK}</span>
                    </p>
                    {PICKUP_SLUGS.includes(s.slug) && (
                      <p className="svc__time">
                        <Truck size={18} strokeWidth={1.4} aria-hidden="true" />
                        <strong>Pickup &amp; delivery</strong>
                        <span>
                          Free. <Link to="/services#pickup">See how it works</Link>
                        </span>
                      </p>
                    )}
                  </div>
                )}

                <div className="svc__cols">
                  <div>
                    <h3 className="eyebrow">Useful for</h3>
                    <ul>
                      {s.useful.map((u) => (
                        <li key={u}>{u}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="eyebrow">Commonly brought in</h3>
                    <ul>
                      {s.items.map((u) => (
                        <li key={u}>{u}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="svc__note">{s.note}</p>
                <Button to={`/contact?service=${encodeURIComponent(s.option)}`}>Ask about this service</Button>
              </Reveal>
            </div>
          </section>
        ))}

        <PickupDelivery />
      </div>
    </>
  )
}
