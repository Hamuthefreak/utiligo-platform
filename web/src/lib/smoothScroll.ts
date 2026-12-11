/*
  Smooth wheel scrolling, our own, and small.

  Lenis used to live here and it caused the jump: it restarted its glide on
  every notch and threw away the distance the page had not travelled yet, so
  twenty notches of 100 px moved the page 1 400 px instead of 2 000.

  This one keeps a target. Each wheel event adds its own distance to the
  target, and a requestAnimationFrame loop eases the real position toward it
  with an exponential approach: no overshoot, no rubber band, and about 0.9 s
  to come to rest. A second notch adds to the same target, so nothing is lost.

  It stands back, and the browser scrolls as it always did, when:
    - the visitor asked for less motion,
    - the pointer is a finger (touch scrolling is the browser's),
    - a key that scrolls is pressed (space, page keys, arrows, Home, End),
    - the page is moved by anything else: the scrollbar, find-in-page, a link,
      a page change, a resize.

  The wheel listener cannot be passive: a passive listener is not allowed to
  stop the browser's own scroll, and the two would fight. It does one thing
  besides that, add a number. All the movement happens in the frame loop, and
  the loop stops the moment the page is at rest.
*/

/* Time constant of the approach, in ms. 190 ms puts the page within a pixel
   of the target in about 0.9 s. */
const SETTLE = 190
/* One wheel event can ask for a lot on a trackpad. Cap it, so a flick cannot
   throw the page across the screen. */
const MAX_STEP = 400
/* The top bar is 64 px; `scroll-padding-top: 88px` on <html> is the offset the
   browser uses. An anchor we move ourselves uses the same number. */
const HEADER = 88

let target = 0
let current = 0
let raf = 0
let last = 0
let written = -1
let on = false
let started = false

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const coarse = () => window.matchMedia('(pointer: coarse)').matches

const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

function stop() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

/* Take the page's real position as the truth. Used when the browser moved it. */
function sync() {
  target = current = window.scrollY
  written = current
}

function frame(now: number) {
  const dt = Math.min(64, now - last)
  last = now
  const diff = target - current
  if (Math.abs(diff) < 0.5) {
    current = target
    window.scrollTo(0, current)
    written = current
    raf = 0
    return
  }
  /* Frame-rate independent: the same easing at 60 and at 120 Hz. */
  current += diff * (1 - Math.exp(-dt / SETTLE))
  /* A write only when the page would move by a whole pixel: at the tail the
     step is a fraction, and a scroll write there is work for no visible gain. */
  if (Math.abs(current - written) >= 1) {
    window.scrollTo(0, current)
    written = current
  }
  raf = requestAnimationFrame(frame)
}

function start() {
  if (raf) return
  last = performance.now()
  raf = requestAnimationFrame(frame)
}

function onWheel(e: WheelEvent) {
  if (!on) return
  /* Ctrl and Cmd turn the wheel into a zoom. Leave it alone. */
  if (e.ctrlKey || e.metaKey) return
  /* A sideways gesture belongs to a strip that scrolls sideways. */
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
  /* A nested scroller that still has room keeps the wheel. */
  const el = e.target as Element | null
  if (el?.closest?.('[data-native-scroll]')) return

  e.preventDefault()
  /* Idle means the page may have been moved by the keyboard or the scrollbar. */
  if (!raf) sync()
  const step = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
  target = Math.max(0, Math.min(maxY(), target + Math.max(-MAX_STEP, Math.min(MAX_STEP, step))))
  start()
}

function onScroll() {
  if (!on) return
  /* While the loop is running, the page is ours. Nothing to check. */
  if (raf) return
  /* Our own write lands where we put it. Anything else is the browser. */
  if (Math.abs(window.scrollY - written) > 2) {
    stop()
    sync()
  }
}

const SCROLL_KEYS = new Set([' ', 'Spacebar', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'])

function onKey(e: KeyboardEvent) {
  if (!on || !SCROLL_KEYS.has(e.key)) return
  const t = e.target as HTMLElement | null
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
  /* The browser owns the keyboard. Get out of its way before it moves. */
  stop()
  sync()
}

function onResize() {
  if (!on) return
  target = Math.min(target, maxY())
  if (!raf) sync()
}

/* True when the page is being scrolled by this file. */
export const smoothScrollOn = () => on

/* Move the page to a position, easing there. Returns false when the browser
   should do it instead. */
export function smoothScrollTo(y: number): boolean {
  if (!on) return false
  target = Math.max(0, Math.min(maxY(), y))
  start()
  return true
}

/* An anchor lands on the block, clear of the top bar, exactly. */
export function smoothScrollToBlock(el: HTMLElement): boolean {
  if (!on) return false
  const y = el.getBoundingClientRect().top + window.scrollY - HEADER
  return smoothScrollTo(y)
}

/* A page change starts at the top, at once, with no glide. */
export function resetScroll() {
  stop()
  window.scrollTo(0, 0)
  sync()
}

export function startSmoothScroll(): () => void {
  if (started) return () => {}
  started = true

  const enable = () => {
    on = !reduced() && !coarse()
    if (!on) stop()
    sync()
  }
  enable()

  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey, true)
  window.addEventListener('resize', onResize, { passive: true })

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  const mq2 = window.matchMedia('(pointer: coarse)')
  mq.addEventListener('change', enable)
  mq2.addEventListener('change', enable)

  return () => {
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', onKey, true)
    window.removeEventListener('resize', onResize)
    mq.removeEventListener('change', enable)
    mq2.removeEventListener('change', enable)
    stop()
    started = false
    on = false
  }
}

/** Hold the page still while a sheet is open. */
export function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? 'hidden' : ''
}

/** Back to the top at once, on a page change. */
export function scrollToTop() {
  resetScroll()
}

/** Scroll to a block: our own glide, or the browser's when we stand back. */
export function scrollToBlock(el: HTMLElement, smooth: boolean) {
  if (smooth && smoothScrollToBlock(el)) return
  el.scrollIntoView({ behavior: smooth ? 'smooth' : ('instant' as ScrollBehavior), block: 'start' })
}
