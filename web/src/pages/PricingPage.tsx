import { Check, Minus } from 'lucide-react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { PlanCard } from '../components/PlanCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { comparison, faqPage, plans, pricing, pricingFaq, ui } from '../content'
import { Link } from '../lib/router'
import { cx } from '../lib/cx'
import { BeforeAfter } from '../sections/BeforeAfter'
import { Faq } from '../sections/Faq'
import { FitWizard } from '../sections/FitWizard'

/* The four price rows: three project sizes and the monthly care plan. */
const rows = [
  ...plans.map((p) => ({ id: p.id, name: p.name, amount: `${p.from ? `${ui.from} ` : ''}${ui.pricePrefix}${p.price.toLocaleString(ui.locale)}${ui.priceSuffix}`, note: p.unit })),
  { id: 'care', name: pricing.care.name, amount: pricing.care.amount, note: pricing.care.per },
]

export function PricingPage() {
  return (
    <>
      <PageHeader eyebrow={pricing.eyebrow} title={pricing.title} lede={pricing.lede}>
        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-[13.5px] text-body">{ui.onePayment}</p>
          <p className="text-[13.5px] text-body">{ui.halfToStart}</p>
        </div>
      </PageHeader>

      <Container className="pb-24">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="panel h-full">
              <PlanCard plan={p} />
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center">
          <Link href={faqPage.href} className="link-accent inline-flex min-h-11 items-center rounded text-[13.5px] focus-visible:outline-2 focus-visible:outline-leaf">
            {faqPage.pricingLink}
          </Link>
        </p>

        <BeforeAfter size="full" />

        <FitWizard />

        <section id="calculator" aria-labelledby="calc-h" className="mt-24 scroll-mt-24">
          <Reveal y={48}>
            <Card pad="lg" glow={false} className="grid gap-10 bg-[linear-gradient(140deg,#fffdf8,#f8f6ec_60%,#eef3e6)] lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 id="calc-h" className="font-display text-[28px] font-bold tracking-[-0.04em] text-ink sm:text-[34px]">
                {ui.whichFits}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{ui.whichFitsBody}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{pricing.note}</p>
            </div>
              <ul className="flex flex-col gap-2.5" aria-live="polite">
              {rows.map(({ id, name, amount, note }) => {
                const on = id === 'new'
                return (
                  <li key={id} className={cx('flex items-center justify-between rounded-[14px] px-5 py-4', on ? 'bg-night text-on-dark' : 'bg-wash text-ink')}>
                    <span className="flex items-center gap-2 font-display text-[15px] font-semibold">{name}</span>
                    <span className="font-display text-[20px] font-bold tracking-[-0.03em]">
                      {amount}
                      <span className={cx('ml-1 text-[13px] font-medium', on ? 'text-white/75' : 'text-muted')}>{note}</span>
                    </span>
                  </li>
                )
              })}
              </ul>
            </Card>
          </Reveal>
        </section>

        <section id="compare" aria-labelledby="compare-h" className="mt-24 scroll-mt-24">
          <SectionHeading id="compare-h" title={ui.compareTitle} lede={ui.compareLede} />
          <div className="mt-10 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-card shadow-card" tabIndex={0} role="region" aria-label={ui.compareTableLabel}>
            <table className="w-full min-w-[640px] text-left text-[14.5px]">
              <caption className="sr-only">{ui.caption}</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-[34%] px-6 py-5 font-display text-[14px] font-semibold text-muted">
                    {ui.includedCol}
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="px-6 py-5 font-display text-[16px] font-bold text-ink">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {comparison.groups.map((g) => (
                <tbody key={g.name}>
                  <tr>
                    <th colSpan={4} scope="colgroup" className="bg-lime-soft/60 px-6 py-2.5 font-display text-[13px] font-semibold text-leaf-deep">
                      {g.name}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-line transition-colors duration-200 hover:bg-lime-soft/25">
                      <th scope="row" className="px-6 py-3.5 font-normal text-body">
                        {r.label}
                      </th>
                      {r.values.map((v, i) => (
                        <td key={i} className="px-6 py-3.5 text-ink">
                          {v === true ? (
                            <Check className="size-4 text-leaf" strokeWidth={3} aria-label={ui.included} role="img" />
                          ) : v === false ? (
                            <Minus className="size-4 text-faint" aria-label={ui.notIncluded} role="img" />
                          ) : (
                            v
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <Reveal y={-36} className="mt-8 flex flex-col items-center justify-center gap-3 text-center text-[15px] text-body sm:flex-row">
            {ui.notSure}
            <Button href={ui.contactHref} arrow size="md">
              {ui.callLabel}
            </Button>
          </Reveal>
        </section>
      </Container>
      <Faq items={pricingFaq} title={ui.pricingFaqTitle} />
    </>
  )
}
