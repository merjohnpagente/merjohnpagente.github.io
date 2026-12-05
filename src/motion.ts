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
