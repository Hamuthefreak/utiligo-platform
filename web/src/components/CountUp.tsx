import { useEffect, useRef, useState } from 'react'

import { ui } from '../content'
import { useInView } from '../lib/useInView'
import { useReducedMotion } from '../lib/useReducedMotion'

/*
  Counts to `value` the first time it scrolls into view, on the same curve the
  animation library used (cubic-bezier 0.16, 1, 0.3, 1). Plain requestAnimationFrame.
*/
const SAMPLES = 32
const curve = (() => {
  // Sample the bezier once; a linear read between the samples is exact enough
  // for a number that only ever moves for 1.4 seconds.
  const x1 = 0.16, y1 = 1, x2 = 0.3, y2 = 1
  const at = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3
  const out: number[] = []
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES
    out.push(at(t, y1, y2))
  }
  return { x1, x2, table: out, at }
})()

function ease(p: number) {
  if (p <= 0) return 0
  if (p >= 1) return 1
  // find t where x(t) = p
  let lo = 0
  let hi = 1
  for (let i = 0; i < 20; i++) {
    const t = (lo + hi) / 2
    if (curve.at(t, curve.x1, curve.x2) < p) lo = t
    else hi = t
  }
  const t = (lo + hi) / 2
  return curve.at(t, 1, 1)
}

export function CountUp({ value, decimals = 0, prefix = '', suffix = '', duration = 1.4 }: { value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, true)
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!seen) return
    if (reduce) {
      setN(value)
      return
    }
    const t0 = performance.now()
    const total = duration * 1000
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / total)
      setN(value * ease(p))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, value, duration, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n.toLocaleString(ui.locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}
