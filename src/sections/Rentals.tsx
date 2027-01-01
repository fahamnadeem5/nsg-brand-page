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
              <article className="micro-card depth relative flex h-full flex-col overflow-hidden rounded-card bg-surface p-7 shadow-glow">
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-accent">{campus.name}</p>
                <h3 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">{campus.title}</h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{campus.description}</p>

                <div className="mt-auto flex flex-col gap-2.5 pt-7 sm:flex-row sm:flex-wrap">
                  {campus.buttons.map((button) =>
                    button.href ? (
                      <a
                        key={button.label}
                        href={button.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control-lg bg-accent px-5 py-3 text-center text-[15px] font-bold text-white shadow-[0_12px_30px_-12px_rgb(226_55_47/0.9)] transition-colors hover:bg-[#f0453d]"
                      >
                        {button.label}
                        <ArrowUpRight className="arrow arrow-up-right size-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        key={button.label}
                        type="button"
                        disabled
                        className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-control-lg border border-line-strong bg-white/[0.04] px-5 py-3 text-center text-[15px] font-bold text-faint"
                      >
                        {button.label}
                        <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em]">
                          Coming soon
                        </span>
                      </button>
                    ),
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
