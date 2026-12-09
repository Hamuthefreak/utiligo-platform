import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/* True once the element has come into view (or every time, with once = false). */
export function useInView(ref: RefObject<Element | null>, once = true, rootMargin = '0px 0px -10% 0px') {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          setSeen(true)
          if (once) io.disconnect()
        } else if (!once) {
          setSeen(false)
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, once, rootMargin])

  return seen
}
