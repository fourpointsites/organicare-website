import { Phone, MessageSquare } from 'lucide-react'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'
import { BIZ, PICKUP_DELIVERY } from '../data/business.js'

const STEPS = [
  ['Call or send a message', 'Tell us what you need cleaned or altered, and where you are.'],
  ['Check your address, pick a time', 'Confirm that pickup reaches you and choose a time that suits.'],
  ['Clean clothes come back to you', 'Your finished garments are delivered, so you never make the trip.'],
]

export default function PickupDelivery({ id = 'pickup' }) {
  const { area, days, schedule, minimum } = PICKUP_DELIVERY
  const rows = [
    ['Covers', 'Dry cleaning and alterations'],
    ['Cost', 'Free pickup and delivery'],
    ['Where', area || 'Call to check your address'],
    ['When', [days, schedule].filter(Boolean).join(' · ') || 'Call to set a time'],
    minimum ? ['Minimum', minimum] : null,
  ].filter(Boolean)

  return (
    <section id={id} className="section pd">
      <div className="wrap pd__grid">
        <Reveal className="pd__lead">
          <p className="eyebrow">Pickup &amp; delivery</p>
          <h2>
            Free pickup &amp; delivery, <em>for dry cleaning and alterations.</em>
          </h2>
          <p>
            OrganiCare offers free pickup and delivery. Coverage and scheduling are set by the shop, so call and give
            them your address to see if it reaches you.
          </p>
          <div className="pd__actions">
            <Button href={`tel:${BIZ.tel}`} icon={<Phone size={16} strokeWidth={1.5} aria-hidden="true" />}>
              {BIZ.phone}
            </Button>
            <Button
              to={`/contact?service=${encodeURIComponent('Pickup & delivery')}`}
              variant="ghost"
              icon={<MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />}
            >
              Ask about pickup
            </Button>
          </div>
        </Reveal>

        <div className="pd__body">
          <ol className="pd__steps">
            {STEPS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 70}>
                <span className="pd__n">{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal as="dl" className="pd__facts" delay={120}>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
