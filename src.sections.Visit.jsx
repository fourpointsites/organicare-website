import Reveal from '../components/Reveal.jsx'
import VisitPanel from '../components/VisitPanel.jsx'
import MapEmbed from '../components/MapEmbed.jsx'

export default function Visit() {
  return (
    <section className="section visit-section">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Find us</p>
          <h2>At Palos Verdes Mall, Walnut Creek</h2>
        </Reveal>
        <div className="visit-section__grid">
          <Reveal>
            <VisitPanel />
          </Reveal>
          <Reveal delay={100}>
            <MapEmbed />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
