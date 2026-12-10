import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PlanCard } from '../components/PlanCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { plans, pricing, ui } from '../content'
import { Link } from '../lib/router'

export function PricingTeaser() {
  return (
    <section aria-labelledby="pricing-h" className="pb-24 sm:pb-32">
      <Container>
        <SectionHeading id="pricing-h" eyebrow={pricing.eyebrow} title={pricing.title} lede={pricing.lede} />
        <div className="mt-14 flex flex-col gap-5 lg:grid lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="panel h-full">
              <PlanCard plan={p} />
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-[15.5px] text-muted">
          {pricing.note}{' '}
          <Link href={`${ui.pricingHref}#compare`} className="link-accent inline-flex min-h-11 items-center rounded focus-visible:outline-2 focus-visible:outline-leaf">
            {ui.compareLink}
          </Link>
        </p>
        <p className="mt-0 text-center text-[15.5px]">
          <Link href={`${ui.pricingHref}#fit`} className="link-accent inline-flex min-h-11 items-center rounded font-medium focus-visible:outline-2 focus-visible:outline-leaf">
            {ui.fitLink}
          </Link>
        </p>
        <Reveal y={48} className="mt-8 flex flex-col items-center gap-2">
          <Button href={ui.contactHref} size="lg" arrow>
            {ui.callLabel}
          </Button>
          <p className="text-[15px] text-faint">{ui.freeNote}</p>
        </Reveal>
      </Container>
    </section>
  )
}
