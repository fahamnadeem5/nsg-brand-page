import { InstagramIcon } from '../components/InstagramIcon'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { brand, footer, instagram, nav } from '../content'
import { Link, usePathname } from '../lib/router'

function FooterLink({ label, href }: { label: string; href: string }) {
  const pathname = usePathname().replace(/\/+$/, '') || '/'
  const to = href.startsWith('/#') && pathname === '/' ? href.slice(1) : href
  const className = 'inline-flex min-h-11 items-center text-[15px] text-muted transition-colors hover:text-fg'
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
    <footer className="border-t border-line pb-12 pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-xs text-[15px] leading-[1.7] text-muted">{footer.blurb}</p>
            <p className="mt-4 text-[14px] text-faint">{brand.tagline}</p>
            <div className="mt-8 inline-flex items-center gap-2.5">
              <img src="/nixor-shark.svg" width={24} height={24} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-6 w-auto" />
              <span className="font-display text-[17px] text-fg">Nixor College</span>
            </div>
          </div>

          {/* Visit */}
          <div className="lg:col-span-3">
            <p className="text-[14px] text-faint">Visit us</p>
            <div className="mt-5 flex flex-col gap-5">
              {footer.visit.map((place) => (
                <p key={place.campus} className="text-[15px] leading-[1.7] text-muted">
                  <span className="block font-bold text-fg">{place.campus}</span>
                  {place.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>

          {/* Follow and site links */}
          <div className="lg:col-span-4">
            <p className="text-[14px] text-faint">Follow NSG</p>
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 text-[15px] text-muted transition-colors hover:text-fg"
            >
              <span className="grid size-8 place-items-center rounded-full border border-line-strong text-fg">
                <InstagramIcon className="size-4" />
              </span>
              {instagram.handle} (opens in a new tab)
            </a>
            <nav aria-label="Footer" className="mt-7 flex flex-col items-start gap-3">
              {footer.links.map((link) => (
                <FooterLink key={link.label} label={link.label} href={link.href} />
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-[14px] text-faint">{footer.legal}</p>
          <p className="text-[14px] text-faint">Session {nav.session}</p>
        </div>
      </Container>
    </footer>
  )
}
