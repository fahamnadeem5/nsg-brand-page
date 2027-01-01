import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useState, type CSSProperties } from 'react'

import { Container } from '../components/Container'
import { Link } from '../lib/router'
import { brand, hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

// The headline as words of letters, numbered 0..n so each letter can start
// 30 ms after the one before it.
let letterNumber = 0
const titleLetters = hero.title.split(' ').map((word) =>
  word.split('').map((char) => ({ char, index: letterNumber++ })),
)

// Cabinet photo. If the file is missing, the dark overlay still carries the text.
function CabinetPhoto({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      src={hero.backdrop}
      alt={hero.backdropAlt}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}

/*
  The cabinet photo is 1280x960 (4:3) and shows as a translucent backdrop
  behind the copy, as in the first version. It is 73px tall at the top for
  the solid navbar. With two rows of people, the standing row's faces end at
  47% of the photo and the seated row's heads start at 62%. On wide screens
  the photo spans the hero at its natural aspect (height 75cqw), so the rows
  sit at fixed positions in cqw: faces end at 73px + 18.4cqw, the seated row
  starts at 73px + 29.6cqw, and the seated chins end at 73px + 42cqw. The
  heading block sits in the clear band between the rows, and the actions dock
  sits below the seated row, so no text covers a face. On narrow screens the
  photo is a band below the navbar and the text follows it on the dark
  background.
*/
export function Hero() {
  return (
    <section
      id="top"
      data-shark-cover
      className="@container relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-bg pt-[73px]"
    >
      {/* Narrow screens: photo band at the top, full height of the group. */}
      <div
        aria-hidden
        className="relative h-[max(calc(48svh_-_73px),42cqw)] w-full shrink-0 overflow-hidden min-[1100px]:hidden"
      >
        <CabinetPhoto className="absolute inset-0 size-full object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-[#1c1514]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_35%,transparent_0%,rgb(11_7_7/0.5)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </div>

      {/* Wide screens: full-bleed photo, anchored so the faces sit above the copy. */}
      <div aria-hidden className="absolute inset-0 hidden min-[1100px]:block">
        <CabinetPhoto className="pointer-events-none absolute left-0 top-[calc(73px_-_16.875cqw)] h-auto w-full max-w-none select-none" />
        <div className="absolute inset-0 bg-[#1c1514]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,transparent_0%,rgb(11_7_7/0.55)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 top-[calc(73px_+_38cqw)] bg-[linear-gradient(to_bottom,transparent_0%,var(--color-bg)_40%,var(--color-bg)_100%)]" />
      </div>

      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      {/* Copy: flows under the photo band on narrow screens, sits in the clear
          band between the two rows of people on wide screens. */}
      <Container className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-5 pt-6 text-center sm:px-8 min-[1100px]:absolute min-[1100px]:inset-x-0 min-[1100px]:top-[calc(73px_+_18.75cqw)] min-[1100px]:flex-none min-[1100px]:py-0">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-[22px] font-bold leading-[1.15] tracking-[-0.01em] text-white drop-shadow-[0_2px_12px_rgb(0_0_0/0.55)] sm:text-[26px] min-[1100px]:text-[clamp(17px,1.3cqw,28px)] min-[1100px]:leading-[1.2]"
        >
          {hero.tagline}
        </motion.p>
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="mt-2.5 h-[3px] w-10 rounded-full bg-accent min-[1100px]:mt-[0.32cqw] min-[1100px]:w-[clamp(34px,2.4cqw,56px)]"
        />

        <h1
          aria-label={hero.title}
          className="mt-3 text-balance text-[clamp(32px,6vw,52px)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgb(0_0_0/0.5)] min-[1100px]:mt-[0.45cqw] min-[1100px]:whitespace-nowrap min-[1100px]:text-[clamp(30px,2.85cqw,58px)] min-[1100px]:leading-none"
        >
          <span aria-hidden="true">
            {titleLetters.map((word, wordIndex) => (
              <span key={wordIndex}>
                <span className="inline-block whitespace-nowrap">
                  {word.map((item) => (
                    <span
                      key={item.index}
                      className="hero-letter"
                      style={{ '--i': item.index } as CSSProperties}
                    >
                      {item.char}
                    </span>
                  ))}
                </span>
                {wordIndex < titleLetters.length - 1 ? ' ' : null}
              </span>
            ))}
          </span>
        </h1>

        <p
          className="hero-rise mt-3 max-w-[36ch] text-pretty text-[15px] leading-relaxed text-white/85 sm:max-w-xl sm:text-[16px] min-[1100px]:mt-[0.35cqw] min-[1100px]:max-w-[70ch] min-[1100px]:text-[clamp(13px,0.95cqw,18px)] min-[1100px]:leading-[1.5]"
          style={{ '--delay': '660ms' } as CSSProperties}
        >
          {hero.description}
        </p>

        <div
          className="hero-rise mt-5 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row min-[1100px]:mt-[0.7cqw] min-[1100px]:gap-2.5"
          style={{ '--delay': '840ms' } as CSSProperties}
        >
          <a
            href={hero.links[0].href}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_12px_30px_-12px_rgb(226_55_47/0.9)] transition-colors hover:bg-[#f0453d] sm:w-auto min-[1100px]:h-[clamp(36px,2.55cqw,48px)] min-[1100px]:px-[clamp(18px,1.6cqw,30px)] min-[1100px]:text-[clamp(11.5px,0.9cqw,14px)]"
          >
            {hero.links[0].label}
            <ArrowDown className="arrow arrow-down size-4" />
          </a>
          <Link
            to={hero.links[1].href}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/[0.06] px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur transition-colors hover:bg-white/[0.14] sm:w-auto min-[1100px]:h-[clamp(36px,2.55cqw,48px)] min-[1100px]:px-[clamp(18px,1.6cqw,30px)] min-[1100px]:text-[clamp(11.5px,0.9cqw,14px)]"
          >
            {hero.links[1].label}
            <ArrowUpRight className="arrow arrow-up-right size-4" />
          </Link>
        </div>
      </Container>

      {/* Wide screens: holds the dock below the seated row so it never covers a face. */}
      <div aria-hidden className="hidden min-[1100px]:block min-[1100px]:h-[calc(73px_+_42cqw_+_8px)] min-[1100px]:shrink-0" />

      <div className="relative z-10 mt-auto w-full">
        <Container>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pb-3 text-center text-[12px] text-white/60 min-[1100px]:text-[11.5px]"
          >
            {hero.footnote}
          </motion.p>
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
