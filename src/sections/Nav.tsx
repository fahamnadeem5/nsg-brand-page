import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Logo } from '../components/Logo'
import { Container } from '../components/Container'
import { nav } from '../content'
import { cx } from '../lib/cx'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'border-b border-line bg-bg/85 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <Container className="relative flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex h-9 items-center rounded-full px-3.5 text-[14px] font-medium text-white/80 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="flex items-center gap-2">
          <a
            href={nav.cta.href}
            className="inline-flex h-10 items-center rounded-full bg-accent px-5 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_10px_24px_-12px_rgb(226_55_47/0.9)] transition-colors hover:bg-[#f0453d]"
          >
            {nav.cta.label}
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </span>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="py-3">
              <ul className="flex flex-col">
                {nav.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex h-12 items-center rounded-control px-3 text-[16px] text-fg transition-colors hover:bg-white/[0.06]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-1 border-t border-line px-3 pt-3 pb-1 text-[12px] uppercase tracking-[0.18em] text-faint">
                Session {nav.session}
              </p>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
