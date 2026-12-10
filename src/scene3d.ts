import * as THREE from 'three'

const GOLD = 0xd1621f
const BRIGHT = 0xf4913f
const CREAM = 0xf3ede1

const glowTexture = (inner: string, outer: string) => {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, inner)
  grad.addColorStop(1, outer)
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

/** A wireframe orb, rings and a particle field that react to scroll and the mouse. */
export function startScene(canvas: HTMLCanvasElement) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = window.matchMedia('(max-width: 860px)').matches

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !small, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 80)
  camera.position.z = 9

  const material = (color: number, opacity: number) =>
    new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })

  const lightMap = glowTexture('rgba(255,236,210,1)', 'rgba(255,170,90,0)')

  // Orb
  const orb = new THREE.Group()
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.7, 1)), material(BRIGHT, 0.75))
  const core = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.05, 0)), material(CREAM, 0.35))
  const nodes = new THREE.Points(
    new THREE.IcosahedronGeometry(1.7, 1),
    new THREE.PointsMaterial({ color: CREAM, size: 0.14, map: lightMap, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  orb.add(shell, core, nodes)

  // Soft rim light: faces glow where they turn away from the viewer.
  const rim = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.68, 3),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { tint: { value: new THREE.Color(BRIGHT) } },
      vertexShader: `varying vec3 n; varying vec3 v;
        void main(){ n = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position,1.0); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,
      fragmentShader: `uniform vec3 tint; varying vec3 n; varying vec3 v;
        void main(){ float f = pow(1.0 - abs(dot(n, v)), 2.2); gl_FragColor = vec4(tint * f * 1.5, f * 0.7); }`,
    }),
  )
  orb.add(rim)

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTexture('rgba(244,145,63,.55)', 'rgba(244,145,63,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  halo.scale.setScalar(8)
  orb.add(halo)

  const ringA = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.012, 8, 180),
    new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.8 }),
  )
  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(3.1, 0.008, 8, 180),
    new THREE.MeshBasicMaterial({ color: CREAM, transparent: true, opacity: 0.35 }),
  )
  ringA.rotation.x = 1.2
  ringB.rotation.set(0.5, 0.6, 0)
  orb.add(ringA, ringB)

  // Small lights travelling around the rings.
  const makeLight = (size: number) => {
    const l = new THREE.Sprite(new THREE.SpriteMaterial({ map: lightMap, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
    l.scale.setScalar(size)
    return l
  }
  const lightA = makeLight(0.55)
  const lightB = makeLight(0.4)
  ringA.add(lightA)
  ringB.add(lightB)
  scene.add(orb)

  // Particle field the camera travels through while scrolling
  const count = small ? 350 : 800
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const mix = [new THREE.Color(GOLD), new THREE.Color(BRIGHT), new THREE.Color(CREAM)]
  for (let i = 0; i < count; i++) {
    positions.set([(Math.random() - 0.5) * 34, (Math.random() - 0.5) * 22, -Math.random() * 46 + 8], i * 3)
    mix[Math.floor(Math.random() * 3)].toArray(colors, i * 3)
  }
  const fieldGeometry = new THREE.BufferGeometry()
  fieldGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  fieldGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const field = new THREE.Points(
    fieldGeometry,
    new THREE.PointsMaterial({ size: 0.16, map: lightMap, vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  scene.add(field)

  // Input
  const mouse = { x: 0, y: 0 }
  const smooth = { x: 0, y: 0, scroll: 0 }
  const scrollProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    return max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
  }
  const onMove = (e: PointerEvent) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  let last = performance.now()
  let spin = 0
  let frame = 0
  const draw = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.1)
    last = now
    const ease = 1 - Math.exp(-dt * 4)
    smooth.x += (mouse.x - smooth.x) * ease
    smooth.y += (mouse.y - smooth.y) * ease
    smooth.scroll += (scrollProgress() - smooth.scroll) * ease
    if (!still) spin += dt

    const p = smooth.scroll
    const wide = Math.min(camera.aspect / 1.6, 1)
    // The orb swings from side to side as you move down the page.
    orb.position.x = Math.sin(p * Math.PI * 3 + 0.7) * 5.4 * wide
    orb.position.y = Math.cos(p * Math.PI * 2) * 0.9 - smooth.y * 0.3
    orb.scale.setScalar(small ? 0.55 : 0.85 + Math.sin(p * Math.PI) * 0.15)
    orb.rotation.y = spin * 0.25 + p * Math.PI * 5 + smooth.x * 0.6
    orb.rotation.x = spin * 0.1 + smooth.y * 0.4
    ringA.rotation.z = spin * 0.35
    ringB.rotation.y = -spin * 0.22
    core.rotation.y = -spin * 0.5
    lightA.position.set(Math.cos(spin * 0.9) * 2.6, Math.sin(spin * 0.9) * 2.6, 0)
    lightB.position.set(Math.cos(-spin * 0.6 + 2) * 3.1, Math.sin(-spin * 0.6 + 2) * 3.1, 0)
    halo.material.opacity = 0.75 + Math.sin(spin * 1.4) * 0.15
    camera.position.z = 9 - p * 30
    orb.position.z = camera.position.z - 9 // the orb travels with the camera; the particles fly past
    camera.position.x = smooth.x * 0.5
    field.rotation.y = spin * 0.01 + p * 0.4

    renderer.render(scene, camera)
    if (!still && !document.hidden) frame = requestAnimationFrame(draw)
    else frame = 0
  }
  const wake = () => {
    if (!frame) {
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
  }

  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('visibilitychange', wake)
  if (still) window.addEventListener('scroll', wake, { passive: true })
  wake()

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('scroll', wake)
    document.removeEventListener('visibilitychange', wake)
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      mesh.geometry?.dispose()
      const m = mesh.material
      if (Array.isArray(m)) m.forEach((x) => x.dispose())
      else m?.dispose()
    })
    renderer.dispose()
  }
}
