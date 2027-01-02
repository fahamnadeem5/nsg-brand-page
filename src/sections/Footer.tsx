import { InstagramIcon } from '../components/InstagramIcon'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { brand, footer, instagram, nav } from '../content'
import { Link, usePathname } from '../lib/router'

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

/*
  Footer in the Nixor College home page layout: contact columns with small
  marks on the left and the Nixor shark mark on the right. NSG details replace
  the college contact details.
*/
export function Footer() {
  return (
    <footer className="on-paper border-t border-line pb-12 pt-16">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr_1fr] md:gap-12">
          {/* Visit */}
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-fg">Visit us</p>
            <div className="mt-4 flex flex-col gap-4">
              {footer.visit.map((place) => (
                <p key={place.campus} className="text-[14px] leading-[1.7] text-muted">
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
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-fg">Follow NSG</p>
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2.5 text-[14px] text-muted transition-colors hover:text-fg"
            >
              <span className="grid size-8 place-items-center rounded-full border border-line-strong text-fg">
                <InstagramIcon className="size-4" />
              </span>
              {instagram.handle} (opens in a new tab)
            </a>
            <nav aria-label="Footer" className="mt-6 flex flex-col gap-2">
              {footer.links.map((link) => (
                <FooterLink key={link.label} label={link.label} href={link.href} />
              ))}
            </nav>
          </div>

          {/* Brand */}
          <div className="md:text-right">
            <Logo className="md:flex-row-reverse" />
            <p className="mt-4 max-w-xs text-[14px] leading-[1.7] text-muted md:ml-auto">{footer.blurb}</p>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-faint">{brand.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2.5 md:flex-row-reverse">
              <img src="/nixor-shark.svg" alt="" aria-hidden="true" className="h-6 w-auto" />
              <span className="font-display text-[17px] tracking-[-0.01em] text-fg">Nixor College</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-[13px] text-faint">{footer.legal}</p>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-faint">Session {nav.session}</p>
        </div>
      </Container>
    </footer>
  )
}
