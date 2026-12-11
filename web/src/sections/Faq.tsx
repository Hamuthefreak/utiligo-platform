import { Accordion } from '../components/Accordion'
import { Eyebrow } from '../components/Badge'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { faq, ui } from '../content'
import { Link } from '../lib/router'

/*
  The questions, beside a column that holds its ground: a bigger heading, the
  line that says where to write, and a hairline under it. The column stays put
  while the answers are read, so the left side is not a strip of empty paper
  beside a tall list. The rows arrive in order, once, on transform and opacity.
*/
export function Faq({ items = faq, title = ui.faqTitle }: { items?: readonly { q: string; a: string }[]; title?: string }) {
  return (
    <section id="questions" aria-labelledby="faq-h" className="scroll-mt-20 pb-24 sm:pb-32">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal y={28}>
            <Eyebrow>{ui.faqEyebrow}</Eyebrow>
            <h2
              id="faq-h"
              data-sec-rule
              className="mt-4 text-balance font-display text-[36px] font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[48px]"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-[420px] text-balance text-[16px] leading-relaxed text-muted sm:text-[17px]">
              {ui.faqLede}{' '}
              <Link href={ui.contactHref} className="link-accent rounded focus-visible:outline-2 focus-visible:outline-leaf">
                {ui.faqLedeLink}
              </Link>
              .
            </p>
            <hr className="mt-8 max-w-[420px] border-line" />
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <Accordion items={items} className="faq-rows" />
        </Reveal>
      </Container>
    </section>
  )
}
