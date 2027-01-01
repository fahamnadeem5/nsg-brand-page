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
        className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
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
    <span className="relative flex size-full flex-col justify-between overflow-hidden bg-surface p-3">
      <span aria-hidden className="h-px w-6 bg-accent-2" />
      <span className="font-display text-[clamp(24px,3.4vw,34px)] leading-none tracking-[-0.02em] text-fg">
        {item.word}
        <span className="text-accent-2">.</span>
      </span>
    </span>
  )
}

export function QuickLinks() {
  return (
    <section aria-label="Quick links" className="border-t border-line py-8 sm:py-12">
      <Container>
        <Reveal>
          <ul className="no-scrollbar -mx-6 flex snap-x gap-4 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-6 sm:overflow-visible sm:px-0">
            {quickLinks.map((item) => (
              <li key={item.label} className="w-[160px] shrink-0 snap-start sm:w-auto">
                {item.href.startsWith('/') ? (
                  <Link to={item.href} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[8px] border border-line bg-surface">
                      <TileBody item={item} />
                    </span>
                    <span className="mt-4 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-accent-2">
                      {item.label}
                    </span>
                  </Link>
                ) : (
                  <a href={item.href} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[8px] border border-line bg-surface">
                      <TileBody item={item} />
                    </span>
                    <span className="mt-4 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-accent-2">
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
