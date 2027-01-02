import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { identity } from '../content'

// Split the title at its last comma so the closing phrase can carry the red.
const comma = identity.title.lastIndexOf(',')
const titleLead = comma > 0 ? identity.title.slice(0, comma + 1) : ''
const titleTail = comma > 0 ? identity.title.slice(comma + 1).trim() : identity.title

export function Identity() {
  return (
    <section id="identity" className="on-paper scroll-mt-24 border-t border-line py-16 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
          <Reveal>
            <p className="flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-px w-6 bg-accent-2" />
              {identity.eyebrow}
            </p>
            <h2 className="mt-4 text-balance font-display text-[clamp(36px,5.4vw,64px)] font-normal leading-[1.0] tracking-[-0.03em] text-fg">
              {titleLead ? (
                <>
                  {titleLead}{' '}
                  <span className="text-accent-2">{titleTail}</span>
                </>
              ) : (
                identity.title
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[46ch] text-pretty text-[17px] leading-[1.75] text-muted sm:text-[18px]">{identity.description}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid border-t border-line-strong md:grid-cols-3">
          {identity.pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              delay={i * 0.08}
              className="border-b border-line last:border-b-0 md:border-b-0 md:border-r md:border-line md:last:border-r-0"
            >
              <article className="flex h-full flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="font-display text-[22px] leading-none tracking-[-0.01em] text-accent-2">{pillar.index}</span>
                <h3 className="mt-4 text-[13px] font-bold uppercase tracking-[0.16em] text-fg">{pillar.title}</h3>
                <p className="mt-4 max-w-[34ch] text-pretty text-[16px] leading-[1.7] text-muted">{pillar.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
