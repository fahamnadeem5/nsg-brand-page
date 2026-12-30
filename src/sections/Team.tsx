import { useState } from 'react'

import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { team } from '../content'
import { cx } from '../lib/cx'

export function Team() {
  return (
    <section id="team" className="scroll-mt-24 border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={team.eyebrow} title={team.title} description={team.description} />

        <div className="mt-12 grid gap-4 md:grid-cols-[1.35fr_1fr] md:items-start">
          {team.photos.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 0.1}>
              <figure className="depth relative overflow-hidden rounded-card bg-surface shadow-glow">
                <TeamPhoto src={photo.src} alt={photo.alt} tall={photo.tall} />
                <figcaption className="flex items-center justify-between gap-4 border-t border-line px-5 py-3.5 text-[13px] text-muted">
                  <span>{photo.caption}</span>
                  <span className="shrink-0 text-faint">{team.captionNote}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {team.roles.map((role) => (
              <li
                key={role}
                className="depth rounded-[12px] bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-fg/90"
              >
                {role}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}

function TeamPhoto({ src, alt, tall }: { src: string; alt: string; tall?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={cx('relative w-full overflow-hidden bg-surface-2', tall ? 'aspect-[3/4]' : 'aspect-[4/3]')}>
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <LogoMark className="size-10 opacity-70" />
          <p className="text-[14px] text-muted">Photo missing on this computer.</p>
          <p className="text-[13px] text-faint">
            Save it in the project as <code className="text-fg/80">{src}</code>
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </div>
  )
}
