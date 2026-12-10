/*
  Scrolling, the browser's own way.

  This file used to run Lenis, a smooth-scroll library, with a custom wheel
  cap on top. Two things were wrong with that. The library took the wheel away
  from the browser and animated toward a target for 0.95 s, so a new notch
  restarted the glide and threw away the distance the page had not travelled
  yet: 20 notches of 100 px moved the page 1 400 px, not 2 000. And the cap cut
  any wheel event over 140 px down to 140, so a fast flick moved the page less
  than the wheel asked. That is the jump in the middle of the page.

  The browser scrolls on the compositor, one pixel per pixel of wheel, with no
  JavaScript in the path. Nothing here runs while the page scrolls. These
  helpers only move the page when the site asks: to the top on a page change,
  to an anchor on a link, and still while a sheet is open.
*/

/* The top bar is 64 px; `scroll-padding-top: 88px` on <html> keeps an anchor
   clear of it, so the browser does the offset and this file does not. */

/** Hold the page still while a sheet is open. */
export function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? 'hidden' : ''
}

/** Back to the top at once, on a page change. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}

/** Scroll to a block: the browser's own glide, or a jump when motion is off. */
export function scrollToBlock(el: HTMLElement, smooth: boolean) {
  el.scrollIntoView({ behavior: smooth ? 'smooth' : ('instant' as ScrollBehavior), block: 'start' })
}
