import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { brand, hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

// Cabinet photo fills the hero edge to edge. If the file is missing, the
// warm dark overlay below still carries the text.
function HeroBackdrop() {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      src={hero.backdrop}
      alt={hero.backdropAlt}
      onError={() => setFailed(true)}
      className="absolute inset-0 size-full object-cover object-[50%_38%]"
    />
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        <HeroBackdrop />
        <div className="absolute inset-0 bg-[#1c1514]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,transparent_0%,rgb(11_7_7/0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/70 to-transparent" />
      </div>
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative flex flex-1 flex-col items-center justify-center pt-28 pb-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-[26px] font-bold tracking-[-0.01em] text-white drop-shadow-[0_2px_12px_rgb(0_0_0/0.5)] sm:text-[34px]"
        >
          {hero.tagline}
        </motion.p>
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="mt-3 h-[3px] w-12 rounded-full bg-accent"
        />

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mt-6 max-w-5xl text-balance text-[clamp(40px,7.4vw,92px)] font-bold leading-[1.02] tracking-[-0.035em] text-white drop-shadow-[0_4px_24px_rgb(0_0_0/0.45)]"
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
          className="mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-white/85 sm:text-[18px]"
        >
          {hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href={hero.links[0].href}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_12px_30px_-12px_rgb(226_55_47/0.9)] transition-colors hover:bg-[#f0453d]"
          >
            {hero.links[0].label}
            <ArrowDown className="size-4" />
          </a>
          <a
            href={hero.links[1].href}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/[0.06] px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur transition-colors hover:bg-white/[0.14]"
          >
            {hero.links[1].label}
            <ArrowUpRight className="size-4" />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-[13px] text-white/60"
        >
          {hero.footnote}
        </motion.p>
      </Container>

      <Container className="relative">
        <div className="flex items-center justify-between border-t border-white/15 pb-7 pt-5 text-[12px] uppercase tracking-[0.2em] text-white/65">
          <span>{hero.session}</span>
          <span className="hidden sm:inline">{brand.tagline}</span>
          <span>Karachi</span>
        </div>
      </Container>
    </section>
  )
}
