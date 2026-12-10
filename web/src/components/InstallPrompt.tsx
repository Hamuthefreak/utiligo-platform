import { Smartphone, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { ui } from '../content'
import { useStored } from '../lib/storage'

/*
  One quiet line on the contact page, and only when the browser says it can
  install the site. Chrome and Edge fire `beforeinstallprompt`; Safari does not,
  so nothing shows there and the line never becomes noise. Dismissals are
  remembered, so it is never shown twice.
*/
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

export function InstallPrompt() {
  const [event, setEvent] = useState<InstallEvent | null>(null)
  const [dismissed, setDismissed] = useStored<boolean>('install-dismissed', false)

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setEvent(e as InstallEvent)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  const installed =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true)

  if (!event || dismissed || installed) return null

  const install = async () => {
    await event.prompt()
    const choice = await event.userChoice
    if (choice.outcome === 'accepted') setDismissed(true)
    setEvent(null)
  }

  return (
    <div className="mt-4 flex items-start gap-3 rounded-[var(--radius-card-sm)] border border-line bg-wash px-4 py-3">
      <Smartphone className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold text-ink">{ui.installTitle}</p>
        <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{ui.installHint}</p>
        <button
          type="button"
          onClick={install}
          className="mt-2 inline-flex h-11 items-center rounded-full bg-lime px-4 font-display text-[15px] font-semibold text-on-lime transition-colors hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-leaf"
        >
          {ui.installButton}
        </button>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label={ui.installClose}
        className="round -mr-1 -mt-1 grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-leaf"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  )
}
