import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'

import { Container } from '../components/Container'
import { Link } from '../lib/router'
import { brand, hero } from '../content'

/*
  Home hero. A full-width team photo at its natural 4:3 frame, with no crop,
  zoom, parallax or overlay. The headline, copy and actions sit below it.
*/
export function Hero() {
  const headline = hero.headline.join(' ')

  return (
    <section id="top" className="pt-[72px]">
      <figure className="relative">
        <picture>
          <source
            type="image/webp"
            srcSet="/team/cabinet-1-480.webp 480w, /team/cabinet-1-768.webp 768w, /team/cabinet-1-1280.webp 1280w"
            sizes="100vw"
          />
          <img
            src="/team/cabinet-1-1280.webp"
            width={1280}
            height={960}
            alt={hero.backdropAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-full"
          />
        </picture>
      </figure>

      <Container className="pt-10 sm:pt-16 lg:pt-20">
        <h1
          aria-label={hero.tagline}
          className="fade-up font-display text-[clamp(52px,10.5vw,144px)] font-normal leading-[0.92] tracking-[-0.03em] text-fg"
        >
          <span aria-hidden="true">{headline}</span>
        </h1>

        <div className="mt-10 grid gap-10 border-t border-line pt-8 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:gap-x-6 lg:pt-10">
          <div className="fade-up lg:col-span-6" style={{ '--delay': '120ms' } as CSSProperties}>
            <p className="text-[15px] text-muted">{brand.name}</p>
            <h2 className="mt-4 max-w-[16ch] text-balance font-display text-[clamp(28px,3.4vw,44px)] font-normal leading-[1.08] tracking-[-0.02em] text-fg">
              {hero.title}
            </h2>
            <p className="mt-5 max-w-[46ch] text-pretty text-[17px] leading-[1.75] text-muted sm:text-[19px]">
              {hero.description}
            </p>
            <p className="mt-6 text-[13px] leading-[1.7] text-faint">{hero.footnote}</p>
          </div>

          <div
            className="fade-up flex flex-col gap-8 lg:col-span-5 lg:col-start-8 lg:items-end"
            style={{ '--delay': '220ms' } as CSSProperties}
          >
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a href={hero.links[0].href} className="btn btn-primary">
                {hero.links[0].label}
                <ArrowDown aria-hidden className="arrow arrow-down size-4" />
              </a>
              <Link to={hero.links[1].href} className="btn btn-ghost">
                {hero.links[1].label}
                <ArrowUpRight aria-hidden className="arrow arrow-up-right size-4" />
              </Link>
            </div>
            <div className="flex flex-col gap-1.5 text-[14px] leading-[1.6] text-muted lg:items-end lg:text-right">
              <span>{hero.photoCaption}</span>
              <span>Karachi</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-line py-8 text-[14px] text-faint">
          <span>{hero.session}</span>
          <span className="hidden sm:inline">{brand.tagline}</span>
          <span>Karachi</span>
        </div>
      </Container>
    </section>
  )
}
