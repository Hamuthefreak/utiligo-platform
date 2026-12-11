import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { exemples, trades, ui } from '../content'
import { cx } from '../lib/cx'
import { Link, withSlash } from '../lib/router'

/*
  All six demo sites in one place. The filter row is a group of pressed
  buttons: Tab moves between them, Enter or Space picks one, and aria-pressed
  says which one is on. Nothing is hidden from a screen reader by CSS alone —
  the list changes, and a polite live line says how many are shown.
*/
export function ExamplesPage() {
  const [trade, setTrade] = useState('all')
  const items = exemples.items.filter((i) => trade === 'all' || i.trade === trade)
  const count = (id: string) => (id === 'all' ? exemples.items.length : exemples.items.filter((i) => i.trade === id).length)

  return (
    <>
      <PageHeader eyebrow={exemples.eyebrow} title={exemples.title} lede={exemples.lede} />

      <Container className="pb-24">
        <div className="flex flex-col gap-4">
          <div role="group" aria-label={exemples.filterLabel} className="flex flex-wrap gap-2">
            {exemples.trades.map((t) => {
              const on = trade === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTrade(t.id)}
                  className={cx(
                    'round inline-flex h-11 items-center gap-2 rounded-full border px-4 font-display text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf',
                    on ? 'border-night bg-night text-on-dark' : 'border-line-strong bg-card text-body hover:bg-wash hover:text-ink',
                  )}
                >
                  {t.label}
                  <span className={cx('text-[15px] font-medium tabular-nums', on ? 'text-white/60' : 'text-faint')}>{count(t.id)}</span>
                </button>
              )
            })}
          </div>
          <p aria-live="polite" className="text-[15px] text-muted">
            {items.length} {items.length === 1 ? exemples.showingOne : exemples.showing}
          </p>
          <p className="max-w-[620px] text-[15px] leading-relaxed text-muted">{exemples.pagesNote}</p>
        </div>

        <ul className="mt-6 flex flex-col gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d, i) => (
            <li key={d.id} className="panel h-full">
              <Reveal delay={i * 0.08} className="h-full">
              <a
                href={withSlash(d.demo)}
                data-glow
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-card shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-1 hover:border-line-strong hover:shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-wash">
                  <img
                    src={d.image}
                    alt={d.alt}
                    width={640}
                    height={427}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-card/90 px-2.5 py-1 font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-leaf-deep backdrop-blur">
                    {d.tradeLabel}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 border-t border-line p-5">
                  <h2 className="font-display text-[18px] font-bold tracking-[-0.025em] text-ink">{d.name}</h2>
                  <p className="text-[15px] leading-snug text-muted">{d.line}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 font-display text-[15px] font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4">
                    {ui.openDemo}
                    <span className="sr-only"> — {d.name}</span>
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* The three trade pages, one small block. Not the main menu. */}
        <Reveal y={-36} className="mt-12 flex flex-wrap items-center gap-2">
          <p className="mr-1 font-display text-[15px] font-semibold text-ink">{exemples.byTrade}</p>
          {[trades.barber, trades.plumber, trades.clinic, trades.electrician, trades.salon, trades.restaurant, trades.depanneur].map((t) => (
            <Link
              key={t.path}
              href={t.path}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-card px-4 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              {t.label}
            </Link>
          ))}
        </Reveal>

        <Reveal y={48} className="mt-12">
          <Card pad="lg" glow={false} className="flex flex-col items-start gap-6 bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))] sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[520px]">
              <h2 className="font-display text-[24px] font-bold tracking-[-0.03em] text-ink sm:text-[28px]">{exemples.moreTitle}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">{exemples.moreBody}</p>
            </div>
            <Button href={ui.contactHref} arrow size="lg">
              {exemples.moreCta}
            </Button>
          </Card>
        </Reveal>
      </Container>
    </>
  )
}
