import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

// One grid for the whole site: a 1200px column with even side padding.
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-[1200px] px-6 sm:px-10', className)}>{children}</div>
}
