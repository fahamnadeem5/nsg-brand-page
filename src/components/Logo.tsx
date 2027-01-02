import { cx } from '../lib/cx'
import { brand } from '../content'
import { usePathname } from '../lib/router'

// The NSG logo (shark emblem over the NSG wordmark) sits on a light tile so it
// reads on the dark page, the same way the Nixor College mark did.
export const LOGO_SRC = '/nsg-logo-256.webp'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        'relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-brand bg-[#f0ece8]',
        className,
      )}
    >
      <img
        src="/nsg-logo-128.webp"
        srcSet="/nsg-logo-128.webp 128w, /nsg-logo-256.webp 256w"
        sizes="72px"
        width={128}
        height={128}
        alt=""
        aria-hidden
        decoding="async"
        className="size-full object-contain p-0.5"
      />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  const pathname = usePathname().replace(/\/+$/, '') || '/'
  return (
    <a
      href={pathname === '/' ? '#top' : '/#top'}
      aria-label={brand.name}
      className={cx('inline-flex items-center gap-3 text-fg transition-colors hover:text-white', className)}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-[0.02em]">{brand.short}</span>
        <span className="mt-1 hidden text-[11px] text-muted md:block">{brand.name}</span>
      </span>
    </a>
  )
}
