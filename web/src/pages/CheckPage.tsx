import { Copy, Mail } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { check, ui } from '../content'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'

/*
  The free check. Eight radio groups, so Tab reaches the first question, the
  arrow keys move between Yes and No, and Space picks one. The score counts the
  yes answers; the band appears when all eight are answered. Nothing leaves the
  page: no storage, no request. With JavaScript off the Worker writes the same
  eight questions and the three bands as a plain list.
*/
const total = 8

export function CheckPage() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => Array(total).fill(null))
  const [copy, setCopy] = useState<'idle' | 'done' | 'fail'>('idle')

  const answered = answers.filter((a) => a !== null).length
  const yes = answers.filter((a) => a === true).length
  const done = answered === total
  const band = done ? (yes >= 7 ? 'job' : yes >= 4 ? 'calls' : 'weekly') : null
  const current = check.bands.find((b) => b.id === band)

  const url = window.location.origin + check.href
  const mailto = `mailto:?subject=${encodeURIComponent(check.mailSubject)}&body=${encodeURIComponent(check.mailBody)}`

  const pick = (i: number, value: boolean) =>
    setAnswers((a) => {
      const next = [...a]
      next[i] = value
      return next
    })

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopy('done')
    } catch {
      setCopy('fail')
    }
  }

  return (
    <>
      <PageHeader eyebrow={check.eyebrow} title={check.title} lede={check.lede} />

      <Container className="pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <Card pad="lg">
            <p className="text-[15px] leading-relaxed text-muted">{check.noSite}</p>
            <div role="group" aria-label={check.groupLabel} className="mt-6 flex flex-col gap-5">
              {check.questions.map((q, i) => {
                const id = `check-${i}`
                return (
                  <fieldset key={id} className="border-t border-line pt-5 first:border-0 first:pt-0">
                    <legend className="sr-only">
                      {i + 1}. {q.q}
                    </legend>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <div className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime-soft font-display text-[15px] font-bold text-leaf-deep"
                        >
                          {i + 1}
                        </span>
                        <div>
                          <p className="block text-[15.5px] font-semibold leading-snug text-ink">{q.q}</p>
                          {q.hint ? <p className="mt-1 text-[15px] leading-snug text-muted">{q.hint}</p> : null}
                        </div>
                      </div>
                      <div id={id} className="flex shrink-0 gap-2 pl-9 sm:pl-0">
                        {[true, false].map((value) => {
                          const on = answers[i] === value
                          return (
                            <label key={String(value)} className="relative">
                              <input
                                type="radio"
                                name={id}
                                value={value ? 'yes' : 'no'}
                                checked={on}
                                onChange={() => pick(i, value)}
                                className="peer sr-only"
                              />
                              <span
                                className={cx(
                                  'grid h-11 min-w-[72px] cursor-pointer place-items-center rounded-full border px-4 font-display text-[15px] font-semibold transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf',
                                  on ? 'border-night bg-night text-on-dark' : 'border-line-strong bg-card text-body hover:bg-wash',
                                )}
                              >
                                {value ? check.yes : check.no}
                                <span className="sr-only"> — {q.q}</span>
                              </span>
                            </label>
                          )
                        })}
                      </div>
                    </div>
                  </fieldset>
                )
              })}
            </div>
          </Card>

          <Card tone="dark" pad="lg" className="lg:sticky lg:top-24">
            <p className="font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white/70">{check.scoreTitle}</p>
            <p className="mt-2 font-display text-[60px] font-bold leading-none tracking-[-0.05em] text-white">
              {yes}
              <span className="ml-1 text-[26px] text-lime"> / {total}</span>
            </p>

            <p role="status" aria-live="polite" className="mt-4 text-[15px] leading-relaxed text-white/75">
              {done && current ? `${current.range}: ${current.name}` : `${answered} ${check.progress}`}
            </p>

            {done && current ? (
              <>
                <h2 className="mt-5 font-display text-[21px] font-bold tracking-[-0.03em] text-white">{current.name}</h2>
                <p className="mt-2 text-[15.5px] leading-relaxed text-white/80">{current.meaning}</p>
                <p className="mt-4 text-[15.5px] font-semibold text-lime">{current.step}</p>
                <div className="mt-4">
                  <Button href={current.href} size="md" arrow>
                    {current.cta}
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers(Array(total).fill(null))
                    setCopy('idle')
                  }}
                  className="round mt-4 inline-flex min-h-11 items-center rounded-[8px] text-[15px] font-medium text-white/75 underline decoration-white/30 decoration-1 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-leaf"
                >
                  {check.reset}
                </button>
              </>
            ) : (
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{check.pending}</p>
            )}
          </Card>
        </div>

        <section id="bands" aria-labelledby="bands-h" className="mt-20 scroll-mt-24">
          <Reveal>
            <h2 id="bands-h" className="text-balance font-display text-[28px] font-bold tracking-[-0.04em] text-ink sm:text-[34px]">
              {check.bandsTitle}
            </h2>
            <p className="mt-2 max-w-[560px] text-[16px] leading-relaxed text-muted">{check.bandsLede}</p>
          </Reveal>
          <ul className="mt-8 grid gap-4 lg:grid-cols-3">
            {check.bands.map((b, i) => {
              const on = band === b.id
              return (
                <li key={b.id} className="h-full">
                  <Reveal delay={i * 0.08} className="h-full">
                    <Card pad="md" className={cx('flex h-full flex-col gap-3', on ? 'border-leaf ring-2 ring-leaf/35' : 'border-line')}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-deep">{b.range}</p>
                        {on ? (
                          <span className="rounded-full bg-night px-2.5 py-1 font-display text-[15px] font-semibold uppercase tracking-[0.1em] text-on-dark">
                            {check.bandHere}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="font-display text-[19px] font-bold leading-snug tracking-[-0.03em] text-ink">{b.name}</h3>
                      <p className="text-[15.5px] leading-relaxed text-muted">{b.meaning}</p>
                      <div className="mt-auto border-t border-line pt-3">
                        <p className="text-[15px] font-semibold text-ink">{b.step}</p>
                        <Link
                          href={b.href}
                          className="link-accent mt-0.5 inline-flex min-h-11 items-center rounded-[6px] text-[15px] focus-visible:outline-2 focus-visible:outline-leaf"
                        >
                          {b.cta}
                        </Link>
                      </div>
                    </Card>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </section>

        <Reveal y={48} className="mt-16">
          <Card pad="lg" glow={false} className="flex flex-col items-start gap-5 bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))] sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[520px]">
              <h2 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">{check.callTitle}</h2>
              <p className="mt-1.5 text-[16px] leading-relaxed text-muted">{check.callBody}</p>
            </div>
            <Button href={ui.contactHref} arrow size="lg" className="h-auto max-w-full py-3">
              <span className="block whitespace-normal text-center leading-snug">{check.callLabel}</span>
            </Button>
          </Card>
        </Reveal>

        <Reveal y={-36} className="mt-12">
          <div data-glow className="mx-auto max-w-[720px] rounded-[20px] border border-line bg-card/60 p-6 text-center">
            <h2 className="font-display text-[18px] font-bold tracking-[-0.02em] text-ink">{check.sendTitle}</h2>
            <p className="mt-1.5 text-[15.5px] leading-relaxed text-muted">{check.sendBody}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Button onClick={copyLink} variant="dark" icon={<Copy className="size-4" aria-hidden />}>
                {check.copy}
              </Button>
              <Button href={mailto} variant="outline" icon={<Mail className="size-4" aria-hidden />}>
                {check.mail}
              </Button>
            </div>
            <p role="status" aria-live="polite" className="mt-3 min-h-5 text-[15px] leading-relaxed text-body">
              {copy === 'done' ? check.copied : null}
              {copy === 'fail' ? (
                <>
                  {check.copyFail} <span className="break-all font-semibold text-ink">{url}</span>
                </>
              ) : null}
            </p>
            <p className="text-[15px] text-faint">{check.privacy}</p>
          </div>
        </Reveal>
      </Container>
    </>
  )
}
