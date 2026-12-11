import { Badge } from '../components/Badge'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { getLang, includes, trust, ui } from '../content'
import { streetPicture } from '../lib/pictures'

/*
  The proof band. It replaced the template's testimonial because there is no
  real quote to show yet. Every line here is a fact the studio can stand
  behind: no customer count, no stars, no invented name.
*/
export function Trust() {
  return (
    <section aria-labelledby="trust-h" className="pb-24 sm:pb-32">
      <Container>
        <Reveal>
          <div className="rounded-[28px] border border-line bg-[linear-gradient(135deg,var(--color-lime-soft),var(--color-card)_55%,var(--color-haze))] p-8 shadow-card sm:p-12">
            <h2 id="trust-h" className="sec-rule max-w-[560px] text-balance font-display text-[26px] font-semibold leading-[1.25] tracking-[-0.03em] text-ink sm:text-[34px]">
              {trust.title}
            </h2>
            <p className="mt-3 max-w-[520px] text-[15.5px] leading-relaxed text-muted">{trust.lede}</p>
            {/* The block was words only; one painted street gives it a place. */}
            <figure className="mt-8 overflow-hidden rounded-[20px] border border-line/70">
              <img
                src={streetPicture.src}
                alt={streetPicture.alt[getLang()]}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                data-pic
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {trust.facts.map((f, i) => (
                <li key={f.title}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <div className="flex h-full flex-col rounded-[var(--radius-card-sm)] border border-line/70 bg-card p-5 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised">
                      <p className="flex items-center gap-2 font-display text-[15.5px] font-semibold text-ink">
                        <span className="round size-1.5 rounded-full bg-lime ring-2 ring-lime-soft" aria-hidden />
                        {f.title}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-16 text-center">
          <p className="font-display text-[16px] font-semibold text-ink">{ui.everySiteIncludes}</p>
          <ul className="mx-auto mt-5 flex max-w-[760px] flex-wrap justify-center gap-2" aria-label={ui.everySiteIncludes}>
            {includes.map((s, i) => (
              <li key={s}>
                <Reveal delay={i * 0.08} y={24}>
                  <Badge tone="outline" size="lg" className="transition-colors duration-200 hover:border-lime hover:bg-lime-soft/60">
                    {s}
                  </Badge>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
