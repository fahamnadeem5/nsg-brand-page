import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Logo } from '../components/Logo'
import { Container } from '../components/Container'
import { InstagramIcon } from '../components/InstagramIcon'
import { instagram, nav } from '../content'
import { Link, usePathname } from '../lib/router'

// Turn a "/#section" link into "#section" when the page is already the home page.
function useSectionHref(href: string) {
  const pathname = usePathname().replace(/\/+$/, '') || '/'
  if (href.startsWith('/#') && pathname === '/') return href.slice(1)
  return href
}

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    // Solid bar. It never lets the photo show through.
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg">
      <Container className="relative flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <ul className="hidden items-stretch gap-1 lg:flex">
          {nav.links.map((link) => (
            <NavLink key={link.label} label={link.label} href={link.href} />
          ))}
        </ul>
        <span className="flex items-center gap-2">
          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${instagram.label} (opens in a new tab)`}
            className="grid size-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <InstagramIcon className="size-5" />
          </a>
          <a
            href={useSectionHref(nav.cta.href)}
            className="hidden h-10 items-center rounded-[10px] bg-accent px-5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#f0453d] sm:inline-flex"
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
            className="border-t border-line bg-bg lg:hidden"
          >
            <Container className="py-4">
              <ul className="grid grid-cols-2 gap-x-4">
                {nav.links.map((link) => (
                  <MobileLink key={link.label} label={link.label} href={link.href} onNavigate={() => setOpen(false)} />
                ))}
              </ul>
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 flex h-12 items-center gap-2.5 border-t border-line px-1 pt-1 text-[15px] text-fg transition-colors hover:text-white"
              >
                <InstagramIcon className="size-5" />
                {instagram.handle}
              </a>
              <p className="mt-2 border-t border-line px-1 pt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-faint">
                Session {nav.session}
              </p>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function NavLink({ label, href }: { label: string; href: string }) {
  const to = useSectionHref(href)
  const className =
    'group relative inline-flex h-[72px] items-center px-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white/80 transition-colors hover:text-white'
  const inner = (
    <>
      {label}
      <span
        aria-hidden
        className="absolute inset-x-3 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </>
  )
  if (to.startsWith('/')) {
    return (
      <li className="flex">
        <Link to={to} className={className}>
          {inner}
        </Link>
      </li>
    )
  }
  return (
    <li className="flex">
      <a href={to} className={className}>
        {inner}
      </a>
    </li>
  )
}

function MobileLink({ label, href, onNavigate }: { label: string; href: string; onNavigate: () => void }) {
  const to = useSectionHref(href)
  const className =
    'flex h-12 items-center border-b border-line text-[14px] font-bold uppercase tracking-[0.1em] text-fg transition-colors hover:text-white'
  if (to.startsWith('/')) {
    return (
      <li>
        <Link to={to} onClick={onNavigate} className={className}>
          {label}
        </Link>
      </li>
    )
  }
  return (
    <li>
      <a href={to} onClick={onNavigate} className={className}>
        {label}
      </a>
    </li>
  )
}
