import { useEffect, useRef } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { wings } from '../content'

// The wings of NSG as a slow type band. Each name is set in bold small caps
// with a red dot between, so the row reads like a Nixor signage line.
export function LogoCloud() {
  const doubled = [...wings.items, ...wings.items]
  const marqueeRef = useRef<HTMLUListElement>(null)

  // The band is an endless CSS animation. Pause it while it is off screen so
  // it does not use the compositor during other parts of the scroll.
  useEffect(() => {
    const el = marqueeRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle('is-paused', !entry.isIntersecting)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="wings" className="scroll-mt-24 border-t border-line py-8 sm:py-12">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">The wings</p>
            <p className="text-[12px] text-muted">{wings.label}</p>
          </div>
        </Reveal>
        <div className="section-mask relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul ref={marqueeRef} className="marquee flex w-max animate-marquee items-center gap-8 pr-8 hover:[animation-play-state:paused]">
            {doubled.map((name, i) => (
              <li key={`${name}-${i}`} className="flex items-center gap-8">
                <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-fg/75">{name}</span>
                <span aria-hidden className="size-1 rounded-full bg-accent-2/80" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
