import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { INSTAGRAM_PATH } from '../components/InstagramIcon'
import { brand, footer, instagram } from '../content'
import { Link, usePathname } from '../lib/router'

const socials = [
  {
    label: 'X',
    href: '#',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: instagram.label,
    href: instagram.href,
    path: INSTAGRAM_PATH,
  },
  {
    label: 'LinkedIn',
    href: '#',
    path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
]

function FooterLink({ label, href }: { label: string; href: string }) {
  const pathname = usePathname().replace(/\/+$/, '') || '/'
  const to = href.startsWith('/#') && pathname === '/' ? href.slice(1) : href
  const className = 'text-[14px] text-muted transition-colors hover:text-fg'
  if (to.startsWith('/')) {
    return (
      <Link to={to} className={className}>
        {label}
      </Link>
    )
  }
  return (
    <a href={to} className={className}>
      {label}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line pb-10 pt-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr] sm:items-start">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-muted">{footer.blurb}</p>
            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.24em] text-faint">{brand.tagline}</p>
            <p className="mt-4 text-[11px] leading-relaxed text-faint">
              3D shark: “Great White Shark” by{' '}
              <a href="https://vinish.dev/free-3d-models/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted">
                vinish.dev
              </a>
              , CC BY 4.0.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2.5 sm:items-end">
            {footer.links.map((link) => (
              <FooterLink key={link.label} label={link.label} href={link.href} />
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-faint">{footer.legal}</p>
          <div className="flex items-center gap-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.href === '#' ? `${s.label} (link coming soon)` : `${s.label} (opens in a new tab)`}
                {...(s.href === '#' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                className="grid size-9 place-items-center rounded-[11px] text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
