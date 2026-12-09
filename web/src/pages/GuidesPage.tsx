import { ArrowRight } from 'lucide-react'

import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { guides, ui } from '../content'
import { Link } from '../lib/router'

/*
  /guides: the three articles, one line each. The words live in content.en.ts
  and content.fr.ts under `guides`; the same list feeds the head, the sitemap
  and the plain page a visitor gets with JavaScript off.
*/
export function GuidesPage() {
  return (
    <>
      <PageHeader eyebrow={guides.eyebrow} title={guides.title} lede={guides.lede} />

      <Container className="pb-24">
        <ul className="mx-auto flex max-w-[820px] flex-col gap-5">
          {guides.items.map((g, i) => (
            <li key={g.id}>
              <Reveal delay={i * 0.05}>
                <Link
                  href={g.href}
                  className="group flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-card transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7"
                >
                  <span className="min-w-0">
                    <h2 className="font-display text-[20px] font-bold leading-snug tracking-[-0.025em] text-ink sm:text-[22px]">{g.title}</h2>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{g.line}</p>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-[14px] font-semibold text-leaf-deep">
                    {guides.read}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-[820px] text-center">
          <p className="text-[15px] leading-relaxed text-muted">{ui.notSure}</p>
          <Link
            href={ui.contactHref}
            className="mt-2 inline-flex min-h-11 items-center rounded-[6px] font-display text-[15px] font-semibold text-leaf-deep underline decoration-leaf/40 decoration-1 underline-offset-4 transition-colors hover:text-leaf hover:decoration-leaf focus-visible:outline-2 focus-visible:outline-leaf"
          >
            {guides.endLabel}
          </Link>
        </div>
      </Container>
    </>
  )
}
