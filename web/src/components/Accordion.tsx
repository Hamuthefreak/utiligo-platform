import { useId, useState } from 'react'

import { cx } from '../lib/cx'

/*
  FAQ list. One open at a time; buttons carry aria-expanded/controls.
  The answer slides open with a CSS grid row (0fr to 1fr), so there is no
  measuring and no animation library.
*/
export function Accordion({
  items,
  className,
  defaultOpen = 0,
  level = 3,
}: {
  items: readonly { q: string; a: string }[]
  className?: string
  defaultOpen?: number | null
  /* 2 when the accordion is the page's own content, 3 when a section has its h2. */
  level?: 2 | 3
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const id = useId()
  const H = level === 2 ? 'h2' : 'h3'
  return (
    <div data-glow className={cx('divide-y divide-line rounded-[var(--radius-card)] border border-line bg-card shadow-card', className)}>
      {items.map((it, i) => {
        const on = open === i
        return (
          <div key={it.q} className={cx('transition-[background-color,box-shadow] duration-300', on && 'shadow-[inset_3px_0_0_var(--color-lime)]')}>
            <H>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                id={`${id}-b${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-[16px] font-semibold tracking-[-0.015em] text-ink transition-colors duration-200 hover:bg-lime-soft/30 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-leaf"
              >
                {it.q}
                <span className={cx('round grid size-8 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300', on ? 'rotate-45 bg-lime text-on-lime' : 'bg-wash')}>
                  <PlusSign />
                </span>
              </button>
            </H>
            <div
              id={`${id}-${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              aria-hidden={on ? undefined : true}
              className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[var(--ease-brand)]"
              style={{ gridTemplateRows: on ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="max-w-[640px] px-6 pb-6 text-[16px] leading-relaxed text-muted">{it.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* The plus sign, drawn on the same 24-unit grid as the icon set it replaces. */
function PlusSign() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5v14" />
    </svg>
  )
}
