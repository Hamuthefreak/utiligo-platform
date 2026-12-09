import { useRef } from 'react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { useInView } from '../lib/useInView'

/*
  Fade-and-rise on scroll. Wrap any block; stagger siblings with `delay`.
  The motion itself is four lines of CSS (see .reveal in styles.css): no
  animation library. With prefers-reduced-motion the change is instant.
*/
export function Reveal({
  children,
  delay = 0,
  className,
  y = 18,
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
