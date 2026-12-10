import { CalendarCheck, CircleCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Field, Input, Select, Textarea } from '../components/Field'
import { InstallPrompt } from '../components/InstallPrompt'
import { Notice } from '../components/Notice'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { brand, check, contact, faqPage, images, onePager, ui } from '../content'
import { Link, useLocation } from '../lib/router'

type Input = { name: string; email: string; business: string; need: string; when: string; message: string }
const empty: Input = { name: '', email: '', business: '', need: 'new', when: 'soon', message: '' }

/* Builds the mail-app link. One function, so a real endpoint can replace it. */
export function enquiryMailto(v: Input, pkg = '') {
  const body = [
    `${ui.name}: ${v.name}`,
    `${ui.business}: ${v.business}`,
    `${ui.email}: ${v.email}`,
    `${ui.need} ${contact.needs.find((n) => n.value === v.need)?.label ?? v.need}`,
    `${ui.when} ${contact.when.find((n) => n.value === v.when)?.label ?? v.when}`,
    ...(pkg ? [`${ui.packageLabel}: ${pkg}`] : []),
    '',
    v.message,
  ].join('\n')
  const subject = `${ui.enquirySubject} — ${v.business || v.name}`
  return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function ContactPage() {
  // The fit wizard sends the package, the matching need and a first sentence.
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const needParam = params.get('need')
  const msgParam = params.get('msg') ?? ''
  const pkg = params.get('pkg') ?? ''
  const need = contact.needs.some((n) => n.value === needParam) ? needParam! : 'new'

  const [v, setV] = useState<Input>(() => ({ ...empty, need, message: msgParam }))
  const [errors, setErrors] = useState<Partial<Record<keyof Input, string>>>({})
  const [formError, setFormError] = useState<string>()
  const [done, setDone] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  // A second trip through the wizard on the same page updates the form.
  useEffect(() => {
    if (!needParam && !msgParam) return
    setV((s) => ({ ...s, need, message: msgParam || s.message }))
  }, [search, need, msgParam])

  const set = (k: keyof Input) => (e: { target: { value: string } }) => {
    setV((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs: Partial<Record<keyof Input, string>> = {}
    if (!v.name.trim()) errs.name = ui.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errs.email = ui.errEmail
    if (v.message.trim().length < 10) errs.message = ui.errMessage
    setErrors(errs)
    if (Object.keys(errs).length) {
      setFormError(ui.errForm)
      const first = Object.keys(errs)[0]
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setFormError(undefined)
    window.location.href = enquiryMailto(v, pkg)
    setDone(true)
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title={contact.title} lede={contact.lede} />
      {/*
        On a phone the form comes first. The street picture and the questions
        card used to sit above it, so a buyer saw a photograph where the form
        should be. Nothing is removed: the three blocks change order below the
        large breakpoint only.
      */}
      <Container className="flex flex-col pb-24">
        <Reveal className="order-2 mb-8 lg:order-1">
          <figure className="relative overflow-hidden rounded-[28px] border border-line shadow-card">
            <img
              src={images.street}
              alt={ui.altStreet}
              width={1200}
              height={452}
              loading="lazy"
              decoding="async"
              className="ambient-slow h-[180px] w-full object-cover object-[center_60%] sm:h-[260px]"
            />
          </figure>
        </Reveal>
        <Card tone="wash" className="order-3 mb-8 flex flex-col items-start gap-3 border border-line/70 sm:flex-row sm:items-center sm:justify-between lg:order-2">
          <div>
            <p className="font-display text-[15.5px] font-semibold text-ink">{faqPage.contactTitle}</p>
            <p className="mt-1 text-[15.5px] leading-relaxed text-muted">{faqPage.contactBody}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={faqPage.href}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-card px-4 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              {faqPage.contactLink}
            </Link>
            <Link
              href={check.href}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-card px-4 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              {check.homeLine}
            </Link>
            <Link
              href={onePager.href}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-card px-4 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              {onePager.contactLink}
            </Link>
          </div>
        </Card>
        <div className="order-1 grid gap-8 lg:order-3 lg:grid-cols-[1.25fr_0.75fr]">
          <Card pad="lg">
            <Notice tone="info" className="mb-6">
              {ui.notice}{' '}
              <a href={`mailto:${brand.email}`} className="link-accent">
                {brand.email}
              </a>
              .
            </Notice>
            {done ? (
              <div className="flex flex-col items-start gap-4" role="status">
                <CircleCheck className="size-10 text-ok" aria-hidden />
                <h2 className="font-display text-[28px] font-bold tracking-[-0.04em] text-ink">{ui.doneTitle}</h2>
                <p className="text-[15.5px] leading-relaxed text-body">
                  {ui.doneBody} <span className="font-semibold text-ink">{brand.email}</span>.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Button href={`mailto:${brand.email}`} arrow>
                    {ui.writeTo} {brand.email}
                  </Button>
                  <Button variant="outline" onClick={() => setDone(false)}>
                    {ui.backToForm}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                {pkg ? <input type="hidden" name="package" value={pkg} /> : null}
                {formError ? (
                  <Notice tone="bad" className="sm:col-span-2">
                    {formError}
                  </Notice>
                ) : null}
                <Field label={ui.name} error={errors.name}>
                  {(c) => <Input {...c} name="name" autoComplete="name" value={v.name} onChange={set('name')} />}
                </Field>
                <Field label={ui.email} error={errors.email}>
                  {(c) => <Input {...c} name="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} />}
                </Field>
                <Field label={ui.business}>
                  {(c) => <Input {...c} name="business" autoComplete="organization" value={v.business} onChange={set('business')} />}
                </Field>
                <Field label={ui.need}>
                  {(c) => (
                    <Select {...c} name="need" value={v.need} onChange={set('need')}>
                      {contact.needs.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>
                <Field label={ui.when} className="sm:col-span-2">
                  {(c) => (
                    <Select {...c} name="when" value={v.when} onChange={set('when')}>
                      {contact.when.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>
                <Field label={ui.message} error={errors.message} hint={ui.messageHint} className="sm:col-span-2">
                  {(c) => <Textarea {...c} name="message" value={v.message} onChange={set('message')} />}
                </Field>
                <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                  <Button type="submit" size="lg" arrow>
                    {ui.submit}
                  </Button>
                  <p className="text-[15px] text-faint">{ui.privacy}</p>
                  <p className="text-[15px] text-muted">
                    {ui.fallback}{' '}
                    <a href={`mailto:${brand.email}`} className="link-accent">
                      {brand.email}
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </Card>
          <aside aria-labelledby="expect-h" className="flex flex-col gap-4">
            <h2 id="expect-h" className="flex items-center gap-2 font-display text-[18px] font-bold tracking-[-0.02em] text-ink">
              <CalendarCheck className="size-5 text-leaf" aria-hidden /> {ui.expectTitle}
            </h2>
            {contact.expect.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.06}>
                <Card
                  tone="wash"
                  pad="sm"
                  className="border border-line/70 px-5 transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-brand)] hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
                >
                  <p className="flex items-center gap-2 font-display text-[15.5px] font-semibold text-ink">
                    <span className="round size-1.5 rounded-full bg-lime" aria-hidden />
                    {x.title}
                  </p>
                  <p className="mt-1 text-[15.5px] leading-relaxed text-muted">{x.body}</p>
                </Card>
              </Reveal>
            ))}
            <Card tone="wash" pad="sm" className="px-5">
              <p className="font-display text-[15.5px] font-semibold text-ink">{ui.emailLabel}</p>
              <p className="mt-1 break-all font-display text-[17px] font-bold tracking-[-0.02em] text-ink">{brand.email}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-card px-4 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                >
                  {copied ? ui.copied : ui.copyEmail}
                </button>
                <a href={`mailto:${brand.email}`} className="link-accent inline-flex min-h-11 items-center text-[15.5px]">
                  {ui.writeTo}
                </a>
              </div>
              <p className="mt-1 text-[15.5px] text-muted">{ui.weekdays}</p>
            </Card>
          </aside>
        </div>
        <InstallPrompt />
      </Container>
    </>
  )
}
