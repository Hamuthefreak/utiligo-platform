import { Check } from 'lucide-react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { getLang, processPage, ui } from '../content'
import { processPicture } from '../lib/pictures'

/*
  The whole job on one page: seven steps in order, each with what the client
  has in hand at the end, then the three worries owners bring to the first
  call. The words live in content.en.ts and content.fr.ts under `processPage`;
  the same step list feeds the HowTo structured data in src/lib/seo.ts.
*/
export function ProcessPage() {
  return (
    <>
      <PageHeader eyebrow={processPage.eyebrow} title={processPage.title} lede={processPage.lede} />

      <Container className="pb-24">
        <Reveal y={-24}>
          <figure className="mx-auto max-w-[880px] overflow-hidden rounded-[28px] border border-line shadow-card">
            <img
              src={processPicture.src}
              alt={processPicture.alt[getLang()]}
              width={1200}
              height={648}
              loading="lazy"
              decoding="async"
              className="aspect-[1200/648] w-full object-cover"
            />
          </figure>
        </Reveal>

        <ol className="relative mx-auto mt-14 flex max-w-[880px] flex-col gap-4 pl-16">
          {/* The connector draws itself as the list comes up the screen. */}
          <span
            aria-hidden
            className="proc-line absolute left-[21px] top-8 bottom-8 w-[2px] rounded-full bg-[linear-gradient(to_bottom,var(--color-leaf),color-mix(in_oklab,var(--color-leaf)_35%,transparent)_75%,transparent)]"
          />
          {processPage.steps.map((s, i) => (
            <li key={s.title} className="panel relative">
              <span
                aria-hidden
                className="round absolute -left-16 top-5 grid size-11 place-items-center rounded-full bg-night font-display text-[15px] font-bold text-lime"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <Reveal delay={i * 0.08}>
                <Card>
                  <div className="min-w-0">
                    <h2 className="font-display text-[21px] font-bold leading-snug tracking-[-0.025em] text-ink sm:text-[23px]">{s.title}</h2>
                    <p className="mt-2 text-[16px] leading-relaxed text-muted">{s.body}</p>
                    <p className="mt-3 flex items-start gap-2 rounded-[12px] bg-lime-soft/70 px-3 py-2.5 text-[15px] font-medium leading-snug text-leaf-deep">
                      <Check className="mt-0.5 size-4 shrink-0" strokeWidth={3} aria-hidden />
                      <span>
                        <span className="font-display font-bold">{processPage.getLabel}</span> {s.get}
                      </span>
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>

        <section aria-labelledby="worries-h" className="mt-24">
          <SectionHeading id="worries-h" title={processPage.worriesTitle} lede={processPage.worriesLede} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {processPage.worries.map((w, i) => (
              <li key={w.q} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <Card className="flex h-full flex-col gap-2">
                    <h3 className="text-balance font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink">{w.q}</h3>
                    <p className="text-[15.5px] leading-relaxed text-muted">{w.a}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <Reveal y={48} className="mt-16">
          <Card
            pad="lg"
            glow={false}
            className="flex flex-col items-start gap-6 bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="max-w-[520px]">
              <h2 className="font-display text-[24px] font-bold tracking-[-0.03em] text-ink sm:text-[30px]">{processPage.closingTitle}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">{processPage.closingBody}</p>
            </div>
            <Button href={ui.contactHref} size="lg" arrow className="h-auto max-w-full py-3">
              <span className="block whitespace-normal text-center leading-snug">{processPage.closingCta}</span>
            </Button>
          </Card>
        </Reveal>
      </Container>
    </>
  )
}
