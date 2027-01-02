import { useEffect } from 'react'

import { Container } from './components/Container'
import { SharkBackground } from './components/SharkBackground'
import { SharkCursor } from './components/SharkCursor'
import { findEvent } from './events'
import { Link, usePathname } from './lib/router'
import { EventPage } from './pages/EventPage'
import { Events } from './pages/Events'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Identity } from './sections/Identity'
import { LogoCloud } from './sections/LogoCloud'
import { Nav } from './sections/Nav'
import { QuickLinks } from './sections/QuickLinks'
import { Rentals } from './sections/Rentals'

function Home() {
  return (
    <main>
      <Hero />
      <QuickLinks />
      <LogoCloud />
      <Identity />
      <Rentals />
    </main>
  )
}

function NotFound() {
  return (
    <main className="pt-[72px]">
      <Container className="flex min-h-[60svh] flex-col items-center justify-center py-20 text-center sm:py-28">
        <p className="text-[15px] text-muted">404</p>
        <h1 className="mt-5 font-display text-[clamp(40px,6vw,76px)] leading-[1.02] tracking-[-0.03em]">
          This page does not exist.
        </h1>
        <p className="mt-5 text-[17px] text-muted">Check the link, or go back to the home page.</p>
        <Link to="/" className="btn btn-primary mt-10">
          Go to home
        </Link>
      </Container>
    </main>
  )
}

export function App() {
  const pathname = usePathname()
  const path = pathname.replace(/\/+$/, '') || '/'

  let page = <NotFound />
  let title = 'NSG · Nixor Student Government'

  if (path === '/') {
    page = <Home />
  } else if (path === '/events') {
    page = <Events />
    title = 'Events · NSG'
  } else if (path.startsWith('/events/')) {
    const event = findEvent(decodeURIComponent(path.slice('/events/'.length)))
    if (event) {
      page = <EventPage event={event} />
      title = `${event.name} · NSG Events`
    }
  }

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SharkCursor />
      <SharkBackground />
      <Nav />
      <div id="main" tabIndex={-1} className="relative z-10">
        {page}
        <Footer />
      </div>
    </>
  )
}
