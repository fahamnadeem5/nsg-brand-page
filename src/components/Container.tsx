import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

// One grid for the whole site: a 1200px column with even side padding that
// also clears phone notches and rounded screen corners (see .site-container).
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('site-container', className)}>{children}</div>
}
