import { useEffect } from 'react'
import type { RefObject } from 'react'

import { useReducedMotion } from './useReducedMotion'

/*
  Scroll-linked drift, the same maths the animation library used:
  - 'cover': 0 when the section's top reaches the top of the window, 1 when its
    bottom does (a section that starts under the top bar).
  - 'through': 0 when the section's top reaches the bottom of the window, 1 when
    its bottom reaches the top.
  One passive scroll listener per layer, one write per frame, and nothing at all
  when the visitor asked for less motion.
*/
export function useParallax(
  layer: RefObject<HTMLElement | null>,
  section: RefObject<HTMLElement | null>,
  mode: 'cover' | 'through',
  from: number,
  to: number,
) {
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = layer.current
    const sec = section.current
    if (!el || !sec) return
    if (reduce) {
      el.style.transform = 'none'
      return
    }
    let raf = 0
    const apply = () => {
      raf = 0
      const r = sec.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const raw = mode === 'cover' ? (r.height ? -r.top / r.height : 0) : (vh - r.top) / (vh + r.height)
      const p = raw < 0 ? 0 : raw > 1 ? 1 : raw
      el.style.transform = `translate3d(0, ${(from + (to - from) * p).toFixed(2)}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [layer, section, mode, from, to, reduce])
}
