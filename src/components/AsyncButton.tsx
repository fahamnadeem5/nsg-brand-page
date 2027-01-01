import { Check, LoaderCircle, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'

// A button for actions that take time. It shows loading, then success or an
// error inside the button itself. No click on the site is slow today, so this
// is ready to use for the first action that needs it.
type State = 'idle' | 'loading' | 'success' | 'error'

type AsyncButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'children'> & {
  children: ReactNode
  onAction: () => Promise<void>
  loadingLabel?: string
  successLabel?: string
  errorLabel?: string
}

export function AsyncButton({
  children,
  onAction,
  loadingLabel = 'Working…',
  successLabel = 'Done',
  errorLabel = 'Something went wrong. Try again.',
  className,
  ...props
}: AsyncButtonProps) {
  const [state, setState] = useState<State>('idle')
  const resetTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    },
    [],
  )

  async function run() {
    if (state === 'loading') return
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    setState('loading')
    try {
      await onAction()
      setState('success')
      resetTimer.current = window.setTimeout(() => setState('idle'), 2000)
    } catch {
      setState('error')
    }
  }

  return (
    <button
      type="button"
      {...props}
      onClick={run}
      disabled={state === 'loading' || props.disabled}
      aria-busy={state === 'loading'}
      data-state={state}
      className={`async-button ${className ?? ''}`}
    >
      <span aria-live="polite" className="inline-flex items-center gap-2">
        {state === 'loading' && <LoaderCircle aria-hidden className="spinner size-4 shrink-0" />}
        {state === 'success' && <Check aria-hidden className="size-4 shrink-0" />}
        {state === 'error' && <TriangleAlert aria-hidden className="size-4 shrink-0" />}
        {state === 'idle' && children}
        {state === 'loading' && loadingLabel}
        {state === 'success' && successLabel}
        {state === 'error' && errorLabel}
      </span>
    </button>
  )
}
