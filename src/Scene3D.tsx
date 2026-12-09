import { useEffect, useRef } from 'react'

/** Fixed 3D background. three.js loads in its own chunk so the page shows first. */
export default function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let stop: (() => void) | undefined
    let cancelled = false
    import('./scene3d')
      .then((m) => {
        if (!cancelled) stop = m.startScene(canvas)
      })
      .catch(() => canvas.remove()) // no WebGL: the page looks as before
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return <canvas ref={ref} className="scene3d" aria-hidden="true" />
}
