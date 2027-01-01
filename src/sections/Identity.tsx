import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { identity } from '../content'

// Split the title at its last comma so the closing phrase can carry the red.
const comma = identity.title.lastIndexOf(',')
const titleLead = comma > 0 ? identity.title.slice(0, comma + 1) : ''
const titleTail = comma > 0 ? identity.title.slice(comma + 1).trim() : identity.title

export function Identity() {
  return (
    <section id="identity" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
          <Reveal>
            <p className="flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-accent">
              <span aria-hidden className="h-px w-6 bg-accent" />
              {identity.eyebrow}
            </p>
            <h2 className="mt-5 text-balance font-display text-[clamp(38px,6.2vw,72px)] font-normal leading-[0.98] tracking-[-0.03em] text-fg">
              {titleLead ? (
                <>
                  {titleLead}{' '}
                  <span className="text-accent">{titleTail}</span>
                </>
              ) : (
                identity.title
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{identity.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid border-t border-line-strong md:grid-cols-3">
          {identity.pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              delay={i * 0.08}
              className="border-b border-line last:border-b-0 md:border-b-0 md:border-r md:border-line md:last:border-r-0"
            >
              <article className="flex h-full flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="font-display text-[42px] leading-none tracking-[-0.02em] text-accent">{pillar.index}</span>
                <h3 className="mt-6 text-[13px] font-bold uppercase tracking-[0.18em] text-fg">{pillar.title}</h3>
                <p className="mt-3 max-w-xs text-pretty text-[15px] leading-relaxed text-muted">{pillar.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
