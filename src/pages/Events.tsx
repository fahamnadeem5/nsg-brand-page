import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { events } from '../events'
import { Link } from '../lib/router'

export function Events() {
  return (
    <div className="bg-bg pt-[73px]">
      <section className="border-b border-line py-16 sm:py-20">
        <Container>
          <Reveal>
            <p className="mb-3 text-[13px] font-medium text-accent">NSG Events</p>
            <h1 className="max-w-2xl text-balance text-[36px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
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
                    className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface p-7 shadow-glow transition-colors hover:bg-surface-2"
                  >
                    <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-accent">
                      Event {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">{event.name}</h2>
                    <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{event.blurb}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[14px] font-medium text-fg">
                      View event
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-10 -bottom-12 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(226_55_47/0.28),transparent)] blur-2xl"
                    />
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
