import About from '../components/About'
import Certificates from '../components/Certificates'
import Hero from '../components/Hero'
import Interlude from '../components/Interlude'
import Journey from '../components/Journey'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import { Dawn, Dusk } from '../components/Transitions'

/**
 * BEYOND THE CIRCLE · Eclipse — one light cycle:
 * night (hero) → dawn → day (about, cycles, skills, journey) → dusk → night (projects, interlude) → corona (footer)
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Dawn />
      <About />
      <Certificates />
      <Skills />
      <Journey />
      <Dusk />
      <Projects />
      <Interlude />
    </main>
  )
}
