import { useEffect } from 'react'

type Dot = { hx: number; hy: number; x: number; y: number; color: string }

const GAP = 3.5
const RADIUS = 160 // size of the hover circle

/** The photo stays sharp; a circle at the cursor opens it, with pixels gathered on the rim. */
export function useHalftonePortrait(active: boolean) {
  useEffect(() => {
    if (!active) return
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const img = document.querySelector<HTMLImageElement>('.hero-figure')
    const wrap = img?.parentElement
    if (!img || !wrap) return

    const canvas = document.createElement('canvas')
    canvas.className = 'hero-dots'
    canvas.setAttribute('aria-hidden', 'true')
    wrap.appendChild(canvas)
    const ctx = canvas.getContext('2d')!
    img.dataset.fx = ''

    let dots: Dot[] = []
    let mouse: { x: number; y: number } | null = null
    let frame = 0
    let radius = 0
    const center = { x: 0, y: 0 }
    let width = 0
    let height = 0

    const build = () => {
      width = img.offsetWidth
      height = img.offsetHeight
      if (!width || !height || !img.naturalWidth) return false
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      Object.assign(canvas.style, {
        left: `${img.offsetLeft}px`,
        top: `${img.offsetTop}px`,
        width: `${width}px`,
        height: `${height}px`,
      })
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      const sample = document.createElement('canvas')
      sample.width = width
      sample.height = height
      const s = sample.getContext('2d', { willReadFrequently: true })!
      s.filter = 'grayscale(0.15) contrast(1.05)' // same look as the photo
      s.drawImage(img, 0, 0, width, height)
      const data = s.getImageData(0, 0, width, height).data

      dots = []
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const i = (Math.floor(y) * width + Math.floor(x)) * 4
          if (data[i + 3] < 128) continue
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
          dots.push({ hx: x, hy: y, x, y, color: `rgb(${r},${g},${b})` })
        }
      }
      return true
    }

    const tick = () => {
      radius += ((mouse ? RADIUS : 0) - radius) * 0.18
      if (mouse) {
        center.x += (mouse.x - center.x) * 0.35
        center.y += (mouse.y - center.y) * 0.35
      }
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        const dx = d.hx - center.x
        const dy = d.hy - center.y
        const home = Math.hypot(dx, dy)
        // Pixels inside the circle move out to its rim; the rest stay put.
        const inside = home < radius
        const scale = inside && home > 0 ? (radius * 0.78 + home * 0.22) / home : 1
        d.x += (center.x + dx * scale - d.x) * (inside ? 0.25 : 1)
        d.y += (center.y + dy * scale - d.y) * (inside ? 0.25 : 1)
        if (!inside) continue // the real photo shows here
        ctx.fillStyle = d.color
        ctx.fillRect(d.x - GAP / 2, d.y - GAP / 2, GAP + 0.4, GAP + 0.4)
      }
      img.style.maskImage = `radial-gradient(circle at ${center.x}px ${center.y}px, transparent ${radius}px, #000 ${radius + 1}px)`
      // Follow the scroll drift applied to the photo.
      canvas.style.translate = img.style.translate
      if (mouse || radius > 1) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
        radius = 0
        img.style.maskImage = ''
        ctx.clearRect(0, 0, width, height)
      }
    }

    const move = (e: PointerEvent) => {
      if (!dots.length && !build()) return
      const box = img.getBoundingClientRect()
      mouse = { x: e.clientX - box.left, y: e.clientY - box.top }
      if (!frame) {
        Object.assign(center, mouse)
        frame = requestAnimationFrame(tick)
      }
    }
    const leave = () => {
      mouse = null
    }
    const reset = () => {
      dots = []
    }

    img.addEventListener('pointermove', move)
    img.addEventListener('pointerleave', leave)
    window.addEventListener('resize', reset)
    return () => {
      cancelAnimationFrame(frame)
      img.removeEventListener('pointermove', move)
      img.removeEventListener('pointerleave', leave)
      window.removeEventListener('resize', reset)
      img.style.maskImage = ''
      delete img.dataset.fx
      canvas.remove()
    }
  }, [active])
}
