import Lenis from 'lenis'

/*
  Smooth scrolling, with the same library and version the reference site
  uses (lenis 1.3.19).

  It runs only where a mouse can click. A phone keeps the browser's own
  scrolling, so a finger never fights the page and the scroll can never get
  trapped. It also stands down when the visitor asks for less motion, and
  comes back if that setting changes while the page is open.

  The rest of the site asks this file to move the page (top on a page change,
  an anchor on a link, a lock while a sheet is open), so one scroll position
  drives everything.
*/
const REDUCE = '(prefers-reduced-motion: reduce)'
const MOUSE = '(hover: hover) and (pointer: fine)'

/* The top bar is 64 px; an anchor lands 88 px down, clear of it. */
const ANCHOR_GAP = -88

/* One wheel event moves the page at most this far. A normal notch is about
   100 px, so the page follows the wheel; a fast flick cannot overshoot. */
const MAX_WHEEL_STEP = 140

let lenis: Lenis | null = null
let locked = false

/*
  A wheel event that asks for more than one step is cut down to the step.
  Lenis calls this before it handles the event: returning false stops its own
  handling, so this function moves the page itself, by the capped distance.
  The event is cancelled here, or the browser would scroll as well.
*/
function capWheel(data: { deltaX: number; deltaY: number; event: Event }): boolean {
  const event = data.event as WheelEvent
  if (!event.type.includes('wheel') || event.ctrlKey) return true
  if (!lenis || lenis.isStopped || lenis.isLocked) return true
  const path = event.composedPath()
  if (path.some((node) => node instanceof HTMLElement && node.hasAttribute('data-lenis-prevent'))) return true
  if (Math.abs(data.deltaY) <= MAX_WHEEL_STEP) return true
  if (event.cancelable) event.preventDefault()
  const step = Math.sign(data.deltaY) * MAX_WHEEL_STEP
  lenis.scrollTo(lenis.targetScroll + step, { programmatic: false })
  return false
}

function build() {
  if (lenis) return
  lenis = new Lenis({
    autoRaf: true,
    /* A short glide: the page follows the wheel at once and stops in under a
       second, on a strong ease-out. */
    duration: 0.95,
    easing: (t: number) => 1 - (1 - t) ** 4,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
    smoothWheel: true,
    syncTouch: false,
    anchors: false,
    virtualScroll: capWheel,
  })
  if (locked) lenis.stop()
}

function drop() {
  lenis?.destroy()
  lenis = null
}

/** Start smooth scrolling. Returns the cleanup for the effect that called it. */
export function startSmoothScroll(): () => void {
  const reduce = window.matchMedia(REDUCE)
  const mouse = window.matchMedia(MOUSE)
  const sync = () => {
    if (reduce.matches || !mouse.matches) drop()
    else build()
  }
  sync()
  reduce.addEventListener('change', sync)
  mouse.addEventListener('change', sync)
  return () => {
    reduce.removeEventListener('change', sync)
    mouse.removeEventListener('change', sync)
    drop()
  }
}

/** Hold the page still while a sheet is open. */
export function lockScroll(on: boolean) {
  locked = on
  if (!lenis) return
  if (on) lenis.stop()
  else lenis.start()
}

/** Back to the top at once, on a page change. */
export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true })
    return
  }
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}

/**
  Scroll to a block: a glide with a mouse, a jump when motion is off.
  The page can be a new one that has just mounted and grown, so the scroller
  measures the document again first; otherwise it stops at the old height.
*/
export function scrollToBlock(el: HTMLElement, smooth: boolean) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(el, { immediate: !smooth, offset: ANCHOR_GAP })
    return
  }
  el.scrollIntoView({ behavior: smooth ? 'smooth' : ('instant' as ScrollBehavior), block: 'start' })
}
