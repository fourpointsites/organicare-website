import { Link } from 'react-router-dom'

export default function Wordmark({ light = false }) {
  return (
    <Link to="/" className={`wordmark ${light ? 'wordmark--light' : ''}`} aria-label="OrganiCare Dry Cleaners, home">
      <span className="wordmark__name">
        Organi<em>Care</em>
      </span>
      <span className="wordmark__sub">Dry Cleaners · Walnut Creek</span>
    </Link>
  )
}
