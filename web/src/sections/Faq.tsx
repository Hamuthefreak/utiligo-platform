import { Accordion } from '../components/Accordion'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { faq, ui } from '../content'
import { Link } from '../lib/router'

export function Faq({ items = faq, title = ui.faqTitle }: { items?: readonly { q: string; a: string }[]; title?: string }) {
  return (
    <section id="questions" aria-labelledby="faq-h" className="scroll-mt-20 pb-24 sm:pb-32">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          align="left"
          id="faq-h"
          eyebrow={ui.faqEyebrow}
          title={title}
          lede={
            <>
              {ui.faqLede}{' '}
              <Link href={ui.contactHref} className="link-accent rounded focus-visible:outline-2 focus-visible:outline-leaf">
                {ui.faqLedeLink}
              </Link>
              .
            </>
          }
        />
        <Reveal delay={0.08}>
          <Accordion items={items} />
        </Reveal>
      </Container>
    </section>
  )
}
