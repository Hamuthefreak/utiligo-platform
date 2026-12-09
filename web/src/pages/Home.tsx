import { BeforeAfter } from '../sections/BeforeAfter'
import { Cta } from '../sections/Cta'
import { Faq } from '../sections/Faq'
import { Hero } from '../sections/Hero'
import { Metrics } from '../sections/Metrics'
import { Pillars } from '../sections/Pillars'
import { PricingTeaser } from '../sections/PricingTeaser'
import { Trust } from '../sections/Trust'

export function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Metrics />
      <Trust />
      <BeforeAfter />
      <PricingTeaser />
      <Faq />
      <Cta />
    </>
  )
}
