import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <Reveal className={cx('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cx(
            'flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted',
            align === 'center' && 'justify-center',
          )}
        >
          <span aria-hidden className="h-px w-6 bg-accent-2" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 text-balance font-display text-[clamp(38px,5.8vw,68px)] font-normal leading-[0.98] tracking-[-0.03em] text-fg">
        {title}
      </h2>
      {description && <p className="mt-4 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>}
    </Reveal>
  )
}
