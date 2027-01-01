import { ArrowLeft, Expand } from 'lucide-react'
import { useCallback, useState } from 'react'

import { Container } from '../components/Container'
import { Lightbox } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import type { EventItem } from '../events'
import { events } from '../events'
import { Link } from '../lib/router'

export function EventPage({ event }: { event: EventItem }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const close = useCallback(() => setOpenIndex(null), [])
  const others = events.filter((item) => item.slug !== event.slug)

  return (
    <div className="pt-[73px]">
      <section className="border-b border-line py-14 sm:py-20">
        <Container>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="arrow arrow-left size-4" />
            All events
          </Link>
          <Reveal className="mt-6">
            <p className="mb-5 flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-px w-6 bg-accent-2" />
              NSG Events
            </p>
            <h1 className="max-w-4xl text-balance font-display text-[clamp(44px,7vw,84px)] font-normal leading-[0.96] tracking-[-0.03em]">
              {event.name}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">{event.summary}</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <Reveal>
              <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-faint">Writeup</p>
            </Reveal>
            <div className="flex flex-col gap-7">
              {event.writeup.map((block, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <h2 className="font-display text-[28px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[34px]">{block.heading}</h2>
                  <p className="mt-3 max-w-2xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{block.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-faint">Photo gallery</p>
              <h2 className="mt-2 font-display text-[32px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[40px]">{event.name} photos</h2>
            </div>
            <p className="text-[13px] text-faint">Tap a photo to open it.</p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {event.gallery.map((image, i) => (
              <li key={image.src}>
                <Reveal delay={Math.min(i, 5) * 0.05}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    aria-label={`Open photo ${i + 1}: ${image.alt}`}
                    className="group relative block w-full overflow-hidden rounded-[8px] border border-line bg-surface text-left transition-colors hover:border-line-strong hover:bg-surface-2"
                  >
                    <img src={image.src} alt={image.alt} loading="lazy" className="block aspect-[4/3] w-full object-cover" />
                    <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/60 text-white opacity-90 transition-opacity group-hover:opacity-100">
                      <Expand className="size-4" />
                    </span>
                    <span className="block px-4 py-3 text-[13px] text-muted">{image.caption}</span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-12">
        <Container>
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-faint">More events</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/events/${item.slug}`}
                  className="inline-flex h-11 items-center rounded-[8px] border border-line-strong bg-transparent px-5 text-[14px] font-medium text-fg transition-colors hover:bg-white/[0.06]"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Lightbox images={event.gallery} index={openIndex} onClose={close} onIndexChange={setOpenIndex} />
    </div>
  )
}
