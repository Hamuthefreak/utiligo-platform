import { Check } from 'lucide-react'

import { ui } from '../content'
import type { Plan } from '../content'
import { cx } from '../lib/cx'
import { Button } from './Button'

/* One plan: name, price, CTA and what's included. `featured` is the dark card. */
export function PlanCard({ plan }: { plan: Plan }) {
  const featured = plan.featured
  return (
    <div data-glow className={cx('group relative flex h-full flex-col rounded-[var(--radius-card)] border p-7 transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-1 hover:shadow-raised', featured ? 'border-night bg-night text-on-dark shadow-raised' : 'border-line bg-card shadow-card hover:border-line-strong')}>
      <div className="flex items-center justify-between">
        <h2 className={cx('font-display text-[18px] font-bold tracking-[-0.02em]', featured ? 'text-white' : 'text-ink')}>{plan.name}</h2>
      </div>
      <p className={cx('mt-1.5 text-[15.5px]', featured ? 'text-white/75' : 'text-muted')}>{plan.blurb}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        {plan.from ? <span className={cx('text-[15px]', featured ? 'text-white/75' : 'text-muted')}>{ui.from}</span> : null}
        <span className={cx('font-display text-[46px] font-bold tabular-nums tracking-[-0.05em]', featured ? 'text-white' : 'text-ink')}>
          {ui.pricePrefix}
          {plan.price.toLocaleString(ui.locale)}
          {ui.priceSuffix}
        </span>
        <span className={cx('text-[15px]', featured ? 'text-white/75' : 'text-muted')}>{plan.unit}</span>
      </p>
      <Button href={plan.href} variant="lime" size="md" className="mt-6 w-full" arrow>
        {plan.cta}
      </Button>
      <ul className="mt-7 flex flex-col gap-3 text-[15.5px]">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span className={cx('round mt-0.5 grid size-5 shrink-0 place-items-center rounded-full', featured ? 'bg-lime text-on-lime' : 'bg-lime-soft text-leaf')}>
              <Check className="size-3" strokeWidth={3} aria-hidden />
            </span>
            <span className={featured ? 'text-white/90' : 'text-body'}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
