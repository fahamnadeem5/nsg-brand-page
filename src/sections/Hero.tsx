import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { Link } from '../lib/router'
import { brand, hero } from '../content'

/*
  Home hero. The team photo is a full-bleed backdrop behind the copy, with
  a dark overlay for contrast. The headline, copy and actions sit on top.
  This matches the earlier freebuff site layout.
*/
export function Hero() {
  return (
    <section id="top" className="@container relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-bg">
      {/* Mobile / narrow: photo across the top. */}
      <div aria-hidden className="relative h-[max(48svh,calc(42cqw+80px))] w-full shrink-0 overflow-hidden min-[1100px]:hidden">
        <picture>
          <source
            type="image/webp"
            srcSet="/team/cabinet-1-480.webp 480w, /team/cabinet-1-768.webp 768w, /team/cabinet-1-1280.webp 1280w"
            sizes="100vw"
          />
          <img
            src="/team/cabinet-1-1280.webp"
            alt={hero.backdropAlt}
            width={1280}
            height={960}
            className="absolute inset-0 size-full object-cover object-[50%_40%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-[#1c1514]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_35%,transparent_0%,rgb(11_7_7/0.5)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </div>

      {/* Desktop: photo as a full backdrop. */}
      <div aria-hidden className="absolute inset-0 hidden min-[1100px]:block">
        <picture>
          <source
            type="image/webp"
            srcSet="/team/cabinet-1-480.webp 480w, /team/cabinet-1-768.webp 768w, /team/cabinet-1-1280.webp 1280w"
            sizes="100vw"
          />
          <img
            src="/team/cabinet-1-1280.webp"
            alt=""
            aria-hidden="true"
            width={1280}
            height={960}
            className="pointer-events-none absolute left-0 top-[calc(80px-16.875cqw)] h-auto w-full max-w-none select-none"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-[#1c1514]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,transparent_0%,rgb(11_7_7/0.55)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 top-[calc(80px+38cqw)] bg-[linear-gradient(to_bottom,transparent_0%,var(--color-bg)_40%,var(--color-bg)_100%)]" />
      </div>

      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-5 pt-6 text-center sm:px-8 min-[1100px]:absolute min-[1100px]:inset-x-0 min-[1100px]:top-[calc(80px+18.75cqw)] min-[1100px]:flex-none min-[1100px]:py-0">
        <p className="fade-up text-[22px] font-bold leading-[1.15] tracking-[-0.01em] text-white drop-shadow-[0_2px_12px_rgb(0_0_0/0.55)] sm:text-[26px] min-[1100px]:text-[clamp(17px,1.3cqw,28px)] min-[1100px]:leading-[1.2]">
          {hero.tagline}
        </p>
        <span
          aria-hidden
          className="mt-2.5 h-[3px] w-10 rounded-full bg-accent min-[1100px]:mt-[0.32cqw] min-[1100px]:w-[clamp(34px,2.4cqw,56px)]"
        />
        <h1 className="fade-up mt-3 text-balance text-[clamp(32px,6vw,52px)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgb(0_0_0/0.5)] min-[1100px]:mt-[0.45cqw] min-[1100px]:whitespace-nowrap min-[1100px]:text-[clamp(30px,2.85cqw,58px)] min-[1100px]:leading-none">
          {hero.title}
        </h1>
        <p className="fade-up mt-3 max-w-[36ch] text-pretty text-[15px] leading-relaxed text-white/85 sm:max-w-xl sm:text-[16px] min-[1100px]:mt-[0.35cqw] min-[1100px]:max-w-[70ch] min-[1100px]:text-[clamp(13px,0.95cqw,18px)] min-[1100px]:leading-[1.5]">
          {hero.description}
        </p>
        <div className="fade-up mt-5 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row min-[1100px]:mt-[0.7cqw] min-[1100px]:gap-2.5">
          <a
            href={hero.links[0].href}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_12px_30px_-12px_rgb(226_55_47/0.9)] transition-colors hover:bg-[#f0453d] sm:w-auto min-[1100px]:h-[clamp(36px,2.55cqw,48px)] min-[1100px]:px-[clamp(18px,1.6cqw,30px)] min-[1100px]:text-[clamp(11.5px,0.9cqw,14px)]"
          >
            {hero.links[0].label}
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <Link
            to={hero.links[1].href}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/[0.06] px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur transition-colors hover:bg-white/[0.14] sm:w-auto min-[1100px]:h-[clamp(36px,2.55cqw,48px)] min-[1100px]:px-[clamp(18px,1.6cqw,30px)] min-[1100px]:text-[clamp(11.5px,0.9cqw,14px)]"
          >
            {hero.links[1].label}
            <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Container>

      <div aria-hidden className="hidden min-[1100px]:block min-[1100px]:h-[calc(80px+42cqw+8px)] min-[1100px]:shrink-0" />

      <div className="relative z-10 mt-auto w-full">
        <Container>
          <p className="pb-3 text-center text-[12px] text-white/60 min-[1100px]:text-[11.5px]">
            {hero.footnote}
          </p>
        </Container>
        <Container>
          <div className="flex items-center justify-between border-t border-white/15 pb-5 pt-4 text-[12px] uppercase tracking-[0.2em] text-white/65 min-[1100px]:text-[11px]">
            <span>{hero.session}</span>
            <span className="hidden sm:inline">{brand.tagline}</span>
            <span>Karachi</span>
          </div>
        </Container>
      </div>
    </section>
  )
}