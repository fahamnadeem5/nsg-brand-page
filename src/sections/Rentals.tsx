import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { rentals } from '../content'

export function Rentals() {
  return (
    <section id="rentals" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={rentals.eyebrow} title={rentals.title} description={rentals.description} align="left" />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {rentals.campuses.map((campus, i) => (
            <Reveal key={campus.name} delay={i * 0.1} className="h-full">
              <article className="micro-card depth relative flex h-full flex-col overflow-hidden rounded-[12px] bg-surface p-7 shadow-glow sm:p-8">
                <span aria-hidden className="h-[3px] w-8 bg-accent" />
                <p className="mt-5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-accent">{campus.name}</p>
                <h3 className="mt-3 font-display text-[34px] font-normal leading-[1.02] tracking-[-0.02em] sm:text-[40px]">{campus.title}</h3>
                <p className="mt-3 max-w-sm text-pretty text-[15px] leading-relaxed text-muted">{campus.description}</p>

                <div className="mt-auto flex flex-col gap-2.5 pt-7 sm:flex-row sm:flex-wrap">
                  {campus.buttons.map((button) =>
                    button.href ? (
                      <a
                        key={button.label}
                        href={button.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control-lg bg-accent px-5 py-3 text-center text-[14px] font-bold text-white transition-colors hover:bg-[#f0453d]"
                      >
                        {button.label}
                        <ArrowUpRight className="arrow arrow-up-right size-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        key={button.label}
                        type="button"
                        disabled
                        className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-control-lg border border-line-strong bg-white/[0.04] px-5 py-3 text-center text-[14px] font-bold text-faint"
                      >
                        {button.label}
                        <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em]">
                          Coming soon
                        </span>
                      </button>
                    ),
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
