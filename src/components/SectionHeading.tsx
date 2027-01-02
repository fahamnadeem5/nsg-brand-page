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
    <Reveal className={cx('max-w-4xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cx('text-[15px] text-muted', align === 'center' && 'text-center')}>{eyebrow}</p>}
      <h2 className="mt-4 text-balance font-display text-[clamp(36px,5.2vw,72px)] leading-[1.02] tracking-[-0.03em] text-fg">
        {title}
      </h2>
      {description && (
        <p className={cx('mt-5 max-w-[52ch] text-pretty text-[17px] leading-[1.7] text-muted sm:text-[19px]', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
