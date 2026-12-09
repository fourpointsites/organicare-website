import Seo from '../components/Seo.jsx'
import { PAGES } from '../data/seo.js'
import Hero from '../sections/Hero.jsx'
import Intro from '../sections/Intro.jsx'
import ServicesIndex from '../sections/ServicesIndex.jsx'
import WhyCare from '../sections/WhyCare.jsx'
import Visit from '../sections/Visit.jsx'
import ClosingCta from '../sections/ClosingCta.jsx'

export default function Home() {
  return (
    <>
      <Seo {...PAGES['/']} />
      <Hero />
      <Intro />
      <ServicesIndex />
      <WhyCare />
      <Visit />
      <ClosingCta />
    </>
  )
}
