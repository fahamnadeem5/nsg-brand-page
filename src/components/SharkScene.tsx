import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

// Interactive 3D great white shark. A transparent WebGL canvas behind the page.
// On fine pointers the mouse steers the head; when the mouse stops, the shark
// drifts back to a slow idle swim. Touch devices get a slow swim on their own.
// "Great White Shark" by vinish.dev (CC BY 4.0) — see the footer credit.

const MODEL_URL = '/models/great-white-shark.glb'
const SHARK_LENGTH = 6.4
const BASE_YAW = -1.12
const BASE_PITCH = 0.03
const CAMERA_FOV = 34

export default function SharkScene({ onReady }: { onReady: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const readyRef = useRef(onReady)
  readyRef.current = onReady

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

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
    renderer.toneMappingExposure = 0.88
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.domElement.className = 'shark-canvas'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0b0707, 0.028)

    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 80)
    camera.position.set(0, 0.6, 11)
    camera.lookAt(0, 0, 0)

    // Soft studio reflections for wet skin.
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = envTarget.texture
    scene.environmentIntensity = 0.24

    // Soft silver key and fill, silver back edge, deep crimson rim. Low key,
    // so the shark sits in the dark scene and never glows.
    const hemi = new THREE.HemisphereLight(0x8f99a3, 0x08080a, 0.38)
    const key = new THREE.DirectionalLight(0xdfe5ea, 1.55)
    key.position.set(4, 6, 6)
    const fill = new THREE.DirectionalLight(0x7f8b94, 0.55)
    fill.position.set(-6, 1, 5)
    const backEdge = new THREE.DirectionalLight(0xa6a6a6, 1.7)
    backEdge.position.set(-2, 5, -6)
    const rim = new THREE.DirectionalLight(0x991f2b, 7.5)
    rim.position.set(-5, -1, -6)
    const lowCrimson = new THREE.DirectionalLight(0x991f2b, 2.2)
    lowCrimson.position.set(2, -4, 5)
    scene.add(hemi, key, fill, backEdge, rim, lowCrimson)

    // Pivot holds the model so we can move and rotate it without touching the
    // animation clip targets inside the model.
    const pivot = new THREE.Group()
    pivot.rotation.order = 'YXZ'
    scene.add(pivot)

    let mixer: THREE.AnimationMixer | null = null
    let swimAction: THREE.AnimationAction | null = null
    let idleAction: THREE.AnimationAction | null = null
    let modelRoot: THREE.Object3D | null = null

    const loader = new GLTFLoader()
    loader.load(
      MODEL_URL,
      (gltf) => {
        if (disposed) return
        const shark = gltf.scene
        modelRoot = shark

        const box = new THREE.Box3().setFromObject(shark)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        shark.position.sub(center)
        pivot.add(shark)
        pivot.scale.setScalar(SHARK_LENGTH / Math.max(size.z, 0.001))

        shark.traverse((child) => {
          const mesh = child as THREE.Mesh
          if (!mesh.isMesh) return
          mesh.frustumCulled = false
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          for (const material of materials) {
            const standard = material as THREE.MeshStandardMaterial
            if (standard.isMeshStandardMaterial) {
              standard.envMapIntensity = 0.8
              standard.color.multiplyScalar(0.68)
              standard.needsUpdate = true
            }
          }
        })

        mixer = new THREE.AnimationMixer(shark)
        const swimClip = gltf.animations.find((clip) => clip.name === 'Swim')
        const idleClip = gltf.animations.find((clip) => clip.name === 'Idle')
        if (swimClip) {
          swimAction = mixer.clipAction(swimClip)
          swimAction.timeScale = 0.55
          swimAction.play()
        }
        if (idleClip) {
          idleAction = mixer.clipAction(idleClip)
          idleAction.timeScale = 0.4
          idleAction.play()
        }

        readyRef.current()
      },
      undefined,
      () => {
        // Keep the static fallback if the model cannot load.
      },
    )

    // Mouse target: -1..1 on each axis.
    const pointer = { x: 0, y: 0, lastMove: -Infinity }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let touchMode = !finePointer.matches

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

    function resize() {
      const width = host!.clientWidth || window.innerWidth
      const height = host!.clientHeight || window.innerHeight
      renderer.setSize(width, height, false)
      const aspect = width / Math.max(height, 1)
      camera.aspect = aspect
      camera.updateProjectionMatrix()

      // Fit the shark in the frame on wide screens, and keep it whole on tall ones.
      const desiredWidth = aspect < 0.75 ? 5.8 : aspect < 1.2 ? 7.6 : 10.6
      const distance = desiredWidth / (2 * Math.tan((CAMERA_FOV * Math.PI) / 360) * aspect)
      camera.position.z = THREE.MathUtils.clamp(distance, 9.2, 28)
      camera.lookAt(0, 0, 0)
      baseX = aspect < 0.75 ? 0.1 : aspect < 1.2 ? 0.6 : 1.25
      baseY = aspect < 0.75 ? 0.35 : 0.18
    }

    let baseX = 1.25
    let baseY = 0.18
    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    // Pause while a full-screen cover (the opaque hero photo) hides the layer
    // or while the browser tab is in the background.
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

    const frame = () => {
      raf = 0
      if (disposed || covered || !pageVisible || !onScreen || prefersReduced.matches) return
      raf = requestAnimationFrame(frame)

      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      const now = performance.now()

      // Activity fades out after the mouse stops, so the shark returns to idle.
      const moving = finePointer.matches && now - pointer.lastMove < 2600 ? 1 : 0
      state.activity += (moving - state.activity) * (1 - Math.exp(-dt * 1.5))

      let targetYaw: number
      let targetPitch: number
      if (touchMode || !finePointer.matches) {
        // Touch and coarse pointers: slow autonomous swim.
        targetYaw = Math.sin(t * 0.22) * 0.3 + Math.sin(t * 0.11) * 0.08
        targetPitch = Math.sin(t * 0.17) * 0.06
      } else {
        targetYaw = pointer.x * 0.5 * state.activity + Math.sin(t * 0.25) * 0.075
        targetPitch = pointer.y * 0.16 * state.activity + Math.sin(t * 0.19) * 0.022
      }

      const follow = 1 - Math.exp(-dt * 3.0)
      state.yaw += (targetYaw - state.yaw) * follow
      state.pitch += (targetPitch - state.pitch) * follow

      pivot.rotation.y = BASE_YAW + state.yaw
      pivot.rotation.x = BASE_PITCH + state.pitch
      pivot.rotation.z = Math.sin(t * 0.23) * 0.035
      pivot.position.x = baseX + Math.sin(t * 0.21) * 0.2
      pivot.position.y = baseY + Math.sin(t * 0.33) * 0.085

      if (mixer) {
        // More Swim while the mouse steers, more Idle when it rests.
        if (swimAction) swimAction.setEffectiveWeight(0.35 + state.activity * 0.5)
        if (idleAction) idleAction.setEffectiveWeight(0.65 - state.activity * 0.5)
        mixer.update(dt)
      }

      renderer.render(scene, camera)
    }

    const syncLoop = () => {
      if (disposed) return
      const shouldRun = !covered && pageVisible && onScreen && !prefersReduced.matches
      if (shouldRun && !raf) {
        clock.getDelta()
        raf = requestAnimationFrame(frame)
      } else if (!shouldRun && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const onReducedChange = () => syncLoop()
    prefersReduced.addEventListener('change', onReducedChange)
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
      renderer.setAnimationLoop(null)
      envTarget.texture.dispose()
      pmrem.dispose()
      if (modelRoot) {
        modelRoot.traverse((child) => {
          const mesh = child as THREE.Mesh
          if (!mesh.isMesh) return
          mesh.geometry?.dispose()
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          for (const material of materials) {
            const standard = material as THREE.MeshStandardMaterial
            for (const value of Object.values(standard)) {
              if (value && typeof value === 'object' && 'isTexture' in value) {
                ;(value as THREE.Texture).dispose()
              }
            }
            standard.dispose()
          }
        })
      }
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="shark-canvas-host" />
}
