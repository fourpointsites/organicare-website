import { Phone } from 'lucide-react'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import Photo from '../components/Photo.jsx'
import { BIZ } from '../data/business.js'

export default function ClosingCta() {
  return (
    <section className="cta">
      <Photo slot="cta" alt="Garments on hangers in soft window light" className="cta__photo" />
      <div className="cta__shade" aria-hidden="true" />
      <Reveal className="wrap cta__inner">
        <p className="eyebrow eyebrow--light">Let’s talk about your clothes</p>
        <h2>Bring it in, or give us a call.</h2>
        <p>
          Not sure whether something can be cleaned, altered or repaired? Describe it and the team will point you in the
          right direction.
        </p>
        <div className="cta__actions">
          <Button href={`tel:${BIZ.tel}`} variant="light" icon={<Phone size={16} strokeWidth={1.5} aria-hidden="true" />}>
            {BIZ.phone}
          </Button>
          <Button to="/contact" variant="outline-light">
            Contact Us
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
