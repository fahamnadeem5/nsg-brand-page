import { useEffect } from 'react'

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

// Scroll-linked page motion. It does no work while the page is still.
// One passive scroll listener schedules a single requestAnimationFrame, and
// the frame writes only transform and opacity on a few elements:
//   - background layers (shark backdrop): slow drift
//   - hero foreground (cabinet photo): faster drift
//   - pinned quick-link tiles: focus follows the pinned stage
// Layout values are measured once and again only when the page box changes,
// so no layout is read inside the scroll frame. The background stays dark and
// the shark stays visible. Under reduced motion nothing runs and every
// element sits in its resting state.
export function ScrollMotion() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let enabled = !motionQuery.matches

    const hero = document.querySelector<HTMLElement>('[data-hero]')
    const pinWrap = document.querySelector<HTMLElement>('[data-pin-wrap]')
    const pinStage = document.querySelector<HTMLElement>('[data-pin-stage]')
    const tiles = Array.from(document.querySelectorAll<HTMLElement>('[data-pin-tile]'))
    const baseLayers = Array.from(document.querySelectorAll<HTMLElement>('.shark-atmosphere, .shark-fallback'))
    // The 3D canvas host is created by the lazy scene, so it is looked up when needed.
    let canvasHost: HTMLElement | null = null
    const fgLayer = document.querySelector<HTMLElement>('.hero-fg')

    let frame = 0
    let resizeFrame = 0

    // Cached layout. Measured on mount, then on resize, font load or body resize.
    let spanMax = 0
    let pinStart = 0
    let pinTravel = 0
    let measured = false

    // Last values written, so a frame skips work when nothing changed.
    let lastSpan = -1
    let lastPin = -1

    const clear = () => {
      for (const el of baseLayers) el.style.removeProperty('transform')
      canvasHost?.style.removeProperty('transform')
      if (fgLayer) fgLayer.style.removeProperty('transform')
      for (const tile of tiles) {
        tile.style.removeProperty('transform')
        tile.style.removeProperty('opacity')
      }
      lastSpan = -1
      lastPin = -1
    }

    const flush = () => {
      frame = 0
      if (!enabled || !measured) return
      const y = window.scrollY

      // Three layers, three speeds.
      // Background (shark backdrop): slow. It drifts down behind the page.
      // Content: normal speed. The browser scrolls it; no transform is set.
      // Foreground (cabinet photo): faster. It rises ahead of the scroll.
      const span = Math.min(y, spanMax)
      if (span !== lastSpan) {
        lastSpan = span
        if (!canvasHost || !canvasHost.isConnected) {
          canvasHost = document.querySelector<HTMLElement>('.shark-canvas-host')
        }
        const bg = `translate3d(0, ${(span * 0.14).toFixed(2)}px, 0)`
        for (const el of baseLayers) el.style.transform = bg
        if (canvasHost) canvasHost.style.transform = bg
        if (fgLayer) fgLayer.style.transform = `translate3d(0, ${(-span * 0.2).toFixed(2)}px, 0)`
      }

      // Pinned next section. While the stage holds for one screen, the
      // focus moves from tile to tile. Transform and opacity only.
      if (pinTravel > 0 && tiles.length > 0) {
        const progress = clamp01((y - pinStart) / pinTravel)
        if (progress !== lastPin) {
          lastPin = progress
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

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(flush)
    }

    const measure = () => {
      if (!enabled) return
      const y = window.scrollY
      spanMax = (hero?.offsetHeight || window.innerHeight) * 1.15
      if (pinWrap && pinStage && tiles.length > 0) {
        // The stage sticks below the fixed navbar, so pinning starts at its top offset.
        const stickyTop = Number.parseFloat(getComputedStyle(pinStage).top) || 0
        pinTravel = Math.max(0, pinWrap.offsetHeight - pinStage.offsetHeight)
        pinStart = pinWrap.getBoundingClientRect().top + y - stickyTop
      } else {
        pinTravel = 0
      }
      measured = true
      lastSpan = -1
      lastPin = -1
      schedule()
    }

    const onScroll = () => {
      if (!enabled) return
      schedule()
    }
    const onResize = () => {
      if (resizeFrame) return
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0
        measure()
      })
    }
    const onVisibility = () => {
      if (!document.hidden && enabled) schedule()
    }
    const onMotionChange = () => {
      enabled = !motionQuery.matches
      if (enabled) {
        measure()
      } else {
        if (frame) cancelAnimationFrame(frame)
        if (resizeFrame) cancelAnimationFrame(resizeFrame)
        frame = 0
        resizeFrame = 0
        clear()
      }
    }

    motionQuery.addEventListener('change', onMotionChange)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    // The page box changes when fonts load, content changes or the screen resizes.
    let layoutObserver: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      layoutObserver = new ResizeObserver(onResize)
      layoutObserver.observe(document.body)
    }
    document.fonts?.ready.then(onResize).catch(() => {})

    measure()

    return () => {
      if (frame) cancelAnimationFrame(frame)
      if (resizeFrame) cancelAnimationFrame(resizeFrame)
      layoutObserver?.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      clear()
    }
  }, [])

  return null
}
