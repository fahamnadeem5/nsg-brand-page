import { cx } from '../lib/cx'
import { brand } from '../content'

// Shark silhouette taken from the Nixor College logo. Drawn in a 100 x 32 box,
// facing right. Used in maroon on a white tile, like the official logo.
export const SHARK_PATH =
  'M99 14.5C91 11.4 80 9.4 69 8.8C66 6.4 62 3.8 57 2.2C55.5 4.6 53 6.6 50 8.4C43 8.5 36 8.2 29 8.8C22 5.4 14 2.6 5 1C9 4.8 14 9 19 13.4C14.6 18.6 11 24.4 8 30.5C15 27.2 22.6 21.6 29.4 16.8C37 18.4 43 18.8 48 18.9C50.6 22.6 52.4 26.4 54.5 29.8C56.6 26 58.8 22.4 60.6 18.8C74 18.6 88.6 17.2 99 14.5Z'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        'depth relative grid size-8 shrink-0 place-items-center rounded-[11px] bg-white shadow-[0_6px_18px_-8px_rgb(226_55_47/0.7)]',
        className,
      )}
    >
      <svg viewBox="0 0 100 32" className="w-[72%]" fill="#8e1b1b" aria-hidden>
        <path d={SHARK_PATH} />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#" aria-label={brand.name} className={cx('inline-flex items-center gap-2.5 text-fg', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[16px] font-bold tracking-[0.02em]">{brand.short}</span>
        <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.16em] text-muted sm:block">
          {brand.name}
        </span>
      </span>
    </a>
  )
}
