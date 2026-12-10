import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { check, faqPage, onePager, ui } from '../content'
import { Link } from '../lib/router'

/*
  The long question page. The accordion shows one answer at a time; the Worker
  writes the same questions as a plain list for a visitor with JavaScript off,
  and the same strings go into the FAQPage JSON-LD in the head.
*/
export function FaqPage() {
  return (
    <>
      <PageHeader eyebrow={faqPage.eyebrow} title={faqPage.title} lede={faqPage.lede} />
      <Container className="pb-24">
        <div className="mx-auto max-w-[820px]">
          <Reveal>
            <Accordion items={faqPage.items} defaultOpen={null} level={2} />
          </Reveal>

          <Reveal y={48} className="mt-10">
            <Card pad="lg" glow={false} className="flex flex-col items-start gap-5 bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">{faqPage.endTitle}</h2>
                <p className="mt-1.5 text-[16px] leading-relaxed text-muted">{faqPage.endBody}</p>
              </div>
              <Button href={ui.contactHref} arrow size="lg" className="h-auto max-w-full py-3">
                <span className="block whitespace-normal text-center leading-snug">{faqPage.endLabel}</span>
              </Button>
            </Card>
          </Reveal>

          <Reveal y={-36} className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
            <Link href={faqPage.pricesHref} className="link-accent inline-flex min-h-11 items-center rounded text-[15px] focus-visible:outline-2 focus-visible:outline-leaf">
              {faqPage.pricesLabel}
            </Link>
            <Link href={check.href} className="link-accent inline-flex min-h-11 items-center rounded text-[15px] focus-visible:outline-2 focus-visible:outline-leaf">
              {check.homeLine}
            </Link>
            <Link href={onePager.href} className="link-accent inline-flex min-h-11 items-center rounded text-[15px] focus-visible:outline-2 focus-visible:outline-leaf">
              {onePager.faqLink}
            </Link>
          </Reveal>
        </div>
      </Container>
    </>
  )
}
