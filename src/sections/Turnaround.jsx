import { Clock } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { BIZ, TURNAROUND } from '../data/business.js'

export const FALLBACK = 'Ask for a ready time when you drop off'

const ITEMS = [
  ['dry-cleaning', 'Dry cleaning'],
  ['alterations', 'Alterations'],
  ['shoe-repair', 'Shoe repair'],
]

export default function Turnaround() {
  const confirmed = ITEMS.some(([k]) => TURNAROUND[k])
  return (
    <section className="section tat">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Turnaround</p>
          <h2>How long it takes</h2>
        </Reveal>

        <ul className="tat__grid">
          {ITEMS.map(([key, label], i) => (
            <Reveal as="li" key={key} delay={i * 70}>
              <Clock size={20} strokeWidth={1.25} aria-hidden="true" />
              <h3>{label}</h3>
              <p className={TURNAROUND[key] ? 'tat__time' : 'tat__time tat__time--ask'}>{TURNAROUND[key] || FALLBACK}</p>
            </Reveal>
          ))}
        </ul>

        {TURNAROUND.rush && <p className="tat__rush">{TURNAROUND.rush}</p>}
        <p className="tat__note">
          {confirmed
            ? 'Times can vary by garment. Ask the team when you drop off.'
            : <>Times depend on the garment, so the shop gives you a ready time at drop-off. For current turnaround, call <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>.</>}
        </p>
      </div>
    </section>
  )
}
