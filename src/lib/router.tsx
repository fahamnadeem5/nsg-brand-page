import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'

// Tiny history router. No dependency: push a path, tell listeners, scroll up.

function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback)
  window.addEventListener('nsg:navigate', callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener('nsg:navigate', callback)
  }
}

export function usePathname() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => '/',
  )
}

export function navigate(to: string) {
  if (to === window.location.pathname + window.location.search + window.location.hash) return
  window.history.pushState(null, '', to)
  window.dispatchEvent(new Event('nsg:navigate'))
  window.scrollTo(0, 0)
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

// A link that stays in the page. Ctrl/middle clicks still open a new tab.
export function Link({ to, onClick, ...props }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handleClick} {...props} />
}
