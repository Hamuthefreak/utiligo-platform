import { Container } from '../components/Container'
import { CountUp } from '../components/CountUp'
import { metrics, process, processPage, steps, ui } from '../content'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Link } from '../lib/router'

/* Proof numbers on a dark band, then the three setup steps. */
export function Metrics() {
  return (
    <section aria-labelledby="steps-h" className="pb-24 sm:pb-32">
      <Container>
        <Reveal>
          <div className="rounded-[28px] bg-night px-6 py-10 text-on-dark ring-1 ring-white/5 sm:px-12 sm:py-14">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08} className="flex flex-col-reverse gap-2">
                  <dt className="text-[15px] leading-snug text-white/75">{m.label}</dt>
                  <dd className="font-display text-[36px] font-bold tracking-[-0.045em] text-lime sm:text-[48px]">
                    <CountUp value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} />
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Reveal>

        <div id="process" className="mt-24 grid scroll-mt-20 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 sm:mt-32">
          <SectionHeading align="left" id="steps-h" eyebrow={process.eyebrow} title={process.title} lede={process.lede} />
          <ol className="flex flex-col gap-4">
            {steps.map((s, i) => (
              <li key={s.n}>
                <Reveal
                  delay={i * 0.08}
                  className="group flex items-center gap-5 rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised"
                >
                  <span className="font-display text-[16px] font-bold text-leaf transition-colors group-hover:text-leaf-deep" aria-hidden>
                    {s.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[16px] leading-relaxed text-muted">{s.body}</p>
                  </div>
                  <img
                    src={s.spot}
                    alt={s.spotAlt}
                    width={240}
                    height={316}
                    loading="lazy"
                    decoding="async"
                    className="ambient-slow round hidden size-16 shrink-0 self-center rounded-[16px] object-cover ring-1 ring-line sm:block"
                  />
                </Reveal>
              </li>
            ))}
          </ol>
          {/* The three steps in short, then the page that shows the whole job. */}
          <Reveal y={-36} className="mt-6 lg:col-start-2">
            <Link
              href={processPage.href}
              className="link-accent inline-flex min-h-11 items-center rounded text-[15px] focus-visible:outline-2 focus-visible:outline-leaf"
            >
              {ui.processLink}
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
