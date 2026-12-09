import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { LangSwitch } from '../components/LangSwitch'
import { Logo } from '../components/Logo'
import { Sheet } from '../components/Sheet'
import { brand, nav, ui } from '../content'
import { cx } from '../lib/cx'
import { isCurrent, Link, useLocation } from '../lib/router'

/*
  Fixed top bar. Transparent over the sky; once the page scrolls it gains a
  frosted white backing and a hairline. Below md the links move into a
  side sheet. The language switch sits on the same line as the menu at every
  width, so the bar stays 64 px tall.
*/
export function Nav() {
  const { path } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [path])

  return (
    <header
      data-nav
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-300',
        scrolled ? 'bg-card/80 backdrop-blur-xl backdrop-saturate-150' : 'bg-transparent',
      )}
    >
      {/* A soft edge where the page passes under the bar, not a drawn line. */}
      <div
        aria-hidden
        className={cx(
          'pointer-events-none absolute inset-x-0 top-full h-6 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-card)_72%,transparent),transparent)] transition-opacity duration-300',
          scrolled ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div className="mx-auto grid h-16 max-w-[1140px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Logo />
        <nav aria-label={ui.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => {
              // Hash links point into the home page, so they never mark a page as current.
              const on = !n.href.includes('#') && isCurrent(n.href, path)
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={on ? 'page' : undefined}
                    className={cx(
                      'round relative inline-flex h-9 items-center rounded-full px-3 text-[14px] font-medium text-ink transition-colors hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-leaf',
                      on && 'bg-white/60',
                    )}
                  >
                    {n.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex items-center justify-end gap-1.5 sm:gap-2">
          <div className="hidden lg:block">
            <Button href={ui.contactHref} size="sm">
              {ui.callShort}
            </Button>
          </div>
          <LangSwitch />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={ui.openMenu}
            aria-expanded={open}
            className="round grid size-11 place-items-center rounded-full bg-white/70 text-ink backdrop-blur focus-visible:outline-2 focus-visible:outline-leaf md:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <Sheet open={open} onClose={() => setOpen(false)} title={ui.menu} closeLabel={ui.closeMenu}>
        <nav aria-label={ui.mobileNav} className="mt-2 flex flex-col gap-2">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isCurrent(n.href, path) ? 'page' : undefined}
              className="flex h-14 items-center rounded-[14px] px-3 font-display text-[22px] font-bold tracking-[-0.03em] text-ink hover:bg-wash aria-[current=page]:text-leaf focus-visible:outline-2 focus-visible:outline-leaf"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 pt-8">
          <Button href={ui.contactHref} size="lg" arrow>
            {ui.callLabel}
          </Button>
          <Button href={`mailto:${brand.email}`} size="lg" variant="outline">
            {ui.emailLabel} {brand.email}
          </Button>
        </div>
      </Sheet>
    </header>
  )
}
