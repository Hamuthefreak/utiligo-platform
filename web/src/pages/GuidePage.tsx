import { ArrowLeft } from 'lucide-react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { guides, ui } from '../content'
import { Link } from '../lib/router'

/*
  One guide. The measure is capped at about 68 lowercase characters, so a line
  stays easy to read on a wide screen. Every guide here has more than four sections, so a
  short table of contents sits at the top, and each section carries its own
  heading for the link in that list.
*/
export function GuidePage({ id }: { id: string }) {
  const g = guides.items.find((x) => x.id === id) ?? guides.items[0]
  const back = guides.href

  return (
    <article>
      {/* How far into the guide you are. The browser draws it from the scroll. */}
      <div aria-hidden className="reading-line fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-lime" />
      <PageHeader align="left" eyebrow={guides.eyebrow} title={g.title} lede={g.lede} />

      <Container className="pb-24">
        <div className="mx-auto max-w-[54ch]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-faint">
              {guides.byline} · {guides.date}
            </p>
            <Link
              href={back}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[6px] text-[15px] font-medium text-body underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-leaf hover:decoration-leaf/60 focus-visible:outline-2 focus-visible:outline-leaf"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {guides.eyebrow}
            </Link>
          </div>

          <nav aria-labelledby="toc" className="mt-8 rounded-[var(--radius-card)] border border-line bg-card p-5 shadow-card">
            <h2 id="toc" className="font-display text-[15px] font-bold uppercase tracking-[0.12em] text-leaf-deep">
              {guides.toc}
            </h2>
            <ol className="mt-3 flex flex-col gap-1">
              {g.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[6px] text-[16px] text-body underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-leaf hover:decoration-leaf/60 focus-visible:outline-2 focus-visible:outline-leaf"
                  >
                    <span aria-hidden className="font-display text-[15px] font-semibold text-faint">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-14">
            {g.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-28 first:mt-0">
                <h2 className="text-balance font-display text-[24px] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[28px]">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 text-[17px] leading-[1.75] text-body">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section aria-labelledby="next" className="mt-16 border-t border-line pt-8">
            <h2 id="next" className="font-display text-[15px] font-bold uppercase tracking-[0.12em] text-leaf-deep">
              {guides.related}
            </h2>
            <ul className="mt-3 flex flex-col gap-1">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center rounded-[6px] text-[15.5px] text-body underline decoration-leaf/40 decoration-1 underline-offset-4 transition-colors hover:text-leaf hover:decoration-leaf focus-visible:outline-2 focus-visible:outline-leaf"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <Card pad="lg" className="mt-12 bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))]">
            <h2 className="text-balance font-display text-[24px] font-bold tracking-[-0.03em] text-ink sm:text-[28px]">{g.endTitle}</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{g.endBody}</p>
            <div className="mt-6">
              <Button href={ui.contactHref} size="lg" arrow className="h-auto max-w-full py-3">
                <span className="block whitespace-normal text-center leading-snug">{guides.endLabel}</span>
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </article>
  )
}
