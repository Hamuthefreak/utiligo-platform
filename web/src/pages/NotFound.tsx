import { Button } from '../components/Button'
import { getLang, images, nav, ui } from '../content'
import { Link, useLocation } from '../lib/router'

export function NotFound() {
  const { path } = useLocation()
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-40 pt-32" aria-labelledby="nf-h">
      <img src={images.loneTree} alt={ui.altTree} width={1200} height={800} className="nf-photo absolute inset-0 -z-10 size-full object-cover object-[30%_60%]" decoding="async" />
      {/* The photo hands over to the page under it, with no straight edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[240px] bg-[linear-gradient(to_bottom,rgb(18_21_17/0)_0%,color-mix(in_oklab,var(--color-paper)_34%,transparent)_34%,color-mix(in_oklab,var(--color-paper)_80%,transparent)_70%,var(--color-paper)_90%,rgb(18_21_17/0)_100%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-paper)_92%,transparent),color-mix(in_srgb,var(--color-paper)_60%,transparent)_45%,transparent_75%)] max-md:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-paper)_94%,transparent),color-mix(in_srgb,var(--color-paper)_86%,transparent)_55%,color-mix(in_srgb,var(--color-paper)_68%,transparent))]" />
      <div className="mx-auto w-full max-w-[1140px] sm:px-3">
        <div className="max-w-[460px]">
          <p className="font-display text-[15px] font-semibold text-leaf">{ui.nfEyebrow}</p>
          <h1 id="nf-h" className="mt-3 font-display text-[44px] font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[60px]">
            {ui.nfTitle}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-body">
            {ui.nfBody} <code className="rounded-[6px] bg-card/80 py-0.5 pl-1.5 pr-1 font-mono text-[15px] text-ink">{path}</code>. {ui.nfBody2}
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button href={getLang() === 'fr' ? '/fr' : '/'} arrow>
              {ui.backHome}
            </Button>
            <Button href={ui.pricingHref} variant="dark">
              {ui.nfPrices}
            </Button>
            <Button href="mailto:hello@utiligo.ca" variant="outline">
              {ui.emailUs}
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[15.5px]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 min-w-11 items-center rounded font-medium text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-leaf">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
