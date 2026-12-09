import { Link } from 'react-router-dom'
import Wordmark from './Wordmark.jsx'
import { BIZ, DIRECTIONS_URL, HOURS_SUMMARY, NAV } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Wordmark light />
          <p>
            Dry cleaning, alterations and shoe repair at Palos Verdes Mall, serving Walnut Creek.
          </p>
        </div>

        <div>
          <h2 className="eyebrow eyebrow--light">Visit</h2>
          <address>
            {BIZ.street}
            <br />
            {BIZ.city}, {BIZ.region} {BIZ.zip}
          </address>
          <p className="site-footer__hours">{HOURS_SUMMARY}</p>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="link-line link-line--light">
            Get directions
          </a>
        </div>

        <div>
          <h2 className="eyebrow eyebrow--light">Call</h2>
          <a href={`tel:${BIZ.tel}`} className="site-footer__phone">
            {BIZ.phone}
          </a>
          <p className="site-footer__hours">Questions about an item? Call before you bring it in.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow eyebrow--light">Explore</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap site-footer__legal">
        <span>© {new Date().getFullYear()} {BIZ.name}</span>
        <span>Walnut Creek, California</span>
      </div>
    </footer>
  )
}
