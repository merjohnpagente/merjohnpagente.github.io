import { useEffect, useRef, useState } from 'react'

/** True once the element has scrolled into view (stays true afterwards). */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, inView] as const
}

/** Counts from 0 up to [value] once [play] is true. */
export function useCountUp(value: number, play: boolean, duration = 900) {
  const [progress, setProgress] = useState(0)
  const still =
    !play || window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (still) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setProgress(1 - Math.pow(1 - t, 3))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, still, duration])

  return Math.round(value * (still ? 1 : progress))
}
