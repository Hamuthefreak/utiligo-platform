import { useEffect, useState } from 'react'

import { Button } from './Button'
import { ui } from '../content'
import { cx } from '../lib/cx'

/*
  The two things a buyer does on a phone: see the price, or start. Fixed to
  the bottom edge, only under 720 px, and only on the marketing pages. The
  page keeps room below its content (see .action-bar-space in styles.css), so
  nothing hides behind the bar, and App.tsx adds that room only where the bar
  shows. The bar slides away while a field has focus, so it never sits on the
  keyboard. It is not on the demos, the one-pager or the free check.
*/
/*
  Every page a buyer can land on shows the bar, except the one-page sheet: it
  prints, and a bar would print with it. The list used to be written by hand,
  so six guide pages had no bar at all. A rule cannot go out of date.
*/
export function showBar(path: string) {
  if (path.startsWith('/one-pager') || path.startsWith('/fr/feuillet') || path.startsWith('/demos')) return false
  // The free check is a task, and a bar under it pulls the eye away.
  if (path === '/check' || path === '/fr/verification') return false
  return true
}

const FIELD = 'input, textarea, select, [contenteditable="true"]'

export function ActionBar({ path }: { path: string | null }) {
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    // Read focus from the document, not from the event: on focusout the event
    // still points at the field that just lost focus.
    const check = () => {
      const el = document.activeElement as HTMLElement | null
      setTyping(Boolean(el?.matches?.(FIELD)))
    }
    const later = () => window.setTimeout(check, 0)
    document.addEventListener('focusin', check)
    document.addEventListener('focusout', later)
    return () => {
      document.removeEventListener('focusin', check)
      document.removeEventListener('focusout', later)
    }
  }, [])

  if (!path) return null
  /*
    A button that leads to the page you are on does nothing. On the prices page
    the price button goes, on the contact page the call button goes. If both
    would go, the whole bar goes.
  */
  const onPrices = path === '/pricing' || path === '/fr/tarifs'
  const onContact = path === '/contact' || path === '/fr/contact'
  if (onPrices && onContact) return null

  return (
    <div
      className={cx(
        'action-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/95 shadow-[0_-10px_30px_-18px_rgb(18_21_17/0.4)] backdrop-blur-xl',
        typing && 'action-bar-hide',
      )}
    >
      <nav
        aria-label={ui.barLabel}
        className="mx-auto flex max-w-[1140px] items-center gap-2 px-4"
        style={{ paddingTop: 8, paddingBottom: 'calc(8px + env(safe-area-inset-bottom, 0px))' }}
      >
        {onPrices ? null : (
          <Button href={ui.pricingHref} variant="outline" size="md" className="min-w-0 flex-1 px-3">
            {ui.barPrices}
          </Button>
        )}
        {onContact ? null : (
          <Button href={ui.contactHref} size="md" arrow className="min-w-0 flex-1 px-3">
            {ui.callShort}
          </Button>
        )}
      </nav>
    </div>
  )
}
