import { useRef } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { cta, images, ui } from '../content'
import { useParallax } from '../lib/useParallax'

/* Closing call to action over the painted meadow path. The path drifts
   slowly against the scroll and breathes while it sits still. */
export function Cta() {
  const section = useRef<HTMLElement>(null)
  const layer = useRef<HTMLDivElement>(null)

  useParallax(layer, section, 'through', 34, -34)

  return (
    <section ref={section} aria-labelledby="cta-h" className="pb-20">
      <Container>
        <Reveal y={48}>
          <div className="relative isolate overflow-hidden rounded-[28px] px-6 pb-56 pt-16 text-center sm:px-12 sm:pb-72 sm:pt-20">
            <div ref={layer} className="absolute inset-0 -z-10">
              <img src={images.meadowPath} alt={ui.altMeadow} width={1200} height={800} className="cta-photo ambient-slow size-full object-cover object-[center_70%]" loading="lazy" decoding="async" />
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-paper)_82%,transparent),color-mix(in_oklab,var(--color-paper)_50%,transparent)_40%,transparent_70%)]" />
            <h2 id="cta-h" className="mx-auto max-w-[620px] text-balance font-display text-[34px] font-bold leading-[1.04] tracking-[-0.045em] text-ink sm:text-[50px]">
              {cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[480px] text-balance text-[16px] leading-relaxed text-body">{cta.lede}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              <Button href={cta.primary.href} arrow>
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="dark">
                {cta.secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
