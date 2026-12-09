import Seo from '../components/Seo.jsx'
import Button from '../components/Button.jsx'
import { NOT_FOUND } from '../data/seo.js'

export default function NotFound() {
  return (
    <section className="section notfound">
      <Seo {...NOT_FOUND} noindex />
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>That page isn’t here.</h1>
        <p>The link may be old or mistyped. These will get you back on track.</p>
        <div className="notfound__actions">
          <Button to="/">Home</Button>
          <Button to="/services" variant="ghost">
            Services
          </Button>
        </div>
      </div>
    </section>
  )
}
