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

let lenis: Lenis | null = null
let locked = false

function build() {
  if (lenis) return
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
    smoothWheel: true,
    syncTouch: false,
    anchors: false,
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
