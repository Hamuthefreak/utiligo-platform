/* utiligo.ca — the only script on the page.
   Two jobs: mark the section you are reading, and send the enquiry form. */

/* ── 1. Contact form ──────────────────────────────────────────────────────
   The site is static, so there is no server to post to. Right now the form
   hands the message to the visitor's email app (mailto:).

   To deliver enquiries properly, put a form service URL on the next line —
   Formspree (https://formspree.io/f/xxxxxxx) or Web3Forms
   (https://api.web3forms.com/submit) both work as-is. Nothing else changes:
   the form note under the button rewrites itself, and the page posts JSON.
   Remember to allow that origin in the connect-src of .htaccess too.       */
const CONTACT_ENDPOINT = ''

const MAILBOX = 'hello@utiligo.ca' // keep in step with the address in index.html

const form = document.getElementById('enquiry')
const statusEl = document.getElementById('form-status')
const noteEl = document.getElementById('form-note')

function setStatus(text, tone) {
  statusEl.textContent = text
  if (tone) statusEl.dataset.tone = tone
  else delete statusEl.dataset.tone
}

function markInvalid(field, invalid) {
  if (invalid) field.setAttribute('aria-invalid', 'true')
  else field.removeAttribute('aria-invalid')
}

if (form && CONTACT_ENDPOINT) {
  noteEl.innerHTML =
    'Sent straight from this page. Prefer to write directly? ' +
    '<a href="mailto:' + MAILBOX + '">' + MAILBOX + '</a>.'
}

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault()

    const fields = {
      name: form.elements.name,
      email: form.elements.email,
      message: form.elements.message,
    }

    let firstInvalid = null
    for (const [key, field] of Object.entries(fields)) {
      const empty = !field.value.trim()
      const badEmail = key === 'email' && field.value.trim() && !field.validity.valid
      const invalid = empty || badEmail
      markInvalid(field, invalid)
      if (invalid && !firstInvalid) firstInvalid = field
    }

    if (firstInvalid) {
      setStatus('Please fill in your name, email and a line about the business.', 'error')
      firstInvalid.focus()
      return
    }

    const data = {
      name: form.elements.name.value.trim(),
      business: form.elements.business.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      need: form.elements.need.value,
      site: form.elements.site.value.trim(),
      message: form.elements.message.value.trim(),
    }

    if (!CONTACT_ENDPOINT) {
      const subject = 'Website enquiry — ' + (data.business || data.name)
      const body = [
        'Name: ' + data.name,
        'Business: ' + (data.business || '—'),
        'Email: ' + data.email,
        'Phone: ' + (data.phone || '—'),
        'Looking for: ' + data.need,
        'Current site: ' + (data.site || '—'),
        '',
        data.message,
      ].join('\n')

      window.location.href =
        'mailto:' + MAILBOX +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body)

      setStatus('Your email app should be opening now. If nothing happens, write to ' + MAILBOX + '.', 'ok')
      return
    }

    setStatus('Sending…')
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('HTTP ' + response.status)
      form.reset()
      setStatus('That’s in. I’ll reply by email.', 'ok')
    } catch (error) {
      setStatus('That didn’t send. Email ' + MAILBOX + ' directly and I’ll pick it up.', 'error')
    }
  })
}

/* ── 2. Section marker ────────────────────────────────────────────────────
   Marks the band you are reading on the street line. No layout work, and it
   is skipped entirely when the visitor has asked for less motion. */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

if (!reducedMotion.matches) {
  const bands = Array.from(document.querySelectorAll('.band[data-band]'))
  let queued = false

  const update = () => {
    queued = false
    const line = window.innerHeight * 0.38
    let nearest = null
    let best = Infinity

    for (const band of bands) {
      const box = band.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) continue
      const distance = Math.abs(box.top - line)
      if (distance < best) {
        best = distance
        nearest = band
      }
    }

    for (const band of bands) {
      if (band === nearest) band.setAttribute('data-current', '')
      else band.removeAttribute('data-current')
    }
  }

  const request = () => {
    if (queued) return
    queued = true
    window.requestAnimationFrame(update)
  }

  window.addEventListener('scroll', request, { passive: true })
  window.addEventListener('resize', request, { passive: true })
  update()
}
