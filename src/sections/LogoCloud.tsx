import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { wings } from '../content'

// The wings of NSG as a quiet, static list. No marquee and no motion.
export function LogoCloud() {
  return (
    <section id="wings" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-5">
            <p className="text-[15px] text-muted">The wings</p>
            <h2 className="mt-4 max-w-[12ch] text-balance font-display text-[clamp(34px,4.4vw,60px)] font-normal leading-[1.04] tracking-[-0.03em] text-fg">
              {wings.label}
            </h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {wings.items.map((name, i) => (
              <li key={name}>
                <Reveal delay={Math.min(i, 5) * 0.04}>
                  <span className="flex items-center gap-3 border-b border-line py-4 text-[clamp(17px,1.5vw,21px)] leading-tight text-fg">
                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent-2" />
                    {name}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
