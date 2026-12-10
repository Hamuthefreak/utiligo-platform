/*
  Utiligo service worker.

  One versioned cache. Bump CACHE when the shell changes: every older Utiligo
  cache is deleted, first on install and again on activate, so a phone never
  keeps an old picture next to the new one.

  Pages are network first: while the phone has signal the visitor always gets
  the fresh page, and the cache is only a fallback. The four hero pictures are
  network first too, and asked for with `cache: "reload"`, so the sharp set
  wins even while the worker is replacing the old cache. Other files are
  cached first and refreshed in the background.

  Never cached: anything that is not a GET, the contact form's data, /api/*,
  and the host's analytics (the Cloudflare beacon and /cdn-cgi/*).
*/
const CACHE = 'utiligo-v20'
const PREFIX = 'utiligo-'

const PAGES = [
  '/',
  '/pricing/',
  '/exemples/',
  '/faq/',
  '/check/',
  '/contact/',
  '/fr/',
  '/fr/tarifs/',
  '/fr/exemples/',
  '/fr/faq/',
  '/fr/verification/',
  '/fr/contact/',
  '/one-pager/',
  '/fr/feuillet/',
  '/process/',
  '/barbers/',
  '/plumbers/',
  '/clinics/',
  '/electricians/',
  '/salons/',
  '/restaurants/',
  '/depanneurs/',
  '/fr/electriciens/',
  '/fr/salons/',
  '/fr/restaurants/',
  '/fr/depanneurs/',
  '/fr/processus/',
  '/fr/barbiers/',
  '/fr/plombiers/',
  '/fr/cliniques/',
  '/guides/',
  '/guides/website-for-a-barbershop/',
  '/guides/getting-more-calls/',
  '/guides/website-cost-montreal/',
  '/guides/google-maps-for-local-business/',
  '/guides/instagram-or-website/',
  '/guides/how-to-ask-for-reviews/',
  '/fr/guides/',
  '/fr/guides/site-pour-un-barbier/',
  '/fr/guides/plus-d-appels/',
  '/fr/guides/prix-site-web-montreal/',
  '/fr/guides/google-maps/',
  '/fr/guides/instagram-ou-site-web/',
  '/fr/guides/comment-demander-un-avis/',
  '/demos/resto/',
  '/demos/contractor/',
  '/demos/salon/',
  '/demos/plumber/',
]

const FILES = [
  '/precache.json',
  '/manifest.webmanifest',
  '/fonts/inter.woff2',
  '/fonts/plus-jakarta-sans.woff2',
  '/favicon.svg',
  '/favicon-32.png',
  '/icon-16.png',
  '/icon-48.png',
  '/brand/mark-96.png',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  /* The hero scene is not precached: it is 500 KB the visitor may never draw,
     and the hero handler below saves whichever size the screen asks for. */
  '/images/meadow-path.webp',
  '/images/lone-tree.webp',
  '/images/street.webp',
  '/images/sample-barber-sm.webp',
  '/images/sample-clinic-sm.webp',
  '/images/sample-shop-sm.webp',
  '/images/sample-barber.webp',
  '/images/sample-clinic.webp',
  '/images/sample-shop.webp',
  '/images/sample-resto.webp',
  '/images/sample-contractor.webp',
  '/images/sample-salon.webp',
  '/images/spot-call.webp',
  '/images/spot-plan.webp',
  '/images/spot-launch.webp',
  '/images/ba-before-en.webp',
  '/images/ba-after-en.webp',
  '/images/ba-before-fr.webp',
  '/images/ba-after-fr.webp',
  '/images/grain.webp',
]

const OFFLINE_TEXT = {
  en: 'You are offline. This page is saved on your phone.',
  fr: 'Vous êtes hors ligne. Cette page est enregistrée sur votre téléphone.',
}

/* Shown only when a page was never saved: an address the visitor never opened. */
const OFFLINE_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#b8d5ec"><title>Offline · Utiligo</title>
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px;background:linear-gradient(180deg,#b8d5ec 0%,#d9e7ef 48%,#f7f8f5 100%);font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511}main{max-width:420px;background:#fffdf8;border:1px solid #e6e3d6;border-radius:20px;padding:28px;box-shadow:0 18px 40px -24px rgba(18,21,17,.35)}h1{font-size:24px;line-height:1.15;letter-spacing:-.03em;margin:0 0 8px}p{margin:0 0 8px;color:#4b5348}p.fr{border-top:1px solid #e6e3d6;padding-top:12px;margin-top:14px}a{color:#2a5a12;font-weight:600}</style></head>
<body><main><h1>You are offline</h1><p>${OFFLINE_TEXT.en} Open the site again once you have signal.</p>
<p class="fr" lang="fr">${OFFLINE_TEXT.fr} Revenez au site quand le réseau revient.</p>
<p><a href="/">utiligo.ca</a></p></main></body></html>`

/* The sharp hero set. These four are always asked for from the network. */
const HERO = new Set([
  '/images/hero.webp?v=2',
  '/images/hero-1280.webp?v=2',
  '/img/meadow-1280.webp',
  '/images/hero-front.webp?v=2',
  '/images/hero-front-1280.webp?v=2',
  '/img/front-1280.webp',
  '/images/hero-work.webp',
  '/img/work-640.webp',
])

/* Delete every older Utiligo cache, so old files are removed, not renamed. */
async function dropOldCaches() {
  const keys = await caches.keys()
  await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))
}

/* The hashed JS and CSS files, listed by scripts/postbuild.mjs. */
async function precacheAssets(cache) {
  try {
    const res = await fetch('/precache.json', { cache: 'reload' })
    if (!res.ok) return
    const list = await res.json()
    await Promise.all(list.map((url) => cache.add(url).catch(() => {})))
  } catch {
    /* no list: the pages still work, the scripts load from the network */
  }
}

async function precache() {
  const cache = await caches.open(CACHE)
  await Promise.all(
    [...PAGES, ...FILES].map(async (url) => {
      try {
        await cache.add(new Request(url, { cache: 'reload' }))
      } catch {
        /* one missing file must not stop the install */
      }
    }),
  )
  await precacheAssets(cache)
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      await dropOldCaches()
      await precache()
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      await self.clients.claim()
    })(),
  )
})

/* A cached page, with one small line that says the phone is offline. */
async function offlinePage(cached, isFrench) {
  const html = await cached.text()
  const line = isFrench ? OFFLINE_TEXT.fr : OFFLINE_TEXT.en
  const note = `<div role="status" id="offline-note" style="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:80;max-width:calc(100% - 32px);background:#121511;color:#f7f8f5;padding:10px 18px;border-radius:999px;font:600 13px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.45)">${line}</div>`
  const body = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, `${note}</body>`) : html + note
  return new Response(body, {
    status: cached.status,
    statusText: cached.statusText,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  })
}

async function page(request, url) {
  const cache = await caches.open(CACHE)
  try {
    const fresh = await fetch(request)
    // Only the plain address is stored: never a URL with the visitor's answers.
    if (fresh && fresh.ok && !url.search) cache.put(url.pathname, fresh.clone())
    return fresh
  } catch {
    const cached = (await cache.match(request, { ignoreSearch: true })) || (await cache.match(url.pathname))
    if (cached) return offlinePage(cached, url.pathname.startsWith('/fr'))
    return new Response(OFFLINE_HTML, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } })
  }
}

/*
  A hero picture: the network first, with the HTTP cache skipped, so a new
  file always wins. The saved copy is only for a visitor with no signal.
*/
async function heroAsset(request) {
  const cache = await caches.open(CACHE)
  try {
    const fresh = await fetch(request, { cache: 'reload' })
    if (fresh && fresh.ok) cache.put(request, fresh.clone())
    return fresh
  } catch {
    const cached = await cache.match(request)
    return cached || new Response('', { status: 504, statusText: 'Offline' })
  }
}

async function asset(request) {
  const cache = await caches.open(CACHE)
  const cached = await cache.match(request)
  const network = fetch(request)
    .then((response) => {
      if (response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone())
      return response
    })
    .catch(() => null)
  if (cached) return cached
  const response = await network
  return response || new Response('', { status: 504, statusText: 'Offline' })
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)

  if (url.origin !== self.location.origin) return

  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/cdn-cgi/') || url.pathname === '/sw.js') return

  if (request.mode === 'navigate') {
    event.respondWith(page(request, url))
    return
  }

  if (HERO.has(url.pathname + url.search)) {
    event.respondWith(heroAsset(request))
    return
  }

  event.respondWith(asset(request))
})
