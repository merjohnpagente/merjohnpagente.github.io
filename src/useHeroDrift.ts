import { useEffect } from 'react'

const QUERY = '(min-width: 861px) and (prefers-reduced-motion: no-preference)'

/** Desktop hero depth, eased so mouse-wheel steps glide instead of jumping. */
export function useHeroDrift(active: boolean) {
  useEffect(() => {
    if (!active) return
    const figure = document.querySelector<HTMLElement>('.hero-figure')
    const type = document.querySelector<HTMLElement>('.hero-type')
    if (!figure || !type) return

    const media = window.matchMedia(QUERY)
    const target = () => Math.min(window.scrollY / window.innerHeight, 1)
    let current = target()
    let frame = 0
    let last = 0

    const paint = () => {
      figure.style.translate = `0 ${(-12 * current).toFixed(3)}vh`
      type.style.translate = `0 ${(18 * current).toFixed(3)}vh`
      type.style.opacity = String(1 - 0.75 * current)
    }
    const clear = () => {
      figure.style.translate = type.style.translate = type.style.opacity = ''
    }
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 250) : 16
      last = now
      const goal = target()
      current += (goal - current) * (1 - Math.exp(-dt / 140))
      if (Math.abs(goal - current) < 0.0005) current = goal
      paint()
      if (current === goal) {
        frame = 0
        last = 0
      } else {
        frame = requestAnimationFrame(tick)
      }
    }
    const wake = () => {
      if (media.matches && !frame) frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      if (media.matches) {
        current = target()
        paint()
      } else {
        clear()
      }
    }

    sync()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    media.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      media.removeEventListener('change', sync)
      clear()
    }
  }, [active])
}
