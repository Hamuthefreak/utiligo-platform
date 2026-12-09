import { useEffect } from 'react'

import { Logo } from '../components/Logo'
import { QrCode } from '../components/QrCode'
import { brand, exemples, faqPage, onePager, plans, pricing, trust, ui } from '../content'
import { getLang } from '../content'
import { money } from '../lib/money'
import { Link } from '../lib/router'

/*
  The leave-behind: one A4 sheet, printed or emailed, that says what I do, what
  it costs, what the work looks like, and how to start. Nothing new is claimed
  here: every line comes from a page of the site. On a phone the same sheet
  stacks and reads in one scroll.

  The print rules live in styles.css under `body.one-pager`, so no other page
  changes when a visitor prints.
*/
export function OnePager() {
  // Marks the document while this page is open, for the print rules.
  useEffect(() => {
    document.body.classList.add('one-pager')
    return () => document.body.classList.remove('one-pager')
  }, [])

  const lang = getLang()
  const plan = (id: string) => plans.find((p) => p.id === id)!
  const rows = ['new', 'redesign', 'landing'].map((id) => {
    const p = plan(id)
    return { id, name: p.name, blurb: p.blurb, price: money(p.price, lang), from: Boolean(p.from) }
  })
  const demos = exemples.items.slice(0, 3)

  return (
    <article className="px-4 pb-16 pt-24 sm:px-6" aria-labelledby="sheet-h">
      <div className="no-print mx-auto mb-4 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3">
        <p className="text-[13.5px] leading-snug text-muted">{onePager.printHint}</p>
        <button
          type="button"
          onClick={() => window.print()}
          className="round inline-flex h-11 items-center gap-2 rounded-full bg-night px-5 font-display text-[13.5px] font-semibold text-on-dark transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
        >
          {onePager.print}
        </button>
      </div>

      <div className="sheet mx-auto">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <Logo className="-ml-1" />
            <h1 id="sheet-h" className="mt-3 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[28px]">
              {brand.tagline}
            </h1>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">{brand.city}</p>
        </header>

        <section className="mt-4" aria-label={onePager.factsTitle}>
          <h2 className="sheet-h2">{onePager.factsTitle}</h2>
          <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {trust.facts.map((f) => (
              <li key={f.title}>
                <p className="text-[13px] leading-snug text-ink">
                  <span className="font-semibold">{f.title}.</span> <span className="text-body">{f.body}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5" aria-labelledby="sheet-prices">
          <h2 id="sheet-prices" className="sheet-h2">
            {onePager.pricesTitle}
          </h2>
          <table className="mt-2 w-full border-collapse text-left">
            <caption className="sr-only">{onePager.pricesTitle}</caption>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-line align-baseline">
                  <th scope="row" className="py-1.5 pr-3 text-[13px] font-semibold text-ink">
                    {r.name}
                    <span className="block text-[11.5px] font-normal text-muted">{r.blurb}</span>
                  </th>
                  <td className="py-1.5 pl-3 text-right whitespace-nowrap font-display text-[14px] font-bold text-ink">
                    {r.from ? <span className="text-[11px] font-medium text-muted">{ui.from} </span> : null}
                    {r.price}
                  </td>
                </tr>
              ))}
              <tr className="border-t border-line align-baseline">
                <th scope="row" className="py-1.5 pr-3 text-[13px] font-semibold text-ink">
                  {pricing.care.name}
                  <span className="block text-[11.5px] font-normal text-muted">{pricing.care.blurb}</span>
                </th>
                <td className="py-1.5 pl-3 text-right whitespace-nowrap font-display text-[14px] font-bold text-ink">
                  {pricing.care.amount}
                  <span className="text-[11px] font-medium text-muted"> {pricing.care.per}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mt-5" aria-labelledby="sheet-work">
          <h2 id="sheet-work" className="sheet-h2">
            {onePager.examplesTitle}
          </h2>
          <ul className="mt-2 grid grid-cols-3 gap-2.5">
            {demos.map((d) => (
              <li key={d.id} className="break-inside-avoid">
                <img
                  src={d.image}
                  alt={d.alt}
                  width={560}
                  height={440}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-[6px] border border-line object-cover"
                />
                <p className="mt-1.5 font-display text-[11.5px] font-semibold leading-tight text-ink">{d.name}</p>
                <p className="text-[10.5px] text-muted">{d.tradeLabel}</p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11.5px] text-muted">
            {onePager.examplesMore.split('utiligo.ca/exemples')[0]}
            <Link href={exemples.href} className="link-accent font-semibold">
              utiligo.ca/exemples
            </Link>
          </p>
        </section>

        <section className="mt-5 border-t border-line pt-3" aria-labelledby="sheet-start">
          <h2 id="sheet-start" className="sheet-h2">
            {onePager.startTitle}
          </h2>
          <p className="mt-1.5 text-[13px] leading-snug text-body">{faqPage.endBody}</p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <p className="text-[13px] text-ink">
              <span className="text-muted">{ui.emailLabel} </span>
              <a href={`mailto:${brand.email}`} className="font-semibold underline decoration-line underline-offset-2">
                {brand.email}
              </a>
            </p>
            <p className="flex items-baseline gap-2 text-[13px] text-ink">
              <span className="text-muted">{onePager.phoneLabel}</span>
              <span aria-hidden className="inline-block h-[15px] w-[44mm] border-b border-line-strong sm:w-[52mm]" />
            </p>
          </div>
          <p className="mt-1 text-[10.5px] text-faint">{onePager.phoneNote}</p>
        </section>

        <footer className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-3">
          <div className="flex items-center gap-3">
            <QrCode url={onePager.url} label={onePager.qrLabel} className="qr size-[30mm] shrink-0" />
            <div>
              <p className="font-display text-[13px] font-bold tracking-[-0.02em] text-ink">utiligo.ca</p>
              <p className="text-[11px] leading-snug text-muted">{onePager.qrCaption}</p>
            </div>
          </div>
        </footer>
      </div>
    </article>
  )
}
