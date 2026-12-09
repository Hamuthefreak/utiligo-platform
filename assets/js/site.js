/* utiligo.ca — one small script for index.html, pricing.html, contact.html
   and 404.html. Two jobs: the phone menu, and the enquiry form.

   There is no server on this host, so the form opens the visitor's own email
   app with every field filled in, and the note under each button says so.

   To deliver enquiries without the email app instead, put a form service URL
   on the next line (https://formspree.io/f/xxxxxxx or
   https://api.web3forms.com/submit work unchanged). The form then posts JSON
   to it and the note rewrites itself. Add that origin to connect-src and
   form-action in the Content-Security-Policy line of .htaccess too. */

const CONTACT_ENDPOINT = ''
const MAILBOX = 'hello@utiligo.ca'

/* ── Header line on scroll ────────────────────────────────────────────── */

const masthead = document.querySelector('.masthead')
if (masthead) {
  const onScroll = () => {
    if (window.scrollY > 8) masthead.setAttribute('data-stuck', '')
    else masthead.removeAttribute('data-stuck')
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

/* ── Phone menu ───────────────────────────────────────────────────────── */

const menuLayer = document.getElementById('mobile-menu')
const menuOpen = document.querySelector('[data-open-menu]')

function setMenu(open) {
  if (!menuLayer || !menuOpen) return
  menuLayer.hidden = !open
  menuOpen.setAttribute('aria-expanded', open ? 'true' : 'false')
  document.body.style.overflow = open ? 'hidden' : ''
  const target = open ? menuLayer.querySelector('[data-close-menu]') : menuOpen
  if (target) target.focus()
}

if (menuLayer && menuOpen) {
  menuOpen.addEventListener('click', () => setMenu(true))
  menuLayer.querySelectorAll('[data-close-menu]').forEach((button) =>
    button.addEventListener('click', () => setMenu(false))
  )
  menuLayer.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => setMenu(false))
  )
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menuLayer.hidden) setMenu(false)
  })
}

/* ── Enquiry forms → email app ────────────────────────────────────────── */

function read(form, name) {
  const field = form.elements[name]
  return field ? String(field.value || '').trim() : ''
}

document.querySelectorAll('form[data-enquiry]').forEach((form) => {
  const status = form.querySelector('[data-form-status]')

  function say(text) {
    if (status) status.textContent = text
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()

    const data = {
      name: read(form, 'name'),
      business: read(form, 'business'),
      email: read(form, 'email'),
      phone: read(form, 'phone'),
      need: read(form, 'need'),
      site: read(form, 'site'),
      message: read(form, 'message'),
    }

    const emailField = form.elements.email
    const badEmail = data.email && emailField && !emailField.validity.valid
    const needsMessage = !!form.elements.message
    const missing = !data.name || !data.email || badEmail || (needsMessage && !data.message)

    ;[['name', !data.name], ['email', !data.email || badEmail], ['message', needsMessage && !data.message]].forEach(
      (pair) => {
        const field = form.elements[pair[0]]
        if (!field) return
        if (pair[1]) field.setAttribute('aria-invalid', 'true')
        else field.removeAttribute('aria-invalid')
      }
    )

    if (missing) {
      say('Please fill in your name, a working email address and a line about the business.')
      const first = !data.name ? form.elements.name : !data.email || badEmail ? form.elements.email : form.elements.message
      if (first) first.focus()
      return
    }

    const lines = [
      'Name: ' + data.name,
      'Business: ' + (data.business || '—'),
      'Email: ' + data.email,
      'Phone: ' + (data.phone || '—'),
      'Looking for: ' + (data.need || '—'),
      'Current site: ' + (data.site || '—'),
      '',
      data.message,
    ]

    if (!CONTACT_ENDPOINT) {
      const subject = 'Website enquiry — ' + (data.business || data.name)
      window.location.href =
        'mailto:' + MAILBOX +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'))
      say('Your email app should open now, with the details filled in. If nothing happens, write to ' + MAILBOX + '.')
      return
    }

    say('Sending…')
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('HTTP ' + response.status)
      form.reset()
      say('That is in. I will reply by email.')
    } catch (error) {
      say('That did not send. Email ' + MAILBOX + ' directly and I will pick it up.')
    }
  })
})
