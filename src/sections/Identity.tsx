import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { identity } from '../content'

export function Identity() {
  return (
    <section id="identity" className="scroll-mt-24 border-t border-line py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <Reveal>
            <p className="mb-3 text-[13px] font-medium text-accent">{identity.eyebrow}</p>
            <h2 className="max-w-xl text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[48px]">
              {identity.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{identity.description}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {identity.pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08} className="h-full">
              <article className="micro-card depth relative flex h-full flex-col overflow-hidden rounded-card bg-surface p-7 shadow-glow">
                <span className="text-[12px] font-medium tracking-[0.2em] text-accent">{pillar.index}</span>
                <h3 className="mt-6 text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">{pillar.title}</h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{pillar.description}</p>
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
