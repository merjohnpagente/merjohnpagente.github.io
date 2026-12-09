import { useEffect, useMemo, useState, type RefObject } from 'react'

const LENGTH = 5
const STEP_MS = 90

// A cell is column * 7 + row. The snake heads to the nearest uneaten day each time.
function buildPath(targets: number[]) {
  const left = new Set(targets)
  const path: number[] = []
  if (!targets.length) return path
  let col = Math.floor(targets[0] / 7)
  let row = targets[0] % 7
  const move = () => {
    const cell = col * 7 + row
    path.push(cell)
    left.delete(cell)
  }
  move()
  while (left.size) {
    let next = -1
    let best = Infinity
    for (const cell of left) {
      const distance = Math.abs(Math.floor(cell / 7) - col) + Math.abs((cell % 7) - row)
      if (distance < best) {
        best = distance
        next = cell
      }
    }
    while (col !== Math.floor(next / 7)) {
      col += Math.sign(Math.floor(next / 7) - col)
      move()
    }
    while (row !== next % 7) {
      row += Math.sign((next % 7) - row)
      move()
    }
  }
  return path
}

export function useSnake(counts: number[], offset: number, target: RefObject<HTMLElement | null>) {
  const key = `${offset}:${counts.join()}`
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const path = useMemo(() => buildPath(counts.flatMap((n, i) => (n ? [i + offset] : []))), [key])
  const [step, setStep] = useState(0)

  useEffect(() => {
    setStep(0)
    const el = target.current
    if (!el || !path.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let visible = false
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    observer.observe(el)
    const timer = window.setInterval(() => {
      if (visible) setStep((s) => (s + 1) % (path.length + LENGTH * 4))
    }, STEP_MS)
    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [path, target])

  const eaten = new Set(path.slice(0, step))
  const body = new Map<number, number>()
  if (step > 0) {
    for (let i = LENGTH - 1; i >= 0; i--) {
      const cell = path[step - 1 - i]
      if (cell !== undefined) body.set(cell, i)
    }
  }
  return { eaten, body }
}
