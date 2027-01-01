import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { quickLinks } from '../content'
import { Link } from '../lib/router'

// Quick-link strip under the hero. Each item has a small framed image and an
// underlined uppercase caption, like the quick links on the Nixor home page.
function TileBody({ item }: { item: (typeof quickLinks)[number] }) {
  if (item.kind === 'photo') {
    return (
      <img
        src={item.image}
        alt=""
        loading="lazy"
        className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        style={{ objectPosition: item.position }}
      />
    )
  }
  if (item.kind === 'logo') {
    return (
      <span className="relative block size-full bg-[#f7f1ef]">
        <img src="/nsg-logo.png" alt="" loading="lazy" className="absolute inset-0 size-full object-contain p-2.5" />
      </span>
    )
  }
  return (
    <span className="relative flex size-full flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#2c0b0e_0%,#150b0b_58%,#1b1111_100%)] p-3">
      <span aria-hidden className="h-[4px] w-6 bg-accent" />
      <span className="font-display text-[clamp(24px,3.4vw,34px)] leading-none tracking-[-0.02em] text-fg">
        {item.word}
        <span className="text-accent">.</span>
      </span>
    </span>
  )
}

export function QuickLinks() {
  return (
    <section aria-label="Quick links" className="border-t border-line py-8 sm:py-10">
      <Container>
        <Reveal>
          <ul className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-5 sm:overflow-visible sm:px-0">
            {quickLinks.map((item) => (
              <li key={item.label} className="w-[152px] shrink-0 snap-start sm:w-auto">
                {item.href.startsWith('/') ? (
                  <Link to={item.href} className="group block">
                    <span className="depth relative block aspect-[4/3] overflow-hidden rounded-[8px] bg-surface">
                      <TileBody item={item} />
                    </span>
                    <span className="mt-3 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-accent-2">
                      {item.label}
                    </span>
                  </Link>
                ) : (
                  <a href={item.href} className="group block">
                    <span className="depth relative block aspect-[4/3] overflow-hidden rounded-[8px] bg-surface">
                      <TileBody item={item} />
                    </span>
                    <span className="mt-3 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-accent-2">
                      {item.label}
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
