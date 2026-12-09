import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import { Link } from 'react-router-dom'

export default function Intro() {
  return (
    <section className="section intro">
      <div className="wrap intro__grid">
        <Reveal className="intro__text">
          <p className="eyebrow">Your neighborhood garment-care shop</p>
          <p className="intro__pull">
            Clothes are worn, folded, packed and lived in. We think they deserve someone who looks closely.
          </p>
          <p>
            OrganiCare is a local dry cleaner at Palos Verdes Mall in Walnut Creek. Bring in a work suit, a favorite
            dress, a pair of shoes that has more miles in it, or a hem that needs taking up, and the team will look at
            what you have and tell you plainly what can be done.
          </p>
          <p>
            Dry cleaning, alterations and shoe repair are under one roof, so a single trip can take care of most of what
            a wardrobe asks for.
          </p>
          <Link to="/about" className="link-line">
            About OrganiCare
          </Link>
        </Reveal>
        <Reveal className="intro__photo" delay={120}>
          <Photo slot="intro" alt="Hands smoothing a folded linen shirt on a worktable" />
        </Reveal>
      </div>
    </section>
  )
}
