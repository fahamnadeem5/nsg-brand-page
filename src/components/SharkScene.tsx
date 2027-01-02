import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

import { SHARK_OUTLINE } from './sharkOutline'

// 3D Nixor shark emblem. The silhouette is taken from the official Nixor
// College shark mark, then built as three stacked extruded layers: a carbon
// black body, a thin soft silver edge and a glossy deep crimson face. It sits
// on a transparent WebGL canvas behind the page. On fine pointers the mouse
// turns the emblem; when the mouse stops it settles back to a slow idle. The
// tail bends through a small vertex wave so the mark keeps its own profile.

const SHARK_WIDTH = 5.6
const BASE_YAW = -0.34
const BASE_PITCH = 0.04
const CAMERA_FOV = 30
const TAIL_AMPLITUDE = 0.4

type Shade = {
  scale: number
  depth: number
  bevel: number
  z: number
  color: number
  metalness: number
  roughness: number
  clearcoat: number
  env: number
}

// Back to front. Sizes step out a little so the layers read as an edge.
const LAYERS: Shade[] = [
  { scale: 1.045, depth: 0.16, bevel: 0.07, z: -0.085, color: 0x141012, metalness: 0.55, roughness: 0.42, clearcoat: 0.2, env: 0.7 },
  { scale: 1.02, depth: 0.12, bevel: 0.065, z: -0.015, color: 0xa6a6a6, metalness: 0.95, roughness: 0.26, clearcoat: 0, env: 1.1 },
  { scale: 1, depth: 0.11, bevel: 0.07, z: 0.035, color: 0xffffff, metalness: 0.38, roughness: 0.22, clearcoat: 1, env: 1.2 },
]

function buildGeometry(scale: number, depth: number, bevel: number) {
  const shape = new THREE.Shape()
  SHARK_OUTLINE.forEach(([x, y], i) => {
    const px = x * SHARK_WIDTH * scale
    const py = y * SHARK_WIDTH * scale
    if (i === 0) shape.moveTo(px, py)
    else shape.lineTo(px, py)
  })
  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 1,
  })
  // Center the slab on z = 0.
  geometry.translate(0, 0, -depth / 2)
  return geometry
}

// Bend the tail in local z with a slow travelling wave. The phase follows the
// unscaled x, so all three layers bend together.
function addTailWave(material: THREE.MeshPhysicalMaterial, uTime: { value: number }, scale: number) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime
    shader.vertexShader =
      'uniform float uTime;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float sharkX = transformed.x / ${scale.toFixed(4)};
        float sharkTail = 1.0 - smoothstep(-2.74, -0.28, sharkX);
        float sharkWave = uTime * 1.45 + sharkX * 1.35;
        transformed.z += sin(sharkWave) * sharkTail * sharkTail * ${TAIL_AMPLITUDE.toFixed(3)};
        transformed.y += cos(sharkWave * 0.85) * sharkTail * sharkTail * ${(TAIL_AMPLITUDE * 0.22).toFixed(3)};`,
      )
  }
  material.customProgramCacheKey = () => `nixor-shark-${scale}`
}

export default function SharkScene({ onReady }: { onReady: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const readyRef = useRef(onReady)
  readyRef.current = onReady

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    // The emblem turns slowly, so it does not need a full 60 fps redraw. Phones
    // get a lower pixel ratio too: the canvas is half dimmed there, and fewer
    // pixels fill means less GPU work while the page scrolls.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const coarse = !finePointer.matches
    const MAX_FPS = coarse ? 24 : 30
    const MIN_FRAME_MS = 1000 / MAX_FPS
    const MAX_PIXEL_RATIO = coarse ? 1.25 : 1.5

    let disposed = false
    let raf = 0
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO))
    renderer.domElement.className = 'shark-canvas'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 80)
    camera.position.set(0, 0, 12)
    camera.lookAt(0, 0, 0)

    // Soft studio reflections, so the lacquer face has a wet, lit surface.
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = envTarget.texture
    scene.environmentIntensity = 0.5

    // Low-key light: silver key, crimson rim from behind, a small crimson
    // bounce below. No bloom and no glow.
    const hemi = new THREE.HemisphereLight(0x99a2ab, 0x100607, 0.5)
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 5, 7)
    const fill = new THREE.DirectionalLight(0x8f99a3, 0.6)
    fill.position.set(-6, 0, 6)
    const silverEdge = new THREE.DirectionalLight(0xa6a6a6, 2.4)
    silverEdge.position.set(-5, 4, -5)
    const crimsonRim = new THREE.DirectionalLight(0xc21d24, 7)
    crimsonRim.position.set(-4, -2, -5)
    const crimsonLow = new THREE.DirectionalLight(0x991f2b, 3)
    crimsonLow.position.set(2, -5, 4)
    scene.add(hemi, key, fill, silverEdge, crimsonRim, crimsonLow)

    // Pivot holds the emblem so we can move and turn it as one group.
    const pivot = new THREE.Group()
    pivot.rotation.order = 'YXZ'
    scene.add(pivot)

    const uTime = { value: 0 }
    const geometries: THREE.BufferGeometry[] = []
    const materials: THREE.MeshPhysicalMaterial[] = []
    const emblem = new THREE.Group()

    for (const layer of LAYERS) {
      const geometry = buildGeometry(layer.scale, layer.depth, layer.bevel)
      const isFace = layer.scale === 1
      if (isFace) {
        // Face gradient: deep crimson at the belly, brighter red along the
        // back and fins, so the mark reads as a lit solid and not a flat fill.
        const position = geometry.getAttribute('position')
        const colors = new Float32Array(position.count * 3)
        const belly = new THREE.Color(0x6f0a12)
        const mid = new THREE.Color(0x9a1822)
        const back = new THREE.Color(0xd22a33)
        const shade = new THREE.Color()
        for (let i = 0; i < position.count; i++) {
          const t = THREE.MathUtils.clamp((position.getY(i) + 1.15) / 2.25, 0, 1)
          if (t < 0.5) shade.copy(belly).lerp(mid, t / 0.5)
          else shade.copy(mid).lerp(back, (t - 0.5) / 0.5)
          colors[i * 3] = shade.r
          colors[i * 3 + 1] = shade.g
          colors[i * 3 + 2] = shade.b
        }
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      }
      const material = new THREE.MeshPhysicalMaterial({
        color: layer.color,
        vertexColors: isFace,
        metalness: layer.metalness,
        roughness: layer.roughness,
        clearcoat: layer.clearcoat,
        clearcoatRoughness: 0.16,
        envMapIntensity: layer.env,
        sheen: 0.25,
        sheenColor: new THREE.Color(0xff8a80),
        sheenRoughness: 0.5,
      })
      addTailWave(material, uTime, layer.scale)
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.z = layer.z
      mesh.frustumCulled = false
      emblem.add(mesh)
      geometries.push(geometry)
      materials.push(material)
    }
    pivot.add(emblem)

    // Mouse target: -1..1 on each axis.
    const pointer = { x: 0, y: 0, lastMove: -Infinity }
    let touchMode = coarse

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
      pointer.lastMove = performance.now()
    }
    const onPointerLeave = () => {
      pointer.lastMove = -Infinity
      pointer.x = 0
      pointer.y = 0
    }
    const onMediaChange = () => {
      touchMode = !finePointer.matches
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    finePointer.addEventListener('change', onMediaChange)

    let baseX = 1.9
    let baseY = 0.35

    function resize() {
      const width = host!.clientWidth || window.innerWidth
      const height = host!.clientHeight || window.innerHeight
      renderer.setSize(width, height, false)
      const aspect = width / Math.max(height, 1)
      camera.aspect = aspect
      camera.updateProjectionMatrix()

      // Fit the emblem in view on wide screens; keep it whole on tall ones.
      const desiredWidth = aspect < 0.75 ? 8.2 : aspect < 1.15 ? 8.6 : 10.6
      const tanHalf = Math.tan((CAMERA_FOV * Math.PI) / 360)
      camera.position.z = THREE.MathUtils.clamp(desiredWidth / (2 * tanHalf * aspect), 9.5, 30)
      camera.lookAt(0, 0, 0)

      // Centre the emblem in the view on every screen size.
      baseX = 0
      baseY = 0
    }
    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    // Pause while a full-screen cover hides the layer or the tab is hidden.
    let covered = false
    let pageVisible = !document.hidden
    let onScreen = true
    const coverObserver = new IntersectionObserver(
      (entries) => {
        covered = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.88)
        syncLoop()
      },
      { threshold: [0, 0.5, 0.88, 1] },
    )
    const observeCovers = () => {
      coverObserver.disconnect()
      covered = false
      document.querySelectorAll('[data-shark-cover]').forEach((el) => coverObserver.observe(el))
    }
    observeCovers()

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting)
        syncLoop()
      },
      { threshold: 0 },
    )
    visibilityObserver.observe(host)

    const onVisibility = () => {
      pageVisible = !document.hidden
      syncLoop()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('nsg:navigate', observeCovers)

    const clock = new THREE.Clock()
    const state = { yaw: 0, pitch: 0, activity: 0 }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lastDraw = -Infinity

    const frame = (stamp: number) => {
      raf = 0
      if (disposed || covered || !pageVisible || !onScreen || prefersReduced.matches) return
      raf = requestAnimationFrame(frame)
      if (stamp - lastDraw < MIN_FRAME_MS) return
      lastDraw = stamp

      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      const now = performance.now()
      uTime.value = t

      // Activity fades out after the mouse stops, so the emblem settles.
      const moving = finePointer.matches && now - pointer.lastMove < 2600 ? 1 : 0
      state.activity += (moving - state.activity) * (1 - Math.exp(-dt * 1.5))

      let targetYaw: number
      let targetPitch: number
      if (touchMode || !finePointer.matches) {
        // Touch and coarse pointers: slow turn on its own.
        targetYaw = Math.sin(t * 0.24) * 0.22
        targetPitch = Math.sin(t * 0.18) * 0.05
      } else {
        targetYaw = pointer.x * 0.46 * state.activity + Math.sin(t * 0.3) * 0.055 * (1 - state.activity)
        targetPitch = pointer.y * 0.2 * state.activity + Math.sin(t * 0.22) * 0.025 * (1 - state.activity)
      }

      const follow = 1 - Math.exp(-dt * 3.0)
      state.yaw += (targetYaw - state.yaw) * follow
      state.pitch += (targetPitch - state.pitch) * follow

      pivot.rotation.y = BASE_YAW + state.yaw
      pivot.rotation.x = BASE_PITCH + state.pitch
      pivot.rotation.z = Math.sin(t * 0.2) * 0.02
      pivot.position.x = baseX + Math.sin(t * 0.23) * 0.12
      pivot.position.y = baseY + Math.sin(t * 0.31) * 0.07

      renderer.render(scene, camera)
    }

    const syncLoop = () => {
      if (disposed) return
      const shouldRun = !covered && pageVisible && onScreen && !prefersReduced.matches
      if (shouldRun && !raf) {
        clock.getDelta()
        lastDraw = -Infinity
        raf = requestAnimationFrame(frame)
      } else if (!shouldRun && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const onReducedChange = () => syncLoop()
    prefersReduced.addEventListener('change', onReducedChange)

    // Draw one still frame now, so the static image can fade out.
    renderer.render(scene, camera)
    readyRef.current()
    syncLoop()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      finePointer.removeEventListener('change', onMediaChange)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('nsg:navigate', observeCovers)
      prefersReduced.removeEventListener('change', onReducedChange)
      resizeObserver.disconnect()
      coverObserver.disconnect()
      visibilityObserver.disconnect()
      for (const geometry of geometries) geometry.dispose()
      for (const material of materials) material.dispose()
      envTarget.texture.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="shark-canvas-host" />
}
