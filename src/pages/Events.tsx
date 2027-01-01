import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { events } from '../events'
import { Link } from '../lib/router'

export function Events() {
  return (
    <div className="pt-[73px]">
      <section className="border-b border-line py-16 sm:py-24">
        <Container>
          <Reveal>
            <p className="mb-4 flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-px w-6 bg-accent-2" />
              NSG Events
            </p>
            <h1 className="max-w-3xl text-balance font-display text-[clamp(40px,5.6vw,64px)] font-normal leading-[1.0] tracking-[-0.03em]">
              Four events. One standard.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-[17px] leading-[1.7] text-muted sm:text-[18px]">
              Each event has its own page with a writeup and a photo gallery. Open an event to see more.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
            {events.map((event, i) => (
              <li key={event.slug} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <Link
                    to={`/events/${event.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface p-6 transition-colors hover:border-line-strong hover:bg-surface-2 sm:p-8"
                  >
                    <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted">
                      Event {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">{event.name}</h2>
                    <p className="mt-4 text-pretty text-[16px] leading-[1.7] text-muted">{event.blurb}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[14px] font-medium text-fg">
                      View event
                      <ArrowUpRight className="arrow arrow-up-right size-4" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  )
}
