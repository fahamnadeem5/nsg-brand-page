import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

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
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Move focus into the mobile menu when it opens.
  useEffect(() => {
    if (!open) return
    const root = menuRef.current
    if (!root) return
    const first = root.querySelector<HTMLElement>('a, button')
    first?.focus()
  }, [open])

  return (
    // Transparent so the fixed shark layer shows through; the mobile menu stays solid.
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-300 bg-transparent">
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
            className="grid size-10 place-items-center rounded-full text-fg/70 transition-colors hover:bg-white/[0.06] hover:text-fg"
          >
            <InstagramIcon className="size-5" />
          </a>
          <a
            href={useSectionHref(nav.cta.href)}
            className="hidden h-10 items-center rounded-brand bg-accent px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#a62335] sm:inline-flex"
          >
            {nav.cta.label}
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </span>
      </Container>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="sheet border-t border-line bg-bg lg:hidden"
        >
          <Container className="py-4">
            <ul className="grid grid-cols-2 gap-x-6">
              {nav.links.map((link) => (
                <MobileLink key={link.label} label={link.label} href={link.href} onNavigate={() => setOpen(false)} />
              ))}
            </ul>
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 flex h-12 items-center gap-2.5 border-t border-line px-1 pt-1 text-[16px] text-fg transition-colors hover:text-white"
            >
              <InstagramIcon className="size-5" />
              {instagram.handle}
            </a>
            <p className="mt-2 border-t border-line px-1 pt-3 text-[13px] text-faint">Session {nav.session}</p>
          </Container>
        </div>
      )}
    </header>
  )
}

function NavLink({ label, href }: { label: string; href: string }) {
  const to = useSectionHref(href)
  const className =
    'group relative inline-flex h-[72px] items-center px-3.5 text-[15px] text-fg/75 transition-colors hover:text-fg'
  const inner = (
    <>
      {label}
      <span
        aria-hidden
        className="absolute inset-x-3.5 bottom-0 h-px origin-left scale-x-0 bg-accent-2 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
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
    'flex h-12 items-center border-b border-line text-[16px] text-fg transition-colors hover:text-white'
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
