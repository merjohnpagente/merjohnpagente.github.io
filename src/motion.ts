let cover: HTMLDivElement | null = null
let pending: (() => void) | null = null

const slide = (el: Element, from: string, to: string, i: number) =>
  el.animate([{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }], {
    duration: 520,
    delay: i * 55,
    easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
    fill: 'both',
  }).finished

/** Shutters rise over the page, the page swaps while hidden, then they lift away. */
export async function shutterTransition(update: () => void) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    return
  }
  // A second navigation while covering replaces the first one.
  pending = update
  if (cover) return

  cover = document.createElement('div')
  cover.className = 'shutter'
  cover.setAttribute('aria-hidden', 'true')
  for (let i = 0; i < 5; i++) cover.appendChild(document.createElement('b'))
  document.body.appendChild(cover)
  const columns = Array.from(cover.children)

  try {
    await Promise.all(columns.map((el, i) => slide(el, 'calc(100% + 15vh)', '0%', i)))
    while (pending) {
      const run: () => void = pending
      pending = null
      run()
    }
    await Promise.all(columns.map((el, i) => slide(el, '0%', 'calc(-100% - 15vh)', i)))
  } finally {
    cover.remove()
    cover = null
  }
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Browsers without CSS scroll-driven animations (Safari, Firefox) get the same
 * effects from IntersectionObserver and a scroll listener. Chromium keeps the
 * pure-CSS version, and visitors who prefer reduced motion get neither.
 */
export function initScrollMotion(): () => void {
  if (reducedMotion()) return () => {}
  const cleanups: Array<() => void> = []

  if (!CSS.supports('animation-timeline: view()') && 'IntersectionObserver' in window) {
    const root = document.documentElement
    root.classList.add('io-reveal')
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.style.transitionDelay = `${Math.min(n++, 6) * 70}ms`
          el.classList.add('is-in')
          io.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    let queued = false
    const scan = () => {
      queued = false
      document
        .querySelectorAll('[data-reveal]:not(.is-in), [data-reveal-img]:not(.is-in)')
        .forEach((el) => io.observe(el))
    }
    scan()
    // Project pages and the work filter add elements after the first render.
    const mo = new MutationObserver(() => {
      if (queued) return
      queued = true
      requestAnimationFrame(scan)
    })
    mo.observe(document.body, { childList: true, subtree: true })
    cleanups.push(() => {
      io.disconnect()
      mo.disconnect()
      root.classList.remove('io-reveal')
    })
  }

  if (!CSS.supports('animation-timeline: scroll()')) {
    let frame = 0
    const update = () => {
      frame = 0
      const bar = document.querySelector<HTMLElement>('.progress-bar span')
      if (!bar) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    })
  }

  return () => cleanups.forEach((fn) => fn())
}
