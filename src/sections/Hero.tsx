import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

import { Aurora } from '../components/Aurora'
import { Container } from '../components/Container'
import { brand, hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

// Photo 1 as a translucent backdrop. If the file is not in public/team yet,
// the red aurora and gradients below still carry the hero.
function HeroBackdrop() {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      src={hero.backdrop}
      alt=""
      aria-hidden
      onError={() => setFailed(true)}
      className="absolute inset-0 size-full object-cover object-[50%_32%] opacity-30 saturate-[0.65] contrast-[1.05]"
    />
  )
}

export function Hero() {
  const [line] = hero.title.split(hero.highlight)
  return (
    <section className="relative isolate flex min-h-[92svh] flex-col overflow-hidden pt-32 pb-8 sm:pt-40">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <HeroBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(100%_85%_at_50%_18%,rgb(11_7_7/0.2)_0%,rgb(11_7_7/0.7)_55%,var(--color-bg)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/25 to-bg" />
      </div>
      <Aurora intensity={0.7} />
      <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[720px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative flex flex-1 flex-col justify-center">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="depth relative inline-flex h-8 items-center gap-2 rounded-[12px] bg-white/[0.04] px-3 text-[13px] text-muted backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {hero.badge}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="mt-7 text-[12px] font-medium uppercase tracking-[0.28em] text-fg/70 sm:text-[13px]"
          >
            {hero.name}
          </motion.p>

          <motion.h1
            aria-label={brand.name}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
            className="mt-2 bg-[linear-gradient(180deg,#ffffff_0%,#ffe3df_45%,#ff6b5e_100%)] bg-clip-text text-[clamp(104px,25vw,248px)] font-bold leading-[0.82] tracking-[-0.065em] text-transparent"
          >
            {hero.mark}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-7 max-w-2xl text-balance text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[40px]"
          >
            {line}
            <span className="text-gradient">{hero.highlight}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease }}
            className="mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          >
            <a
              href={hero.links[0].href}
              className="inline-flex h-12 items-center gap-2 rounded-control-lg bg-fg px-6 text-[15px] font-medium text-bg shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_8px_24px_-12px_rgb(255_255_255/0.5)] transition-colors hover:bg-white"
            >
              {hero.links[0].label}
              <ArrowDown className="size-4" />
            </a>
            <a
              href={hero.links[1].href}
              className="depth relative inline-flex h-12 items-center gap-2 rounded-control-lg bg-white/[0.04] px-6 text-[15px] font-medium text-fg backdrop-blur transition-colors hover:bg-white/[0.08]"
            >
              {hero.links[1].label}
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-5 text-[13px] text-faint"
          >
            {hero.footnote}
          </motion.p>
        </div>
      </Container>

      <Container className="relative mt-12">
        <div className="flex items-center justify-between border-t border-line pt-5 text-[12px] uppercase tracking-[0.2em] text-faint">
          <span>{hero.session}</span>
          <span className="hidden sm:inline">{brand.tagline}</span>
          <span>Karachi</span>
        </div>
      </Container>
    </section>
  )
}
