import { MapPin, Phone } from 'lucide-react'
import Button from './Button.jsx'
import { BIZ, DIRECTIONS_URL, HOURS } from '../data/business.js'

export default function VisitPanel() {
  return (
    <div className="visit">
      <h3 className="visit__name">{BIZ.name}</h3>
      <address className="visit__address">
        {BIZ.street}
        <br />
        {BIZ.city}, {BIZ.region} {BIZ.zip}
      </address>

      <a href={`tel:${BIZ.tel}`} className="visit__phone">
        {BIZ.phone}
      </a>

      <table className="hours">
        <caption className="eyebrow">Hours</caption>
        <tbody>
          {HOURS.map(([day, time]) => (
            <tr key={day}>
              <th scope="row">{day}</th>
              <td>{time}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="visit__note">Holiday hours can differ. Call to confirm before you come in.</p>

      <div className="visit__actions">
        <Button href={`tel:${BIZ.tel}`} icon={<Phone size={16} strokeWidth={1.5} aria-hidden="true" />}>
          Call Now
        </Button>
        <Button
          href={DIRECTIONS_URL}
          variant="ghost"
          icon={<MapPin size={16} strokeWidth={1.5} aria-hidden="true" />}
        >
          Get Directions
        </Button>
      </div>
    </div>
  )
}
