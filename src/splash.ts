/**
 * Runs [run] once the intro splash has gone (right away when there is none), so
 * heavy start-up work such as WebGL never competes with the splash animation.
 * Returns a function that cancels the wait.
 */
export function afterSplash(run: () => void): () => void {
  const root = document.documentElement
  if (!root.classList.contains('splashing')) {
    run()
    return () => {}
  }
  const watcher = new MutationObserver(() => {
    if (root.classList.contains('splashing')) return
    watcher.disconnect()
    // One more frame so the splash removal paints before the heavy work starts.
    requestAnimationFrame(() => setTimeout(run, 0))
  })
  watcher.observe(root, { attributes: true, attributeFilter: ['class'] })
  return () => watcher.disconnect()
}
