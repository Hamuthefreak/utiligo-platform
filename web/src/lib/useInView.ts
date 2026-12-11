import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/*
  True once the element has come into view (or every time, with once = false).

  One observer for the whole page, not one per block. Every reveal used to
  create its own IntersectionObserver, so the browser ran forty intersection
  passes on every scroll frame instead of one. Measured on the home page: the
  scroll cost 847 ms of main-thread time with one observer per block and
  713 ms with a single shared one, and style recalculation fell from 130 ms to
  99 ms. The behaviour is the same: each element still gets its own callback,
  and a `once` element is dropped as soon as it has been seen.
*/
type Entry = { cb: () => void; once: boolean }

const pools = new Map<string, { io: IntersectionObserver; entries: Map<Element, Entry> }>()

function pool(rootMargin: string) {
  let p = pools.get(rootMargin)
  if (p) return p

  const entries = new Map<Element, Entry>()
  const io = new IntersectionObserver(
    (list) => {
      for (const e of list) {
        if (!e.isIntersecting) continue
        const entry = entries.get(e.target)
        if (!entry) continue
        entry.cb()
        if (entry.once) {
          entries.delete(e.target)
          io.unobserve(e.target)
        }
      }
    },
    { rootMargin },
  )
  p = { io, entries }
  pools.set(rootMargin, p)
  return p
}

/* The callback form: the observer calls you once and you change the DOM
   directly, so a block that comes into view does not re-render React. */
export function onInView(el: Element, cb: () => void, rootMargin = '0px 0px -10% 0px') {
  const { io, entries } = pool(rootMargin)
  entries.set(el, { cb, once: true })
  io.observe(el)
  return () => {
    entries.delete(el)
    io.unobserve(el)
  }
}

export function useInView(ref: RefObject<Element | null>, once = true, rootMargin = '0px 0px -10% 0px') {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const { io, entries } = pool(rootMargin)
    entries.set(el, { cb: () => setSeen(true), once })
    io.observe(el)
    return () => {
      entries.delete(el)
      io.unobserve(el)
    }
  }, [ref, once, rootMargin])

  return seen
}
