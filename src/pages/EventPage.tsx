import { ArrowLeft, Expand } from 'lucide-react'
import { useCallback, useState } from 'react'

import { Container } from '../components/Container'
import { Lightbox } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import type { EventItem } from '../events'
import { events } from '../events'
import { Link } from '../lib/router'

// Editorial event page: title and short intro, wide cover photo, short
// writeup, then a clean gallery of the remaining photos.
export function EventPage({ event }: { event: EventItem }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const close = useCallback(() => setOpenIndex(null), [])
  const others = events.filter((item) => item.slug !== event.slug)
  const [cover, ...photos] = event.gallery

  return (
    <div className="pt-[72px]">
      <section>
        <Container className="pt-10 sm:pt-14">
          <Link
            to="/events"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft aria-hidden className="arrow arrow-left size-4" />
            All events
          </Link>
          <Reveal className="mt-8">
            <p className="text-[15px] text-muted">NSG Events</p>
            <h1 className="mt-4 max-w-5xl text-balance font-display text-[clamp(40px,6.5vw,88px)] font-normal leading-[0.98] tracking-[-0.03em]">
              {event.name}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-[17px] leading-[1.7] text-muted sm:text-[21px]">
              {event.summary}
            </p>
          </Reveal>
        </Container>
      </section>

      {cover && (
        <Container className="mt-12 sm:mt-16">
          <Reveal>
            <figure className="overflow-hidden rounded-brand border border-line bg-surface">
              <img
                src={cover.src}
                alt={cover.alt}
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block aspect-[16/9] w-full object-cover"
              />
            </figure>
          </Reveal>
        </Container>
      )}

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
            <Reveal className="lg:col-span-3">
              <p className="text-[15px] text-muted">Writeup</p>
            </Reveal>
            <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-5">
              {event.writeup.map((block, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <h2 className="max-w-[26ch] text-balance font-display text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.1] tracking-[-0.02em]">
                    {block.heading}
                  </h2>
                  <p className="mt-4 max-w-[62ch] text-pretty text-[17px] leading-[1.8] text-muted">
                    {block.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {photos.length > 0 && (
        <section className="border-t border-line py-20 sm:py-28">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[15px] text-muted">Photo gallery</p>
                <h2 className="mt-3 font-display text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.05] tracking-[-0.02em]">
                  {event.name} photos
                </h2>
              </div>
              <p className="text-[14px] text-faint">Tap a photo to open it.</p>
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {photos.map((image, i) => (
                <li key={image.src}>
                  <Reveal delay={Math.min(i, 5) * 0.05}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(i)}
                      aria-label={`Open photo ${i + 1}: ${image.alt}`}
                      className="group block w-full text-left"
                    >
                      <span className="relative block overflow-hidden rounded-brand border border-line bg-surface">
                        <img
                          src={image.src}
                          alt={image.alt}
                          width={1200}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="block aspect-[4/3] w-full object-cover motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-85"
                        />
                        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <Expand aria-hidden className="size-4" />
                        </span>
                      </span>
                      <span className="mt-3 block text-[14px] leading-[1.6] text-muted">{image.caption}</span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <h2 className="text-[15px] text-muted">More events</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/events/${item.slug}`}
                  className="inline-flex h-12 items-center rounded-brand border border-line-strong bg-transparent px-5 text-[15px] text-fg transition-colors hover:bg-white/[0.06]"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Lightbox images={photos} index={openIndex} onClose={close} onIndexChange={setOpenIndex} />
    </div>
  )
}
