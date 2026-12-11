import { Eyebrow } from '../components/Badge'
import { Container } from '../components/Container'
import { CountUp } from '../components/CountUp'
import { getLang, metrics, process, processPage, steps, ui } from '../content'
import { Reveal } from '../components/Reveal'
import { Link } from '../lib/router'

/*
  The four prices on a dark band, then the three setup steps.

  These used to count up from zero when scrolled into view, so a visitor saw
  "$0 for a new site" until the section reached the screen. A price is a fact:
  it is on the page at once, at the right value.

  The steps are a rail, not a list: a number on a line, the words, and the
  painted spot for each one. The line draws down and the steps arrive in order
  when the block comes into view. All of it is transform and opacity, it runs
  once, and nothing reads the page or listens to the scroll.
*/
export function Metrics() {
  const lang = getLang()
  return (
    <section aria-labelledby="steps-h" className="pb-24 sm:pb-32">
      <Container>
        <Reveal>
          <div className="rounded-[28px] bg-night px-6 py-10 text-on-dark ring-1 ring-white/5 sm:px-12 sm:py-14">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {metrics.map((m, i) => (
                <Reveal
                  key={m.label}
                  delay={i * 0.08}
                  className={'relative flex flex-col-reverse gap-2' + (i ? ' lg:pl-8' : '')}
                >
                  {/* The divider draws down, one after the other. */}
                  {i ? (
                    <span
                      aria-hidden
                      className="price-rule absolute left-0 top-0 hidden h-full w-px bg-white/10 lg:block"
                      style={{ ['--i' as string]: String(i) }}
                    />
                  ) : null}
                  <dt className="text-[15px] leading-snug text-white/75">{m.label}</dt>
                  <dd className="font-display text-[38px] font-bold tracking-[-0.045em] text-lime sm:text-[52px]">
                    <CountUp
                      value={m.value}
                      duration={0.9}
                      prefix={lang === 'fr' ? '' : '$'}
                      suffix={lang === 'fr' ? ' $' : ''}
                    />
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Reveal>

        <div id="process" className="mt-24 grid scroll-mt-20 gap-10 sm:mt-32 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:self-center">
            <Reveal y={28}>
              <Eyebrow>{process.eyebrow}</Eyebrow>
              <h2
                id="steps-h"
                data-sec-rule
                className="mt-4 text-balance font-display text-[36px] font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[52px]"
              >
                {process.title}
              </h2>
              <p className="mt-4 max-w-[420px] text-balance text-[17px] leading-relaxed text-muted">{process.lede}</p>
            </Reveal>
            {/* The page that shows the whole job, under the words it belongs to. */}
            <Reveal y={-20} delay={0.12} className="mt-8">
              <Link
                href={processPage.href}
                className="link-accent inline-flex min-h-11 items-center gap-1.5 rounded text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-leaf"
              >
                {ui.processLink}
                <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <Reveal y={0}>
            <ol className="relative flex flex-col gap-5">
              {/* The line the numbers sit on. It draws down once, on arrival. */}
              <span
                aria-hidden
                className="step-line absolute left-[21px] top-8 bottom-8 w-[2px] rounded-full bg-[linear-gradient(to_bottom,var(--color-leaf),color-mix(in_oklab,var(--color-leaf)_55%,transparent)_75%,transparent)]"
              />
              {steps.map((s, i) => (
                <li key={s.n} className="step relative pl-16 sm:pl-20" style={{ ['--i' as string]: String(i) }}>
                  <span
                    aria-hidden
                    className="absolute left-0 top-4 grid size-11 place-items-center rounded-full bg-lime font-display text-[15px] font-bold tracking-[-0.02em] text-night ring-4 ring-paper"
                  >
                    {s.n}
                  </span>
                  <div className="rounded-[var(--radius-card)] border border-line bg-card p-5 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised sm:p-6">
                    <div className="flex items-start gap-5">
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
                        className="step-art size-[56px] shrink-0 rounded-[14px] object-cover ring-1 ring-line sm:size-[104px] sm:rounded-[18px]"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
