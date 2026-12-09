import Reveal from '../components/Reveal.jsx'
import Photo from '../components/Photo.jsx'

const POINTS = [
  {
    t: 'Attention to detail',
    d: 'Collars, cuffs, linings, buttons, a small spot you almost missed. Garments are made of details, and the details are where care shows.',
  },
  {
    t: 'Convenient, local service',
    d: 'One stop at Palos Verdes Mall for cleaning, alterations and shoe repair. OrganiCare also lists free pickup and delivery for dry cleaning and alterations; call to ask whether it reaches you.',
  },
  {
    t: 'Presented the way it should be',
    d: 'A garment should come back looking like itself: pressed, finished and ready to wear or hang.',
  },
  {
    t: 'Different clothes, different needs',
    d: 'Wool, silk, cotton and tailored construction all behave differently. The right approach starts with knowing what you are holding.',
  },
  {
    t: 'A real conversation',
    d: 'Tell us what the stain is, how old it is, what you’ve already tried. Straight answers beat promises.',
  },
]

export default function WhyCare() {
  return (
    <section className="section why">
      <div className="wrap why__grid">
        <Reveal className="why__lead">
          <p className="eyebrow eyebrow--light">Why garment care matters</p>
          <h2>Good clothes last longer when someone looks after them.</h2>
          <p>
            Every wash, wear and trip in a closet takes something from a garment. Proper care slows that down, keeps the
            fit and finish you chose it for, and means you replace less.
          </p>
          <div className="why__photo">
            <Photo slot="fabric" alt="Close-up of woven wool fabric texture" />
          </div>
        </Reveal>

        <ol className="why__list">
          {POINTS.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 60}>
              <span className="why__n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
