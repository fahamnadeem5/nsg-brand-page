import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// Subtle fade-and-rise on first view. No animation library: one
// IntersectionObserver adds a class, and CSS does the fade. Stagger siblings
// with `delay` (seconds). Reduced motion shows the block at once.
export function Reveal({
  children,
  delay = 0,
  className,
  y = 16,
  once = true,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  once?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      el.classList.add('is-in')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            if (once) observer.unobserve(el)
          } else if (!once) {
            el.classList.remove('is-in')
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : 'reveal'}
      style={{ '--reveal-delay': `${delay * 1000}ms`, '--reveal-y': `${y}px` } as CSSProperties}
    >
      {children}
    </div>
  )
}
