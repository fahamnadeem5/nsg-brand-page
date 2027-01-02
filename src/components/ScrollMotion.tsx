import { useEffect } from 'react'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (t: number) => t * t * (3 - 2 * t)

// One requestAnimationFrame loop ties the page motion to the scroll position.
// It writes only transform and opacity: CSS variables for the backdrop, the
// hero fade and the layer speeds, plus inline transforms on the pinned tiles.
// It never blocks or changes normal scrolling. Under reduced motion it does
// nothing, so every section shows in its resting state.
export function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let enabled = !motionQuery.matches
    let frame = 0
    let lastY = Number.NaN

    const hero = document.querySelector<HTMLElement>('[data-hero]')
    const pinWrap = document.querySelector<HTMLElement>('[data-pin-wrap]')
    const pinStage = document.querySelector<HTMLElement>('[data-pin-stage]')
    const tiles = Array.from(document.querySelectorAll<HTMLElement>('[data-pin-tile]'))

    const clear = () => {
      root.style.removeProperty('--nsg-light')
      root.style.removeProperty('--nsg-bg-shift')
      root.style.removeProperty('--nsg-fg-shift')
      root.style.removeProperty('--nsg-hero-fade')
      for (const tile of tiles) {
        tile.style.removeProperty('transform')
        tile.style.removeProperty('opacity')
      }
      lastY = Number.NaN
    }

    const apply = (y: number) => {
      const heroH = hero?.offsetHeight || window.innerHeight

      // 1. Backdrop from dark to light as the visitor leaves the first
      // screen. A pure function of scroll position, so it runs backward too.
      const leave = clamp01(y / Math.max(heroH, 1))
      const light = smooth(clamp01((leave - 0.3) / 0.62))
      root.style.setProperty('--nsg-light', light.toFixed(3))

      // 2. Three layers, three speeds.
      // Background (shark backdrop): slow. It drifts down behind the page.
      const span = Math.min(y, heroH * 1.15)
      root.style.setProperty('--nsg-bg-shift', `${(span * 0.14).toFixed(2)}px`)
      // Content: normal speed. The browser scrolls it; no transform is set.
      // Foreground (cabinet photo): faster. It rises ahead of the scroll.
      root.style.setProperty('--nsg-fg-shift', `${(-span * 0.2).toFixed(2)}px`)

      // Hero copy fades out before the backdrop turns light, so the light
      // text never sits on a mid-tone background.
      const fade = 1 - smooth(clamp01((leave - 0.12) / 0.24))
      root.style.setProperty('--nsg-hero-fade', fade.toFixed(3))

      // 3. Pinned next section. While the stage holds for one screen, the
      // focus moves from tile to tile. Transform and opacity only.
      if (pinWrap && pinStage && tiles.length > 0) {
        const rect = pinWrap.getBoundingClientRect()
        const travel = pinWrap.offsetHeight - pinStage.offsetHeight
        if (travel > 0) {
          // The stage sticks below the fixed navbar, so pinning starts at its top offset.
          const stickyTop = Number.parseFloat(getComputedStyle(pinStage).top) || 0
          const progress = clamp01((stickyTop - rect.top) / travel)
          const focus = progress * (tiles.length - 1)
          for (let i = 0; i < tiles.length; i++) {
            const near = clamp01(1 - Math.abs(i - focus))
            const tile = tiles[i]
            tile.style.transform = `translate3d(0, ${(-10 * near).toFixed(2)}px, 0) scale(${(0.94 + 0.06 * near).toFixed(4)})`
            tile.style.opacity = (0.66 + 0.34 * near).toFixed(3)
          }
        }
      }
    }

    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (!enabled) return
      const y = window.scrollY
      if (y === lastY) return
      lastY = y
      apply(y)
    }

    const onMotionChange = () => {
      enabled = !motionQuery.matches
      if (enabled) lastY = Number.NaN
      else clear()
    }
    const onResize = () => {
      lastY = Number.NaN
    }

    motionQuery.addEventListener('change', onMotionChange)
    window.addEventListener('resize', onResize, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      motionQuery.removeEventListener('change', onMotionChange)
      window.removeEventListener('resize', onResize)
      clear()
    }
  }, [])

  return null
}
