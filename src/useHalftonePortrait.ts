import { useEffect } from 'react'

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; color: string }

const GAP = 7
const REACH = 90

/** On hover the portrait becomes halftone dots that part around the cursor. */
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
      s.drawImage(img, 0, 0, width, height)
      const data = s.getImageData(0, 0, width, height).data

      dots = []
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const i = (Math.floor(y) * width + Math.floor(x)) * 4
          if (data[i + 3] < 128) continue
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
          const light = (0.3 * r + 0.59 * g + 0.11 * b) / 255
          if (light < 0.06) continue // near-black would only smudge the type behind
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r: GAP * (0.2 + light * 0.28), color: `rgb(${r},${g},${b})` })
        }
      }
      return true
    }

    const tick = () => {
      let moving = false
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        if (mouse) {
          const dx = d.x - mouse.x
          const dy = d.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < REACH && dist > 0) {
            const push = (1 - dist / REACH) * 3
            d.vx += (dx / dist) * push
            d.vy += (dy / dist) * push
          }
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.05) * 0.82
        d.vy = (d.vy + (d.hy - d.y) * 0.05) * 0.82
        d.x += d.vx
        d.y += d.vy
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.05) moving = true
        ctx.fillStyle = d.color
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
      // Follow the scroll drift applied to the photo.
      canvas.style.translate = img.style.translate
      frame = mouse || moving ? requestAnimationFrame(tick) : 0
      if (!frame) {
        img.classList.remove('is-dotted')
        canvas.classList.remove('is-on')
      }
    }

    const move = (e: PointerEvent) => {
      if (!dots.length && !build()) return
      const box = img.getBoundingClientRect()
      mouse = { x: e.clientX - box.left, y: e.clientY - box.top }
      img.classList.add('is-dotted')
      canvas.classList.add('is-on')
      if (!frame) frame = requestAnimationFrame(tick)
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
      img.classList.remove('is-dotted')
      delete img.dataset.fx
      canvas.remove()
    }
  }, [active])
}
