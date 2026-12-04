/** Runs a DOM update inside a View Transition where supported and motion is allowed. */
export function withTransition(update: () => void, after?: () => void) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !document.startViewTransition) {
    update()
    after?.()
    return
  }
  document.startViewTransition(update).finished.finally(() => after?.())
}
