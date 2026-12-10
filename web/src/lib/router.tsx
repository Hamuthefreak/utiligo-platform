import { forwardRef, useSyncExternalStore } from 'react'
import type { AnchorHTMLAttributes, MouseEvent } from 'react'

import { scrollToBlock, scrollToTop } from './smoothScroll'

/*
  A tiny History API router. `useLocation()` re-renders on navigation,
  `navigate()` pushes a URL, and `<Link>` turns same-origin clicks into
  navigations (modifier clicks and external URLs behave like normal links).
  The Worker serves index.html for every unknown path (SPA mode), so deep
  links and reloads land on the right page.
*/

const EVENT = 'utiligo:navigate'

/*
  Page chunks, registered once by App. A link asks for its page on hover, on
  focus or on touch-start, so the chunk is usually in memory before the click
  and the new page can draw at once.
*/
const loaders = new Map<string, () => Promise<unknown>>()

export function registerPage(path: string, load: () => Promise<unknown>) {
  loaders.set(normalise(path), load)
}

/*
  Warm a page's chunk before the click, so the new page draws at once. The
  result is not kept: the chunk is in the module cache, and that is enough.
*/
export function prefetch(href: string) {
  const path = normalise(href.split('#')[0].split('?')[0] || '/')
  const load = loaders.get(path)
  if (!load) return
  void load().catch(() => {})
}

export type Location = { path: string; hash: string; search: string }

function normalise(path: string) {
  const p = path.replace(/\/+$/, '')
  return p === '' ? '/' : p
}

let cached: Location | null = null
function snapshot(): Location {
  const next = { path: normalise(window.location.pathname), hash: window.location.hash, search: window.location.search }
  if (!cached || cached.path !== next.path || cached.hash !== next.hash || cached.search !== next.search) cached = next
  return cached
}

function subscribe(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(EVENT, cb)
  }
}

export function useLocation(): Location {
  return useSyncExternalStore(subscribe, snapshot, snapshot)
}

export function navigate(to: string, { replace = false }: { replace?: boolean } = {}) {
  const url = new URL(to, window.location.href)
  const same = url.pathname === window.location.pathname && url.search === window.location.search
  if (same && url.hash === window.location.hash) {
    // Same URL: just re-run the scroll (e.g. clicking the active nav link).
    window.dispatchEvent(new CustomEvent(EVENT, { detail: { scroll: true } }))
    scrollToHash(url.hash, true)
    return
  }
  const commit = () => {
    window.history[replace ? 'replaceState' : 'pushState']({}, '', url.pathname + url.search + url.hash)
    window.dispatchEvent(new Event(EVENT))
  }

  /*
    The page changes at once. A cross-fade used to run here, through the
    browser's view-transition API: it measured 4.4 s from the click to the new
    page on a throttled connection, against 0.22 s without it. A plain switch
    beats a slow fade, so the fade is gone.
  */
  commit()
}

export function scrollToHash(hash: string, smooth = true) {
  if (!hash) {
    scrollToTop()
    return
  }
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollToBlock(el, smooth && !reduce)
}

/** Match `/blog/:slug`-style patterns. Returns params or null. */
export function match(pattern: string, path: string): Record<string, string> | null {
  const a = pattern.split('/').filter(Boolean)
  const b = path.split('/').filter(Boolean)
  if (a.length !== b.length) return null
  const params: Record<string, string> = {}
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':')) params[a[i].slice(1)] = decodeURIComponent(b[i])
    else if (a[i] !== b[i]) return null
  }
  return params
}

/** True when `href` points at the current page (ignoring the hash). */
export function isCurrent(href: string, path: string, { exact = false } = {}) {
  const target = normalise(href.split('#')[0].split('?')[0] || path)
  if (exact || target === '/') return target === path
  return path === target || path.startsWith(target + '/')
}

/*
  The host answers a clean address without a slash with a redirect to the
  slashed one, because each page is a folder. We write the slash ourselves, so
  the site's own links land on the right address in one request. A file, the
  home page and a hash-only link keep their shape.
*/
export function withSlash(href: string) {
  if (!href.startsWith('/') || href === '/') return href
  const [path, hash] = href.split('#')
  if (!path || path === '/' || /\.[a-z0-9]+$/i.test(path)) return href
  return path.replace(/\/+$/, '') + '/' + (hash ? '#' + hash : '')
}

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, onClick, onMouseEnter, onFocus, onTouchStart, target, ...rest }, ref) {
  const internal = href.startsWith('/') || href.startsWith('#')
  const warm = () => {
    if (internal && target !== '_blank') prefetch(href.startsWith('#') ? window.location.pathname + href : href)
  }
  const target_ = withSlash(href)
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || !internal || target === '_blank') return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href.startsWith('#') ? window.location.pathname + href : target_)
  }
  return (
    <a
      ref={ref}
      href={target_}
      target={target}
      onClick={handle}
      onMouseEnter={(e) => {
        onMouseEnter?.(e)
        warm()
      }}
      onFocus={(e) => {
        onFocus?.(e)
        warm()
      }}
      onTouchStart={(e) => {
        onTouchStart?.(e)
        warm()
      }}
      {...rest}
    />
  )
})
