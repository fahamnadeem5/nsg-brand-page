import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { rentals } from '../content'

export function Rentals() {
  return (
    <section id="rentals" className="on-paper scroll-mt-24 border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow={rentals.eyebrow} title={rentals.title} description={rentals.description} align="left" />

        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
          {rentals.campuses.map((campus, i) => (
            <Reveal key={campus.name} delay={i * 0.1} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8">
                <span aria-hidden className="h-px w-8 bg-accent-2" />
                <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">{campus.name}</p>
                <h3 className="mt-4 font-display text-[32px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[40px]">{campus.title}</h3>
                <p className="mt-4 max-w-sm text-pretty text-[16px] leading-[1.7] text-muted sm:text-[17px]">{campus.description}</p>

                <div className="mt-auto flex flex-col gap-2 pt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  {campus.buttons.map((button) =>
                    button.href ? (
                      <a
                        key={button.label}
                        href={button.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-accent px-6 text-center text-[14px] font-bold text-white transition-colors hover:bg-[#a62335]"
                      >
                        {button.label}
                        <ArrowUpRight className="arrow arrow-up-right size-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        key={button.label}
                        type="button"
                        disabled
                        className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-[8px] border border-line-strong bg-transparent px-6 text-center text-[14px] font-bold text-faint"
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
