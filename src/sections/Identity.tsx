import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { identity } from '../content'

export function Identity() {
  return (
    <section id="identity" className="scroll-mt-24 border-t border-line py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-7">
            <p className="text-[15px] text-muted">{identity.eyebrow}</p>
            <h2 className="mt-5 max-w-[18ch] text-balance font-display text-[clamp(38px,5.6vw,80px)] font-normal leading-[1.02] tracking-[-0.03em] text-fg">
              {identity.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="max-w-[46ch] text-pretty text-[17px] leading-[1.75] text-muted sm:text-[19px]">
              {identity.description}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid border-t border-line-strong sm:grid-cols-3 sm:gap-x-10 lg:mt-24">
          {identity.pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              delay={i * 0.08}
              className="border-b border-line last:border-b-0 sm:border-b-0 sm:border-r sm:border-line sm:last:border-r-0"
            >
              <article className="flex h-full flex-col py-8 sm:pr-6">
                <span className="text-[14px] text-accent-2">{pillar.index}</span>
                <h3 className="mt-4 text-[clamp(22px,2.2vw,28px)] font-normal leading-tight tracking-[-0.01em] text-fg">
                  {pillar.title}
                </h3>
                <p className="mt-4 max-w-[34ch] text-pretty text-[16px] leading-[1.7] text-muted">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
