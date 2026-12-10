import { ArrowUpRight } from 'lucide-react'
import { Suspense } from 'react'

import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { LazySitePreview } from '../components/LazySitePreview'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { check, exemples, pillars, ui } from '../content'
import { Link, withSlash } from '../lib/router'

/* Three demo cards. Each one names the trade, the neighbourhood and one thing
   the build does. No result numbers: a demo cannot claim one. */
export function Pillars() {
  return (
    /*
      The hero ends in solid paper. This section starts in the same paper and
      lets it go over 340 px, so the two meet on one colour and the page's own
      background arrives without a line. Without this, the paper of the hero
      met the tinted page under it on a straight edge.
    */
    <section
      id="services"
      aria-labelledby="pillars-h"
      className="scroll-mt-20 bg-[linear-gradient(to_bottom,var(--color-paper)_0,var(--color-paper)_40px,transparent_340px)] pb-24 pt-12 sm:pb-32 sm:pt-16"
    >
      <Container>
        <SectionHeading id="pillars-h" eyebrow={pillars.eyebrow} title={pillars.title} lede={pillars.lede} />
        {/*
          On a phone the three demos are one strip you swipe sideways, one
          card at a time: each card snaps to the middle and the page never
          moves with the finger. From 768 px up they sit in three columns.
          The scrollbar is hidden, so the strip reads as cards, not a table.
        */}
        <div
          data-lenis-prevent
          className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-smooth gap-4 overflow-x-auto overscroll-x-contain px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
        >
          {pillars.items.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full w-[calc(100vw-40px)] shrink-0 snap-center [scroll-snap-stop:always] sm:w-[62vw] md:w-auto md:shrink">
              <Card
                pad="none"
                className="group flex h-full flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-1 hover:border-line-strong hover:shadow-raised"
              >
                <div className="flex h-[272px] items-center bg-[linear-gradient(180deg,var(--color-wash),var(--color-card))] px-5 py-6">
                  <div className="flex h-full w-full items-center justify-center">
                    <Suspense fallback={<div className="h-full w-[186px] rounded-[22px] bg-card" />}>
                      <LazySitePreview variant="phone" word={p.word} kicker={p.kicker} action={p.action} image={p.image} />
                    </Suspense>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 border-t border-line p-6">
                  <div>
                    <h3 className="font-display text-[19px] font-bold tracking-[-0.025em] text-ink">{p.title}</h3>
                    <p className="mt-1 text-[15px] leading-snug text-muted">{p.who}</p>
                  </div>
                  <dl className="flex flex-col gap-2.5 text-[15px] leading-snug">
                    <div className="flex gap-3">
                      <dt className="w-11 shrink-0 pt-px font-display text-[12.5px] font-semibold text-faint">{ui.before}</dt>
                      <dd className="text-muted">{p.before}</dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-11 shrink-0 pt-px font-display text-[12.5px] font-semibold text-leaf">{ui.now}</dt>
                      <dd className="text-body">{p.now}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                    <a
                      href={withSlash(p.demo)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-[8px] font-display text-[15px] font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4 transition-colors duration-200 hover:text-leaf-deep focus-visible:outline-2 focus-visible:outline-leaf"
                    >
                      {ui.openDemo}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                    <Link
                      href={p.href}
                      className="inline-flex min-h-11 items-center rounded-[8px] font-display text-[15px] font-semibold text-leaf underline decoration-leaf/0 decoration-2 underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-leaf-deep hover:decoration-leaf focus-visible:outline-2 focus-visible:outline-leaf"
                    >
                      {ui.seeCosts}
                    </Link>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal y={-36} className="mt-10 flex justify-center">
          <Link
            href={exemples.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-card px-5 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          >
            {exemples.homeLine}
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal className="mt-3 text-center">
          <Link
            href={check.href}
            className="inline-flex min-h-11 items-center rounded-[8px] text-[15px] font-medium text-muted underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-200 hover:text-leaf-deep hover:decoration-leaf focus-visible:outline-2 focus-visible:outline-leaf"
          >
            {check.homeLine}
          </Link>
        </Reveal>
      </Container>
    </section>
  )
}
