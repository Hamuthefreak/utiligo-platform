import { ArrowLeft, Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Eyebrow } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { ui, wizard } from '../content'
import { cx } from '../lib/cx'

/*
  Three questions, one screen each, then one of the four real prices.

  The rules are plain: every answer ends on a package that exists on this page,
  or on the free call. "Just looking" never gets a hard sell. Nothing is stored
  and nothing is sent: the answers live in this component until the visitor
  leaves the page.

  Keyboard: the options are native radio buttons, so the arrow keys move
  between them and Enter picks one. Tab reaches Back and Next.
*/
type Answers = { site?: string; job?: string; when?: string }
type ResultKey = 'landing' | 'redesign' | 'new' | 'care' | 'call'

function recommend(a: Answers): ResultKey {
  // No rush: the softest honest answer.
  if (a.when === 'looking') return a.site === 'none' ? 'call' : 'care'
  // No site yet: one page for hours and a phone number, more pages for the rest.
  if (a.site === 'none') return a.job === 'info' ? 'landing' : 'new'
  // They asked for a redesign: keep the pages Google knows.
  if (a.site === 'redesign') return 'redesign'
  // An old site that must take bookings or do everything needs a new build.
  return a.job === 'book' || a.job === 'all' ? 'new' : 'redesign'
}

export function FitWizard() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const firstOption = useRef<HTMLInputElement>(null)
  const done = step >= wizard.questions.length
  const result = done ? wizard.results[recommend(answers)] : null

  // Move focus to the first option of each new question, so the keyboard
  // user does not have to hunt for it. Not on the first paint.
  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    if (step < wizard.questions.length) firstOption.current?.focus()
  }, [step])

  const question = wizard.questions[step]
  const answered = question ? Boolean(answers[question.key]) : false

  return (
    <section id="fit" aria-labelledby="fit-h" className="mt-24 scroll-mt-24">
      <Card pad="lg" className="mx-auto max-w-[820px] overflow-hidden bg-[linear-gradient(140deg,var(--color-card),var(--color-wash)_60%,var(--color-lime-soft))]">
        <div className="flex flex-col gap-3">
          <Eyebrow>{wizard.eyebrow}</Eyebrow>
          <h2 id="fit-h" className="sec-rule text-balance font-display text-[28px] font-bold tracking-[-0.04em] text-ink sm:text-[34px]">
            {wizard.title}
          </h2>
          <p className="max-w-[520px] text-[16px] leading-relaxed text-muted">{wizard.lede}</p>
        </div>

        {/* Full width of the card: a narrow column left the right side empty. */}
        <div className="mt-8">
          {!done ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-[15px] font-semibold text-muted">
                  {wizard.progress} {step + 1} {wizard.of} {wizard.questions.length}
                </p>
                <div className="h-1 w-24 overflow-hidden rounded-full bg-line" aria-hidden>
                  <div
                    className="h-full rounded-full bg-leaf transition-[width] duration-500 ease-[var(--ease-brand)]"
                    style={{ width: `${((step + 1) / wizard.questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <fieldset key={question.key} className="mt-5">
                <legend className="font-display text-[19px] font-bold tracking-[-0.02em] text-ink">{question.q}</legend>
                <div className="mt-4 flex flex-col gap-2">
                  {question.options.map((o, i) => (
                    <label key={o.value} className="block cursor-pointer">
                      <input
                        ref={i === 0 ? firstOption : undefined}
                        type="radio"
                        name={question.key}
                        value={o.value}
                        checked={answers[question.key] === o.value}
                        onChange={() => setAnswers((s) => ({ ...s, [question.key]: o.value }))}
                        className="peer sr-only"
                      />
                      <span className="flex items-center gap-3 rounded-[14px] border border-line bg-card px-4 py-3.5 text-[16px] text-ink transition-[border-color,background-color] duration-200 hover:border-line-strong peer-checked:border-leaf peer-checked:bg-lime-soft/60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf">
                        <span
                          aria-hidden
                          className="grid size-4 shrink-0 place-items-center rounded-full border border-line-strong bg-card transition-colors peer-checked:border-leaf peer-checked:bg-leaf"
                        >
                          <Check className="size-2.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={4} />
                        </span>
                        {o.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className={cx(step === 0 && 'invisible')}
                >
                  <ArrowLeft className="size-4" aria-hidden />
                  {wizard.back}
                </Button>
                <Button size="md" arrow onClick={() => setStep((s) => s + 1)} disabled={!answered}>
                  {wizard.next}
                </Button>
              </div>
            </>
          ) : (
            <div className="rise-in" style={{ ['--rise' as string]: '18px', ['--rise-dur' as string]: '0.7s' }} aria-live="polite">
              <p className="font-display text-[15px] font-semibold text-leaf">{wizard.resultTitle}</p>
              <div className="mt-3 rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-card">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink">{result!.name}</h3>
                  <p className="font-display text-[20px] font-bold tracking-[-0.03em] text-leaf-deep">{result!.price}</p>
                </div>
                <ul className="mt-3 flex flex-col gap-1.5 text-[15.5px] leading-relaxed text-muted">
                  {result!.why.map((w) => (
                    <li key={w} className="flex gap-2.5">
                      <span className="round mt-[7px] size-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
                      {w}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Button
                    href={`${ui.contactHref}?need=${result!.need}&pkg=${encodeURIComponent(result!.name)}&msg=${encodeURIComponent(result!.msg)}`}
                    arrow
                  >
                    {result!.need === 'unsure' ? wizard.startCall : wizard.start}
                  </Button>
                  <Button variant="ghost" size="md" onClick={() => { setAnswers({}); setStep(0) }}>
                    {wizard.restart}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    </section>
  )
}
