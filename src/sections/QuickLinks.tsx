import { Container } from '../components/Container'
import { quickLinks } from '../content'
import { Link } from '../lib/router'

// Quick-link tiles. Each item has a small framed image and an underlined
// uppercase caption, like the quick links on the Nixor home page.
function TileBody({ item }: { item: (typeof quickLinks)[number] }) {
  if (item.kind === 'photo') {
    return (
      <img
        src={item.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
        style={{ objectPosition: item.position }}
      />
    )
  }
  if (item.kind === 'logo') {
    return (
      <span className="relative block size-full bg-[#f7f1ef]">
        <img src="/nsg-logo.png" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain p-2.5" />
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

function TileInner({ item }: { item: (typeof quickLinks)[number] }) {
  const body = (
    <>
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[8px] border border-line bg-surface">
        <TileBody item={item} />
      </span>
      <span className="mt-4 block text-[11.5px] font-bold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-[5px] transition-colors group-hover:text-accent-2">
        {item.label}
      </span>
    </>
  )
  if (item.href.startsWith('/')) {
    return (
      <Link to={item.href} className="group block">
        {body}
      </Link>
    )
  }
  return (
    <a href={item.href} className="group block">
      {body}
    </a>
  )
}

/*
  The next section after the hero is pinned. The wrapper is one screen taller
  than the sticky stage, so normal scrolling holds the stage still for one
  screen while ScrollMotion moves the focus from tile to tile. Under reduced
  motion the stage is static and every tile shows at rest.
*/
export function QuickLinks() {
  return (
    <section
      aria-label="Quick links"
      data-pin-wrap
      className="pin-wrap relative border-t border-line"
    >
      <div data-pin-stage className="pin-stage">
        <Container>
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-6 sm:gap-6">
            {quickLinks.map((item) => (
              <li key={item.label} data-pin-tile className="pin-tile w-[132px] shrink-0 sm:w-[168px] lg:w-[184px]">
                <TileInner item={item} />
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
