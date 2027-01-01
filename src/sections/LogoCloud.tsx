import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { wings } from '../content'

// The wings of NSG as a slow type band. Each name is set in bold small caps
// with a red dot between, so the row reads like a Nixor signage line.
export function LogoCloud() {
  const doubled = [...wings.items, ...wings.items]
  return (
    <section id="wings" className="scroll-mt-24 border-t border-line py-8 sm:py-10">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-accent">The wings</p>
            <p className="text-[12px] text-faint">{wings.label}</p>
          </div>
        </Reveal>
        <div className="section-mask relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-8 pr-8 hover:[animation-play-state:paused]">
            {doubled.map((name, i) => (
              <li key={`${name}-${i}`} className="flex items-center gap-8">
                <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-fg/70">{name}</span>
                <span aria-hidden className="size-1.5 rounded-full bg-accent/80" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
