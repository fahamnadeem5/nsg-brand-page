import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useState, type CSSProperties } from 'react'

import { Container } from '../components/Container'
import { Parallax } from '../components/Parallax'
import { Link } from '../lib/router'
import { brand, hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

// The headline as words of letters, numbered 0..n so each letter can start
// 30 ms after the one before it.
let letterNumber = 0
const titleLetters = hero.title.split(' ').map((word) =>
  word.split('').map((char) => ({ char, index: letterNumber++ })),
)

// Headline words, each in its own colour, like the Nixor home page line.
const headlineColors = ['text-accent-2', 'text-fg', 'text-accent-2']

// Cabinet photo. If the file is missing, the dark surface still carries the frame.
function CabinetPhoto({ className }: { className?: string }) {
  const [failed] = useState(false)
  if (failed) return null
  return <img src={hero.backdrop} alt={hero.backdropAlt} className={className} />
}

/*
  Home hero, built on the Nixor College home page composition: a large
  lowercase serif headline across the top, then a two-column row with the
  text on the left and the big landscape photo on the right. The NSG red and
  black brand stays. The photo sits in its own column, so it is always whole
  and no text covers a face.
*/
export function Hero() {
  return (
    <section id="top" data-hero className="@container relative isolate overflow-hidden pt-[73px]">
      {/* Content layer: normal scroll speed. It fades out as the backdrop turns light. */}
      <Container className="hero-fade pt-12 sm:pt-16">
        {/* Headline row */}
        <div className="flex items-end justify-between gap-6">
          <h1
            aria-label={hero.tagline}
            className="font-display text-[clamp(56px,9vw,120px)] font-normal leading-[0.9] tracking-[-0.035em] text-fg"
          >
            <span aria-hidden="true">
              {hero.headline.map((word, i) => (
                <span key={word}>
                  <span
                    className={`hero-rise inline-block ${headlineColors[i] ?? 'text-fg'}`}
                    style={{ '--delay': `${120 + i * 90}ms` } as CSSProperties}
                  >
                    {word}
                  </span>
                  {i < hero.headline.length - 1 ? ' ' : null}
                </span>
              ))}
            </span>
          </h1>
          <p className="hidden shrink-0 pb-2 text-right text-[11px] font-medium uppercase leading-[1.7] tracking-[0.2em] text-muted sm:block">
            Nixor Student Government
            <br />
            Session {hero.session.replace('Session ', '')}
          </p>
        </div>

        {/* Copy and photo row */}
        <div className="mt-8 grid items-start gap-8 border-t border-line-strong pt-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-12 lg:pt-12 xl:gap-16">
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted"
            >
              <span aria-hidden className="h-px w-6 bg-accent-2" />
              {brand.name}
            </motion.p>

            <h2 className="mt-4 text-balance text-[32px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[40px]">
              <span aria-hidden="true">
                {titleLetters.map((word, wordIndex) => (
                  <span key={wordIndex}>
                    <span className="inline-block whitespace-nowrap">
                      {word.map((item) => (
                        <span key={item.index} className="hero-letter" style={{ '--i': item.index } as CSSProperties}>
                          {item.char}
                        </span>
                      ))}
                    </span>
                    {wordIndex < titleLetters.length - 1 ? ' ' : null}
                  </span>
                ))}
              </span>
            </h2>

            <p
              className="hero-rise mt-4 max-w-[40ch] text-pretty text-[16px] leading-[1.75] text-muted sm:text-[17px]"
              style={{ '--delay': '520ms' } as CSSProperties}
            >
              {hero.description}
            </p>

            <div
              className="hero-rise mt-8 flex flex-col gap-4 sm:flex-row"
              style={{ '--delay': '660ms' } as CSSProperties}
            >
              <a
                href={hero.links[0].href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-accent px-8 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#a62335]"
              >
                {hero.links[0].label}
                <ArrowDown className="arrow arrow-down size-4" />
              </a>
              <Link
                to={hero.links[1].href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-line-strong bg-transparent px-8 text-[12.5px] font-bold uppercase tracking-[0.1em] text-fg transition-colors hover:border-white/40 hover:bg-white/[0.06]"
              >
                {hero.links[1].label}
                <ArrowUpRight className="arrow arrow-up-right size-4" />
              </Link>
            </div>

            <p className="mt-8 text-[12px] leading-[1.7] text-faint">{hero.footnote}</p>
          </div>

          {/* Foreground layer: faster. ScrollMotion moves this wrapper. */}
          <div className="hero-fg order-1 lg:order-2">
            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease }}
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-line bg-surface">
                <Parallax className="absolute -inset-[6%]" amount={4}>
                  <CabinetPhoto className="block size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]" />
                </Parallax>
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
                <span>{hero.photoCaption}</span>
                <span>Karachi</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Session strip */}
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pb-8 pt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted sm:mt-16">
          <span>{hero.session}</span>
          <span className="hidden sm:inline">{brand.tagline}</span>
          <span>Karachi</span>
        </div>
      </Container>
    </section>
  )
}
