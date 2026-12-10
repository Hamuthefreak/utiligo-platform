import { ArrowUpRight } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { getLang, trades, ui } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/money'
import { withSlash } from '../lib/router'
import { tradeInside, tradePicture } from '../lib/pictures'

/*
  One template for the three trade pages. The words come from content.en.ts and
  content.fr.ts under `trades`; nothing here is written per trade, so the six
  pages keep the same bones: hero, three needs, the demo for that trade, the
  price line, three questions, the closing call.
*/
export type TradeId = 'barber' | 'plumber' | 'clinic' | 'electrician' | 'salon' | 'restaurant' | 'depanneur'

export function TradePage({ trade }: { trade: TradeId }) {
  const t = trades[trade]
  const lang = getLang()

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.headline} lede={t.lede}>
        <div className="mt-8 flex justify-center">
          {/* The French label is long: let it wrap on a narrow phone. */}
          <Button href={ui.contactHref} size="lg" arrow className="h-auto max-w-full py-3">
            <span className="block whitespace-normal text-center leading-snug">{ui.callShort}</span>
          </Button>
        </div>
        {/*
          The price, on the first screen. It sits far below, past the picture
          and the three cards, where a buyer on a phone would not look for it.
          The same three lines, moved up.
        */}
        <ul className="mx-auto mt-5 flex max-w-[520px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[14.5px] leading-snug text-muted">
          {t.prices.map((p) => (
            <li key={p.amount} className="flex items-baseline gap-1.5">
              {p.lead ? <span className="text-faint">{p.lead}</span> : null}
              <span className="font-display text-[16px] font-bold tracking-[-0.02em] text-ink">{money(p.amount, lang)}</span>
              <span>{p.note}</span>
            </li>
          ))}
        </ul>
      </PageHeader>

      <Container className="pb-24">
        {/* One painted picture for this trade, drawn for this site. */}
        <Reveal y={-24}>
          <figure className="relative -mt-4 overflow-hidden rounded-[28px] border border-line shadow-card">
            <img
              src={tradePicture[trade].src}
              alt={tradePicture[trade].alt[lang]}
              width={1200}
              height={648}
              /* The picture sits under the header, so on a phone it is the largest thing on
                 the first screen. Lazy loading it held the biggest paint back by six seconds. */
              loading="eager"
              fetchPriority="high"
              decoding="async"
              /* On a wide screen the picture was 580 px tall and pushed the page down.
                 It keeps its shape and stops at 460 px. */
              className="aspect-[1200/648] max-h-[460px] w-full object-cover"
            />
          </figure>
        </Reveal>

        <section aria-labelledby="trade-needs" className="mt-16">
          <SectionHeading id="trade-needs" title={t.needsTitle} lede={t.needsLede} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {t.needs.map((n, i) => (
              <li key={n.title} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <Card className="flex h-full flex-col gap-3">
                    <span
                      aria-hidden
                      className="round grid size-9 place-items-center rounded-full bg-lime-soft font-display text-[15px] font-bold text-leaf-deep"
                    >
                      {i + 1}
                    </span>
                    <h3 className="font-display text-[19px] font-bold leading-snug tracking-[-0.025em] text-ink">{n.title}</h3>
                    <p className="text-[15.5px] leading-relaxed text-muted">{n.body}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/*
          The page was three cards of words here. This is the trade's own counter:
          the tools and the work, close up, in the same painted palette.
        */}
        <Reveal className="mt-10">
          <figure className="overflow-hidden rounded-[28px] border border-line shadow-card">
            <img
              src={tradeInside[trade].src}
              alt={tradeInside[trade].alt[lang]}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>
        </Reveal>

        {/* The one demo built for this trade. A full page load: it is its own site. */}
        <Reveal className="mt-6">
          <a
            href={withSlash(t.demo)}
            className="group flex min-h-11 items-center gap-4 rounded-[var(--radius-card)] border border-line bg-wash px-6 py-5 transition-colors hover:border-line-strong hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          >
            <span className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 font-display text-[16.5px] font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4 transition-colors group-hover:text-leaf-deep">
                {t.demoLine}
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
              <span className="mt-1 block text-[15px] leading-snug text-muted">{t.demoNote}</span>
            </span>
          </a>
        </Reveal>

        <section aria-labelledby="trade-prices" className="mt-20">
          <Reveal>
            <Card pad="lg" className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <h2 id="trade-prices" className="font-display text-[26px] font-bold tracking-[-0.04em] text-ink sm:text-[30px]">
                  {t.pricesTitle}
                </h2>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{t.pricesNote}</p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {t.prices.map((p, i) => {
                  const dark = i === 0
                  return (
                    <li
                      key={p.amount}
                      className={cx(
                        'flex flex-col gap-1 rounded-[14px] px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3',
                        dark ? 'bg-night text-on-dark' : 'bg-wash text-ink',
                      )}
                    >
                      <span className="font-display text-[15.5px] font-semibold leading-snug">{p.note}</span>
                      <span className="whitespace-nowrap font-display text-[20px] font-bold tracking-[-0.03em]">
                        {p.lead ? (
                          <span className={cx('mr-1 text-[15px] font-medium', dark ? 'text-white/70' : 'text-muted')}>{p.lead}</span>
                        ) : null}
                        {money(p.amount, lang)}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Card>
          </Reveal>
        </section>

        <section aria-labelledby="trade-questions" className="mt-20">
          <SectionHeading id="trade-questions" title={t.questionsTitle} />
          <Reveal className="mt-10">
            <div className="mx-auto max-w-[820px]">
              <Accordion items={t.questions} defaultOpen={0} />
            </div>
          </Reveal>
        </section>

        <Reveal className="mt-20">
          <Card
            pad="lg"
            className="flex flex-col items-start gap-6 bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="max-w-[540px]">
              <h2 className="font-display text-[24px] font-bold tracking-[-0.03em] text-ink sm:text-[30px]">{t.closingTitle}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">{t.closingBody}</p>
            </div>
            <Button href={ui.contactHref} size="lg" arrow className="h-auto max-w-full py-3">
              <span className="block whitespace-normal text-center leading-snug">{t.closingCta}</span>
            </Button>
          </Card>
        </Reveal>
      </Container>
    </>
  )
}
