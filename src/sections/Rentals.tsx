import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { rentals } from '../content'

export function Rentals() {
  return (
    <section id="rentals" className="scroll-mt-24 border-t border-line py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionHeading eyebrow={rentals.eyebrow} title={rentals.title} description={rentals.description} align="left" />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16">
          {rentals.campuses.map((campus, i) => (
            <Reveal key={campus.name} delay={i * 0.1} className="h-full">
              <article className="flex h-full flex-col rounded-brand border border-line bg-surface p-8 transition-colors hover:border-line-strong sm:p-10">
                <p className="text-[15px] text-muted">{campus.name}</p>
                <h3 className="mt-4 font-display text-[clamp(28px,3vw,40px)] font-normal leading-[1.06] tracking-[-0.02em] text-fg">
                  {campus.title}
                </h3>
                <p className="mt-4 max-w-[38ch] text-pretty text-[16px] leading-[1.7] text-muted sm:text-[17px]">
                  {campus.description}
                </p>

                <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row sm:flex-wrap">
                  {campus.buttons.map((button) =>
                    button.href ? (
                      <a
                        key={button.label}
                        href={button.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        {button.label}
                        <ArrowUpRight aria-hidden className="arrow arrow-up-right size-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        key={button.label}
                        type="button"
                        disabled
                        className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-brand border border-line-strong bg-transparent px-6 text-[15px] font-bold text-faint"
                      >
                        {button.label}
                        <span className="rounded-full border border-line-strong px-2 py-0.5 text-[12px] font-medium">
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
