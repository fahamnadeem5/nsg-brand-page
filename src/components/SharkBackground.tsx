import { lazy, Suspense, useEffect, useState } from 'react'

// Fixed background layer. The 3D scene loads only when it can run (WebGL and
// motion allowed). Reduced motion or a missing WebGL context shows a static
// image of the same Nixor shark emblem. It never takes pointer events.

const SharkScene = lazy(() => import('./SharkScene'))
const FALLBACK_SRC = '/models/nixor-shark-fallback.webp'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function SharkBackground() {
  const [canRun3D, setCanRun3D] = useState(false)
  const [ready, setReady] = useState(false)
  const [fallbackFailed, setFallbackFailed] = useState(false)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setCanRun3D(!motionQuery.matches && supportsWebGL())
      if (motionQuery.matches) setReady(false)
    }
    update()
    motionQuery.addEventListener('change', update)
    return () => motionQuery.removeEventListener('change', update)
  }, [])

  return (
    <div aria-hidden="true" className="shark-layer">
      <div className="shark-atmosphere" />
      {!fallbackFailed && (
        <img
          src={FALLBACK_SRC}
          alt=""
          className={`shark-fallback ${ready ? 'is-hidden' : ''}`}
          loading="eager"
          decoding="async"
          onError={() => setFallbackFailed(true)}
        />
      )}
      {canRun3D && (
        <Suspense fallback={null}>
          <SharkScene onReady={() => setReady(true)} />
        </Suspense>
      )}
      <div className="shark-veil" />
      {/* Light end of the scroll backdrop. Opacity is set by ScrollMotion. */}
      <div className="scroll-light" />
    </div>
  )
}
