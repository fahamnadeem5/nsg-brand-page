import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { events } from '../events'
import { Link } from '../lib/router'

// Events index. Large image-led cards, each led by its cover photo.
export function Events() {
  return (
    <div className="pt-[72px]">
      <section className="border-b border-line py-20 sm:py-28">
        <Container>
          <Reveal>
            <p className="text-[15px] text-muted">NSG Events</p>
            <h1 className="mt-5 max-w-4xl text-balance font-display text-[clamp(40px,6vw,84px)] font-normal leading-[1.0] tracking-[-0.03em]">
              Four events. One standard.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-[17px] leading-[1.7] text-muted sm:text-[20px]">
              Each event has its own page with a writeup and a photo gallery. Open an event to see more.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-20">
            {events.map((event, i) => {
              const cover = event.gallery[0]
              return (
                <li key={event.slug} className="h-full">
                  <Reveal delay={i * 0.06} className="h-full">
                    <Link to={`/events/${event.slug}`} className="group block h-full">
                      {cover && (
                        <span className="block aspect-[4/3] overflow-hidden rounded-brand border border-line bg-surface">
                          <img
                            src={cover.src}
                            alt={cover.alt}
                            width={1200}
                            height={900}
                            loading="lazy"
                            decoding="async"
                            className="block size-full object-cover motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-85"
                          />
                        </span>
                      )}
                      <span className="mt-6 flex items-baseline justify-between gap-4">
                        <h2 className="font-display text-[clamp(28px,3vw,40px)] font-normal leading-[1.08] tracking-[-0.02em] text-fg">
                          {event.name}
                        </h2>
                        <ArrowUpRight aria-hidden className="arrow arrow-up-right size-5 shrink-0 text-muted transition-colors group-hover:text-fg" />
                      </span>
                      <span className="mt-3 block max-w-[46ch] text-pretty text-[16px] leading-[1.7] text-muted">
                        {event.blurb}
                      </span>
                      <span className="mt-4 inline-flex text-[15px] text-fg underline decoration-line-strong underline-offset-[5px] transition-colors group-hover:decoration-fg">
                        View event
                      </span>
                    </Link>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>
    </div>
  )
}
