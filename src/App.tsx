import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Identity } from './sections/Identity'
import { LogoCloud } from './sections/LogoCloud'
import { Nav } from './sections/Nav'
import { Rentals } from './sections/Rentals'
import { Team } from './sections/Team'

// A short brand stack, not a sales page. Remove or reorder lines freely;
// copy for each section lives in src/content.ts.
export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoCloud />
        <Identity />
        <Team />
        <Rentals />
      </main>
      <Footer />
    </>
  )
}
