import { useEffect, useRef } from 'react'
import { afterSplash } from './splash'

/** Fixed 3D background. three.js loads in its own chunk so the page shows first. */
export default function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let stop: (() => void) | undefined
    let cancelled = false
    // Wait for the intro splash to finish so it stays smooth.
    const cancelWait = afterSplash(() => {
      import('./scene3d')
        .then((m) => {
          if (cancelled) return
          stop = m.startScene(canvas)
          canvas.classList.add('is-on')
        })
        .catch(() => canvas.remove()) // no WebGL: the page looks as before
    })
    return () => {
      cancelled = true
      cancelWait()
      stop?.()
    }
  }, [])

  return <canvas ref={ref} className="scene3d" aria-hidden="true" />
}
