/*
  A soft light that follows the mouse over any surface marked `data-glow`.

  One listener pair for the whole page, one write per frame, and only where a
  mouse can hover. On a phone nothing is added, so the light costs nothing
  there. The gradient itself lives in styles.css, in the site's paper and
  lime, at very low alpha; this file only feeds the pointer's position.
*/
const MOUSE = '(hover: hover) and (pointer: fine)'

export function startPointerGlow(): () => void {
  if (!window.matchMedia(MOUSE).matches) return () => {}

  let raf = 0
  let last: PointerEvent | null = null

  const paint = () => {
    raf = 0
    const e = last
    if (!e) return
    const target = e.target as Element | null
    const el = target?.closest?.('[data-glow]') as HTMLElement | null
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--glow-x', `${Math.round(e.clientX - r.left)}px`)
    el.style.setProperty('--glow-y', `${Math.round(e.clientY - r.top)}px`)
  }

  const onPointer = (e: PointerEvent) => {
    last = e
    if (!raf) raf = requestAnimationFrame(paint)
  }

  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('pointerover', onPointer, { passive: true })
  return () => {
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('pointerover', onPointer)
    if (raf) cancelAnimationFrame(raf)
  }
}
