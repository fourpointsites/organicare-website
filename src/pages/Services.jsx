import { Phone } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import Photo from '../components/Photo.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { PAGES } from '../data/seo.js'
import { PICKUP, SERVICES } from '../data/services.js'
import { BIZ } from '../data/business.js'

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

        <section className="svc-pickup">
          <Reveal className="wrap svc-pickup__inner">
            <div>
              <p className="eyebrow eyebrow--light">Convenience</p>
              <h2>{PICKUP.title}</h2>
              <p>{PICKUP.text}</p>
            </div>
            <Button href={`tel:${BIZ.tel}`} variant="light" icon={<Phone size={16} strokeWidth={1.5} aria-hidden="true" />}>
              {BIZ.phone}
            </Button>
          </Reveal>
        </section>
      </div>
    </>
  )
}
