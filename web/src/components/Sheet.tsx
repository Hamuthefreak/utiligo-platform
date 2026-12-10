import { X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { lockScroll } from '../lib/smoothScroll'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/*
  A modal side sheet (the mobile nav). Traps Tab inside, closes on Esc or a
  backdrop click, locks page scroll, and hands focus back to whatever opened
  it. The slide in and out are CSS keyframes (see styles.css), so the sheet
  stays mounted for the 320 ms it takes to leave.
*/
export function Sheet({
  open,
  onClose,
  title,
  closeLabel,
  children,
  side = 'right',
  className,
}: {
  open: boolean
  onClose: () => void
  title: string
  closeLabel?: string
  children: ReactNode
  side?: 'right' | 'left'
  className?: string
}) {
  const panel = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const close = useRef(onClose)
  close.current = onClose
  const [mounted, setMounted] = useState(open)
  const [leaving, setLeaving] = useState(false)

  // Mount when it opens; unmount after the slide out.
  useEffect(() => {
    if (open) {
      setMounted(true)
      setLeaving(false)
      return
    }
    if (!mounted) return
    setLeaving(true)
    const t = window.setTimeout(() => {
      setMounted(false)
      setLeaving(false)
    }, 320)
    return () => window.clearTimeout(t)
  }, [open, mounted])

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close.current()
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const first = items[0] as HTMLElement
      const last = items[items.length - 1] as HTMLElement
      if (e.shiftKey && (document.activeElement === first || !panel.current.contains(document.activeElement))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (document.activeElement === last || !panel.current.contains(document.activeElement))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = prevOverflow
      lockScroll(false)
      opener?.focus?.()
    }
  }, [open])

  /*
    Focus moves into the sheet once it is on the page. The panel does not exist
    in the render that opens it, so the focus waits for `mounted`: a frame later
    the panel is there, and the close button takes focus. Without this the page
    behind the sheet kept the focus.
  */
  useEffect(() => {
    if (!open || !mounted) return
    const t = window.setTimeout(() => {
      const first = panel.current?.querySelector<HTMLElement>(FOCUSABLE)
      first?.focus()
    }, 0)
    return () => window.clearTimeout(t)
  }, [open, mounted])

  if (!mounted) return null
  const sideRight = side === 'right'

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className={cx('absolute inset-0 bg-ink/30 backdrop-blur-sm', leaving ? 'sheet-backdrop-out' : 'sheet-backdrop-in')}
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          'absolute inset-y-0 flex w-[min(400px,100%)] flex-col overflow-y-auto bg-paper p-4 shadow-raised',
          sideRight ? 'right-0' : 'left-0',
          leaving ? (sideRight ? 'sheet-out-right' : 'sheet-out-left') : sideRight ? 'sheet-in-right' : 'sheet-in-left',
          className,
        )}
      >
        <div className="flex items-center justify-between pb-2 pl-2">
          <h2 id={titleId} className="font-display text-[15px] font-semibold text-muted">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center round rounded-full bg-wash-2 text-ink transition-colors hover:bg-line focus-visible:outline-2 focus-visible:outline-leaf"
            aria-label={closeLabel ?? `Close ${title.toLowerCase()}`}
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
