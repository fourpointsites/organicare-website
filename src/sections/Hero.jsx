import { Link } from 'react-router-dom'
import Photo from '../components/Photo.jsx'
import Button from '../components/Button.jsx'
import { BIZ, HOURS_SUMMARY } from '../data/business.js'

export default function Hero() {
  return (
    <section className="hero">
      <Photo slot="hero" eager alt="Pressed jackets and shirts hanging in a quiet, well-lit garment-care shop" className="hero__photo" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="wrap hero__content">
        <p className="eyebrow eyebrow--light">Walnut Creek · Palos Verdes Mall</p>
        <h1>
          Exceptional care for <em>every</em> garment.
        </h1>
        <p className="hero__lead">
          From everyday essentials to the pieces you treasure most, OrganiCare provides thoughtful garment care with
          attention to every detail.
        </p>
        <div className="hero__actions">
          <Button to="/services" variant="light">
            Explore Our Services
          </Button>
          <Button to="/contact" variant="outline-light">
            Contact Us
          </Button>
        </div>
      </div>
      <div className="hero__strip">
        <div className="wrap hero__strip-inner">
          <span>{BIZ.street}, {BIZ.city}</span>
          <span>{HOURS_SUMMARY}</span>
          <Link to="/services#pickup" className="hero__strip-link">Free pickup &amp; delivery</Link>
          <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
        </div>
      </div>
    </section>
  )
}
