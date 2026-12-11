import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { brand, footer, ui } from '../content'
import { Link } from '../lib/router'

export function Footer() {
  return (
    <footer className="relative bg-transparent pb-10 pt-16">
      {/* A rule that fades at both ends: it marks the start of the footer
          without drawing a straight edge from side to side. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-line-strong)_16%,var(--color-line-strong)_84%,transparent)]"
      />
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,0.65fr)] lg:gap-8">
          <div className="max-w-[340px]">
            <Reveal>
              <span className="footer-mark inline-block">
                <Logo />
              </span>
            </Reveal>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{footer.blurb}</p>
            <div className="mt-6">
              <Button href={ui.contactHref} size="md" arrow>
                {ui.callShort}
              </Button>
              <p className="mt-2 text-[15px] text-faint">{footer.ctaNote}</p>
            </div>
          </div>
          {footer.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="flex items-center gap-2 font-display text-[15px] font-semibold text-ink">
                <span className="round size-1.5 rounded-full bg-lime" aria-hidden />
                {c.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-11 min-w-11 items-center rounded-[6px] text-[15.5px] text-muted underline decoration-transparent decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-leaf hover:decoration-leaf/60 focus-visible:outline-2 focus-visible:outline-leaf">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="relative mt-14 flex flex-col justify-between gap-1 pt-6 sm:items-center text-[15px] text-faint sm:flex-row">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-line)_22%,var(--color-line)_78%,transparent)]"
          />
          <p>{footer.legal}</p>
          <a href={`mailto:${brand.email}`} className="inline-flex min-h-11 min-w-11 items-center self-start rounded-[6px] transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-leaf">
            {brand.email}
          </a>
        </div>
      </Container>
    </footer>
  )
}
