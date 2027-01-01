import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'power3.out'

// Subtle fade-and-rise on scroll, driven by GSAP ScrollTrigger. Wrap any
// block; stagger siblings with `delay`. Reduced motion shows the block at once.
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
  once = true,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  once?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: EASE,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [delay, y, once])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
