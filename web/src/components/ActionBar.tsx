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
export const BAR_PAGES = [
  '/',
  '/pricing',
  '/contact',
  '/exemples',
  '/faq',
  '/process',
  '/barbers',
  '/plumbers',
  '/clinics',
  '/electricians',
  '/salons',
  '/restaurants',
  '/depanneurs',
  '/fr',
  '/fr/tarifs',
  '/fr/contact',
  '/fr/exemples',
  '/fr/faq',
  '/fr/processus',
  '/fr/barbiers',
  '/fr/plombiers',
  '/fr/cliniques',
  '/fr/electriciens',
  '/fr/salons',
  '/fr/restaurants',
  '/fr/depanneurs',
  '/guides',
  '/guides/website-for-a-barbershop',
  '/guides/getting-more-calls',
  '/guides/website-cost-montreal',
  '/fr/guides',
  '/fr/guides/site-pour-un-barbier',
  '/fr/guides/plus-d-appels',
  '/fr/guides/prix-site-web-montreal',
]

const FIELD = 'input, textarea, select, [contenteditable="true"]'

export function ActionBar({ page }: { page: boolean }) {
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

  if (!page) return null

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
        <Button href={ui.pricingHref} variant="outline" size="md" className="min-w-0 flex-1 px-3">
          {ui.barPrices}
        </Button>
        <Button href={ui.contactHref} size="md" arrow className="min-w-0 flex-1 px-3">
          {ui.barStart}
        </Button>
      </nav>
    </div>
  )
}
