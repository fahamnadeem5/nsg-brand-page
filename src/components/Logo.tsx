import { cx } from '../lib/cx'
import { brand } from '../content'
import { usePathname } from '../lib/router'

// The NSG logo (shark emblem over the NSG wordmark) sits on a white tile so it
// reads on the dark page, the same way the Nixor College mark did.
export const LOGO_SRC = '/nsg-logo.png'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        'depth relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-white shadow-[0_6px_18px_-8px_rgb(226_55_47/0.7)]',
        className,
      )}
    >
      <img src={LOGO_SRC} alt="" aria-hidden className="size-full object-contain p-0.5" />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  const pathname = usePathname().replace(/\/+$/, '') || '/'
  return (
    <a
      href={pathname === '/' ? '#top' : '/#top'}
      aria-label={brand.name}
      className={cx('inline-flex items-center gap-2.5 text-fg transition-colors hover:text-white', className)}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[16px] font-bold tracking-[0.02em]">{brand.short}</span>
        <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.16em] text-fg/70 md:block">
          {brand.name}
        </span>
      </span>
    </a>
  )
}
