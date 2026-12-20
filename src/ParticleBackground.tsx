import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'

const PARTICLE_COUNT = 15_000
const LINE_COUNT = 530
const LIME = new THREE.Color('#ccff00')
const NAVY = new THREE.Color('#001f3f')

export default function ParticleBackground() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch (error) {
      console.error('Unable to initialize the portfolio particle background.', error)
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 240)
    camera.position.z = 72

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x030014, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const origins = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const offset = i * 3
      const x = (Math.random() - 0.5) * 145
      const y = (Math.random() - 0.5) * 90
      const z = (Math.random() - 0.5) * 100
      origins[offset] = positions[offset] = x
      origins[offset + 1] = positions[offset + 1] = y
      origins[offset + 2] = positions[offset + 2] = z
      colors[offset] = NAVY.r
      colors[offset + 1] = NAVY.g
      colors[offset + 2] = NAVY.b
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    const linePositions = new Float32Array(LINE_COUNT * 6)
    const lineDistances = new Float32Array(LINE_COUNT)
    for (let i = 0; i < LINE_COUNT; i += 1) {
      const offset = i * 6
      const x = (Math.random() - 0.5) * 155
      const y = (Math.random() - 0.5) * 98
      const z = (Math.random() - 0.5) * 180
      const length = 1.5 + Math.random() * 6
      linePositions[offset] = x
      linePositions[offset + 1] = y
      linePositions[offset + 2] = z
      linePositions[offset + 3] = x + (Math.random() - 0.5) * 1.2
      linePositions[offset + 4] = y + (Math.random() - 0.5) * 1.2
      linePositions[offset + 5] = z + length
      lineDistances[i] = length
    }
    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    const lineMaterial = new THREE.LineDashedMaterial({
      color: 0x88aaff,
      transparent: true,
      opacity: 0.2,
      dashSize: 1.2,
      gapSize: 2,
      depthWrite: false,
    })
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    lines.computeLineDistances()
    scene.add(lines)

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.8, 0.1, 1)
    composer.addPass(bloom)

    const pointer = new THREE.Vector2(2, 2)
    const pointerWorld = new THREE.Vector3(10_000, 10_000, 0)
    const raycaster = new THREE.Raycaster()
    const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let active = true

    const updatePointer = (event: MouseEvent) => {
      pointer.set((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1)
      raycaster.setFromCamera(pointer, camera)
      raycaster.ray.intersectPlane(interactionPlane, pointerWorld)
    }

    const resize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      composer.setSize(width, height)
      bloom.setSize(width, height)
    }

    const animate = () => {
      if (!active) return
      frame = window.requestAnimationFrame(animate)
      const pointAttribute = particleGeometry.getAttribute('position') as THREE.BufferAttribute
      const colorAttribute = particleGeometry.getAttribute('color') as THREE.BufferAttribute
      const p = pointAttribute.array as Float32Array
      const c = colorAttribute.array as Float32Array

      if (!reducedMotion.matches) {
        for (let i = 0; i < PARTICLE_COUNT; i += 1) {
          const offset = i * 3
          const dx = p[offset] - pointerWorld.x
          const dy = p[offset + 1] - pointerWorld.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          let mix = 0

          if (distance < 20) {
            const force = (1 - distance / 20) * 0.04
            const inverseDistance = 1 / Math.max(distance, 0.001)
            velocities[offset] += dx * inverseDistance * force
            velocities[offset + 1] += dy * inverseDistance * force
            mix = (1 - distance / 20) * 0.4
          }

          velocities[offset] += (origins[offset] - p[offset]) * 0.001
          velocities[offset + 1] += (origins[offset + 1] - p[offset + 1]) * 0.001
          velocities[offset + 2] += (origins[offset + 2] - p[offset + 2]) * 0.001
          velocities[offset] *= 0.965
          velocities[offset + 1] *= 0.965
          velocities[offset + 2] *= 0.965
          p[offset] += velocities[offset]
          p[offset + 1] += velocities[offset + 1]
          p[offset + 2] += velocities[offset + 2]
          c[offset] = NAVY.r + (LIME.r - NAVY.r) * mix
          c[offset + 1] = NAVY.g + (LIME.g - NAVY.g) * mix
          c[offset + 2] = NAVY.b + (LIME.b - NAVY.b) * mix
        }
        pointAttribute.needsUpdate = true
        colorAttribute.needsUpdate = true

        const lineAttribute = lineGeometry.getAttribute('position') as THREE.BufferAttribute
        const lp = lineAttribute.array as Float32Array
        for (let i = 0; i < LINE_COUNT; i += 1) {
          const offset = i * 6
          lp[offset + 2] += 0.16
          lp[offset + 5] += 0.16
          if (lp[offset + 2] > 72) {
            const z = -108 - Math.random() * 15
            lp[offset + 2] = z
            lp[offset + 5] = z + lineDistances[i]
          }
        }
        lineAttribute.needsUpdate = true
      }

      composer.render()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', updatePointer, { passive: true })
    animate()

    return () => {
      active = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', updatePointer)
      scene.remove(particles, lines)
      particleGeometry.dispose()
      particleMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      bloom.dispose()
      composer.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="particle-background" aria-hidden="true" />
}
