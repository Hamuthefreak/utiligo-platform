import { useRef } from 'react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { useInView } from '../lib/useInView'

/*
  The entrance measured on the reference site: the block starts almost
  invisible (0.001, not 0, so the first frame is still painted and measured)
  and a little out of place, then it settles with a spring in about 0.55 s.
  The move itself is CSS (see .reveal in styles.css); this file only decides
  when it starts. No `will-change`: the browser already promotes an element
  that transitions transform, and setting it per block meant a style write and
  a layer teardown for every block that came into view.

  `y` is the start offset: a big block comes from further down (72), a card
  from 24, and a block that comes from above uses a negative value (-36).
  `delay` staggers the items of a group, about 80 ms apart in reading order.
  It runs once, when the block first comes into view.
*/
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
  once = true,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  once?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, once)

  return (
    <div
      ref={ref}
      className={cx('reveal', seen && 'is-in', className)}
      style={{ ['--reveal-y' as string]: `${y}px`, ['--reveal-delay' as string]: `${delay}s` }}
    >
      {children}
    </div>
  )
}
