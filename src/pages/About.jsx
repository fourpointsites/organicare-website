import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { PAGES } from '../data/seo.js'

const PRINCIPLES = [
  ['Look first', 'Before anything is cleaned or altered, it should be looked at: the fabric, the construction, the spot, the wear.'],
  ['Match the care to the garment', 'A silk blouse, a wool coat and a pair of leather shoes are not the same job. The method should fit the piece.'],
  ['Say it plainly', 'If something can’t be fully restored, you should hear that up front, not find out at the counter.'],
  ['Stay close to home', 'Palos Verdes Mall is part of Walnut Creek’s everyday routine. Good service here means being easy to reach and easy to talk to.'],
]

export default function About() {
  return (
    <>
      <Seo {...PAGES['/about']} />
      <PageHero eyebrow="About" title="Garment care, done with attention.">
        A local shop at Palos Verdes Mall, caring for the clothes and shoes people in Walnut Creek rely on every day.
      </PageHero>

      <section className="section about">
        <div className="wrap about__grid">
          <Reveal className="about__photo">
            <Photo slot="about" alt="Pressed shirts and a tailored jacket on a rail" />
          </Reveal>
          <Reveal className="about__text" delay={100}>
            <h2>Clothes carry a lot.</h2>
            <p>
              A suit that gets you through an interview. A dress from a wedding. The shoes you’ve resoled twice because
              they’re simply the most comfortable pair you own. Garments pick up meaning, and they also pick up wear.
            </p>
            <p>
              OrganiCare exists to look after both. The shop offers dry cleaning, sewing and alterations, and shoe
              repair, and describes its cleaning as eco-green. It also lists free pickup and delivery for dry cleaning and
              alterations, which is worth asking about if getting to Palos Verdes Mall is a stretch in your week.
            </p>
            <p>
              Proper garment care is mostly unglamorous: noticing the thing on the cuff, choosing the right approach for
              the fabric, pressing it so it hangs right. When it’s done well, you simply put the clothes on and get on
              with your day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section principles">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">How we think about it</p>
            <h2>Four simple ideas</h2>
          </Reveal>
          <ol className="principles__list">
            {PRINCIPLES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 60}>
                <span className="principles__n">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-cta">
        <Reveal className="wrap about-cta__inner">
          <h2>Have something in mind?</h2>
          <p>Stop by, call, or send a message and describe what you’d like looked after.</p>
          <div className="about-cta__actions">
            <Button to="/services">See services</Button>
            <Button to="/contact" variant="ghost">
              Contact us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
