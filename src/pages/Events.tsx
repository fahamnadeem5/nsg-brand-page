import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { events } from '../events'
import { Link } from '../lib/router'

export function Events() {
  return (
    <div className="pt-[73px]">
      <section className="border-b border-line py-16 sm:py-20">
        <Container>
          <Reveal>
            <p className="mb-5 flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-px w-6 bg-accent-2" />
              NSG Events
            </p>
            <h1 className="max-w-3xl text-balance font-display text-[clamp(42px,6.4vw,76px)] font-normal leading-[0.98] tracking-[-0.03em]">
              Four events. One standard.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
              Each event has its own page with a writeup and a photo gallery. Open an event to see more.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <ul className="grid gap-4 md:grid-cols-2">
            {events.map((event, i) => (
              <li key={event.slug} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <Link
                    to={`/events/${event.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface p-7 transition-colors hover:border-line-strong hover:bg-surface-2"
                  >
                    <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted">
                      Event {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">{event.name}</h2>
                    <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{event.blurb}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[14px] font-medium text-fg">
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
