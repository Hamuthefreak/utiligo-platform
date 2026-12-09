import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '../components/Button'
import { Input } from '../components/Field'
import { brand, ui } from '../content'
import { useStored } from '../lib/storage'
import { validateEmail } from '../lib/validate'

/*
  Email capture in the footer. It opens the visitor's email app with the
  address filled in; nothing is stored on the server.
*/
export function SubscribeForm({ source, label, cta = ui.send }: { source: string; label: string; cta?: string }) {
  const [saved, setSaved] = useStored<string | null>(`emailed:${source}`, null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const id = `sub-${source}`

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = validateEmail(email)
    if (v) return setError(v)
    setError(undefined)
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(ui.mailSubject)}&body=${encodeURIComponent(`${ui.email}: ${email.trim()}\n\n`)}`
    setSaved(email.trim())
  }

  if (saved)
    return (
      <p className="rounded-[var(--radius-control)] bg-lime-soft px-4 py-3 text-[14px] text-ink" role="status">
        {ui.savedPrefix} <span className="font-semibold">{saved}</span>. {ui.savedSuffix} {brand.email}.{' '}
        <button type="button" className="rounded font-semibold text-leaf underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-leaf" onClick={() => setSaved(null)}>
          {ui.useAnother}
        </button>
      </p>
    )

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={id} className="font-display text-[13.5px] font-semibold text-ink">
        {label}
      </label>
      <div className="mt-2 flex gap-2">
        <Input id={id} type="email" autoComplete="email" placeholder={ui.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} className="!h-11" />
        <Button type="submit" variant="dark" className="!h-11 shrink-0">
          {cta}
        </Button>
      </div>
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-[13px] font-medium text-bad">
          {error}
        </p>
      ) : null}
    </form>
  )
}
