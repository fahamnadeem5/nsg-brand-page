import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { rentals } from '../content'

export function Rentals() {
  return (
    <section id="rentals" className="scroll-mt-24 border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={rentals.eyebrow} title={rentals.title} description={rentals.description} />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {rentals.campuses.map((campus, i) => (
            <Reveal key={campus.name} delay={i * 0.1} className="h-full">
              <article className="depth relative flex h-full flex-col overflow-hidden rounded-card bg-surface p-7 shadow-glow">
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-accent">{campus.name}</p>
                <h3 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">{campus.title}</h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{campus.description}</p>

                <div className="mt-auto pt-7">
                  {campus.link ? (
                    <a
                      href={campus.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center gap-2 rounded-control-lg bg-fg px-5 text-[15px] font-medium text-bg shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_8px_24px_-12px_rgb(255_255_255/0.5)] transition-colors hover:bg-white"
                    >
                      {campus.link.label}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <p className="text-[14px] text-faint">{campus.pending}</p>
                  )}
                </div>

                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -bottom-12 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(226_55_47/0.28),transparent)] blur-2xl"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
