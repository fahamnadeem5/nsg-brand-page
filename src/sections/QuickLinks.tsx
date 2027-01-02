import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { quickLinks } from '../content'
import { Link } from '../lib/router'

// Quick-link tiles in the same grid. Each item has a framed image and a
// caption below it. Images load lazily in WebP with responsive sizes.
function TileBody({ item }: { item: (typeof quickLinks)[number] }) {
  if (item.kind === 'photo') {
    return (
      <img
        src={item.image}
        srcSet={item.srcSet}
        sizes="(min-width: 1024px) 210px, (min-width: 640px) 30vw, 46vw"
        width={item.width}
        height={item.height}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full object-cover motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-85"
        style={{ objectPosition: item.position }}
      />
    )
  }
  if (item.kind === 'logo') {
    return (
      <span className="relative block size-full bg-[#f7f1ef]">
        <img
          src="/nsg-logo-256.webp"
          srcSet="/nsg-logo-128.webp 128w, /nsg-logo-256.webp 256w"
          sizes="(min-width: 1024px) 210px, 46vw"
          width={256}
          height={256}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-contain p-4"
        />
      </span>
    )
  }
  return (
    <span className="relative flex size-full flex-col justify-end bg-surface p-5">
      <span className="font-display text-[clamp(24px,2.6vw,34px)] leading-none tracking-[-0.02em] text-fg">
        {item.word}
        <span className="text-accent-2">.</span>
      </span>
    </span>
  )
}

function TileInner({ item }: { item: (typeof quickLinks)[number] }) {
  const body = (
    <>
      <span className="relative block aspect-[4/3] overflow-hidden rounded-brand border border-line bg-surface">
        <TileBody item={item} />
      </span>
      <span className="mt-4 block text-[15px] text-fg underline decoration-line-strong underline-offset-[5px] transition-colors group-hover:decoration-fg">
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

export function QuickLinks() {
  return (
    <section aria-label="Quick links" className="border-t border-line py-16 sm:py-24">
      <Container>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
          {quickLinks.map((item, i) => (
            <li key={item.label}>
              <Reveal delay={i * 0.05}>
                <TileInner item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
