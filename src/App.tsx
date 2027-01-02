import { useEffect } from 'react'

import { Container } from './components/Container'
import { ScrollMotion } from './components/ScrollMotion'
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
      <ScrollMotion />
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
    <main className="pt-[73px]">
      <Container className="flex min-h-[60svh] flex-col items-center justify-center py-16 text-center sm:py-24">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">404</p>
        <h1 className="mt-4 font-display text-[clamp(40px,6vw,64px)] leading-[1.0] tracking-[-0.03em]">This page does not exist.</h1>
        <p className="mt-4 text-[16px] text-muted">Check the link, or go back to the home page.</p>
        <Link
          to="/"
          className="mt-8 inline-flex h-12 items-center rounded-[10px] bg-accent px-6 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#a62335]"
        >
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
      <SharkCursor />
      <SharkBackground />
      <Nav />
      <div className="relative z-10">
        {page}
        <Footer />
      </div>
    </>
  )
}
