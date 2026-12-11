/*
  A soft light that follows the mouse over any surface marked `data-glow`,
  and the lit edge that fades in with it.

  One listener pair for the whole page, one write per frame, and only where a
  mouse can hover. On a phone nothing is added, so the light costs nothing
  there. With less motion nothing is added either, and the listeners come off
  if that setting changes while the page is open.

  The gradient and the edge live in styles.css; this file only feeds the
  pointer's position into --mx and --my.
*/
const MOUSE = '(hover: hover) and (pointer: fine)'
const REDUCE = '(prefers-reduced-motion: reduce)'

export function startPointerGlow(): () => void {
  const mouse = window.matchMedia(MOUSE)
  const reduce = window.matchMedia(REDUCE)

  let raf = 0
  let last: PointerEvent | null = null
  let px = -1
  let py = -1

  const paint = () => {
    raf = 0
    const e = last
    if (!e) return

    /*
      A wheel scroll moves the page under a still pointer, which fires
      `pointerover` for every card that slides beneath it. Reading the card's
      box then forces a layout on frames where the light cannot possibly move,
      so a pointer that has not moved is not worth a read.
    */
    if (e.clientX === px && e.clientY === py) return
    px = e.clientX
    py = e.clientY

    const target = e.target as Element | null
    const el = target?.closest?.('[data-glow]') as HTMLElement | null
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`)
    el.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`)
  }

  const onPointer = (e: PointerEvent) => {
    last = e
    if (!raf) raf = requestAnimationFrame(paint)
  }

  const attach = () => {
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerover', onPointer, { passive: true })
  }

  const detach = () => {
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('pointerover', onPointer)
    if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }

  const sync = () => {
    detach()
    if (mouse.matches && !reduce.matches) attach()
  }

  sync()
  mouse.addEventListener('change', sync)
  reduce.addEventListener('change', sync)
  return () => {
    mouse.removeEventListener('change', sync)
    reduce.removeEventListener('change', sync)
    detach()
  }
}
