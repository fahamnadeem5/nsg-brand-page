import { useEffect, useRef, useState } from 'react'

// Shark-fin cursor. It runs only on devices with a fine pointer, and only
// when reduced motion is off. Over links, buttons and fields the fin fades
// out and the native cursor shows, so it never hides text or controls.
// One fixed element follows the pointer with a light ease on a transform.

const INTERACTIVE =
  'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor-hover]'

export function SharkCursor() {
  const [enabled, setEnabled] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      const on = pointerQuery.matches && !motionQuery.matches
      setEnabled(on)
      document.documentElement.classList.toggle('nsg-cursor', on)
    }
    update()
    pointerQuery.addEventListener('change', update)
    motionQuery.addEventListener('change', update)
    return () => {
      pointerQuery.removeEventListener('change', update)
      motionQuery.removeEventListener('change', update)
      document.documentElement.classList.remove('nsg-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const node = ref.current
    if (!node) return

    let frame = 0
    let targetX = -100
    let targetY = -100
    let x = -100
    let y = -100
    let placed = false

    const draw = () => {
      frame = 0
      x += (targetX - x) * 0.35
      y += (targetY - y) * 0.35
      if (Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1) {
        x = targetX
        y = targetY
      } else {
        frame = requestAnimationFrame(draw)
      }
      node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      targetX = event.clientX
      targetY = event.clientY
      if (!placed) {
        placed = true
        x = targetX
        y = targetY
      }
      node.classList.add('is-visible')
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const target = event.target as Element | null
      node.classList.toggle('is-over', Boolean(target?.closest?.(INTERACTIVE)))
    }

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      node.classList.add('is-down')
    }

    const onUp = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      node.classList.remove('is-down')
    }

    const onLeave = () => node.classList.remove('is-visible')
    const onEnter = () => {
      if (placed) node.classList.add('is-visible')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.documentElement.addEventListener('pointerenter', onEnter)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.removeEventListener('pointerenter', onEnter)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={ref} className="shark-cursor" aria-hidden="true">
      <svg viewBox="0 0 32 36" width="22" height="25" focusable="false">
        <path
          className="shark-cursor-fin"
          d="M13.6 3.1 C14.6 2.5 15.6 2.8 16.1 3.9 C18.6 10.2 24.4 22.3 29.6 31.4 C30.2 32.5 29.4 33.4 28.1 33.3 L6.2 33.3 C4.8 33.3 4.2 32.2 4.8 31 C7.6 25.6 10.9 14.1 12.5 4.8 C12.8 3.9 13.1 3.4 13.6 3.1 Z"
        />
      </svg>
    </div>
  )
}
