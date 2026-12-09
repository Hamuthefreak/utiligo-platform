import { Hono } from 'hono'

import {
  bootFor,
  headFor,
  noScriptCheck,
  noScriptContact,
  noScriptExamples,
  noScriptFaq,
  noScriptFor,
  noScriptGuide,
  noScriptGuides,
  noScriptHome,
  noScriptOnePager,
  noScriptProcess,
  noScriptTrade,
  notFound,
  notFoundFr,
  pages,
} from '../lib/seo'

/*
  The Worker in front of the static site. It writes the title, description,
  share tags and JSON-LD into the HTML for each page, so a crawler sees them
  without running JavaScript. It also writes the plain-text page a visitor
  gets with JavaScript off, and the first-paint lines that show before the
  script arrives. Unknown paths get the same app with a 404 status.

  The six demo sites are plain HTML files with their own head. They are served
  as they are, at a clean path without the .html.
*/
type Env = { ASSETS: Fetcher }
type Lang = 'en' | 'fr'

const demos: Record<string, string> = {
  '/demos/barber': '/demos/barber/index.html',
  '/demos/dental': '/demos/dental/index.html',
  '/demos/shop': '/demos/shop/index.html',
  '/demos/resto': '/demos/resto/index.html',
  '/demos/contractor': '/demos/contractor/index.html',
  '/demos/salon': '/demos/salon/index.html',
  '/demos/plumber': '/demos/plumber/index.html',
}

/* The plain page for a visitor with JavaScript off, per route. */
function plainFor(path: string, lang: Lang): string {
  switch (path) {
    case '/':
    case '/fr':
      return noScriptHome(lang)
    case '/contact':
    case '/fr/contact':
      return noScriptContact(lang)
    case '/pricing':
    case '/fr/tarifs':
      return noScriptFor(lang)
    case '/faq':
    case '/fr/faq':
      return noScriptFaq(lang)
    case '/exemples':
    case '/fr/exemples':
      return noScriptExamples(lang)
    case '/check':
    case '/fr/verification':
      return noScriptCheck(lang)
    case '/one-pager':
    case '/fr/feuillet':
      return noScriptOnePager(lang)
    case '/process':
    case '/fr/processus':
      return noScriptProcess(lang)
    case '/barbers':
    case '/fr/barbiers':
      return noScriptTrade(lang, 'barber')
    case '/plumbers':
    case '/fr/plombiers':
      return noScriptTrade(lang, 'plumber')
    case '/clinics':
    case '/fr/cliniques':
      return noScriptTrade(lang, 'clinic')
    case '/electricians':
    case '/fr/electriciens':
      return noScriptTrade(lang, 'electrician')
    case '/salons':
    case '/fr/salons':
      return noScriptTrade(lang, 'salon')
    case '/restaurants':
    case '/fr/restaurants':
      return noScriptTrade(lang, 'restaurant')
    case '/depanneurs':
    case '/fr/depanneurs':
      return noScriptTrade(lang, 'depanneur')
    case '/guides':
    case '/fr/guides':
      return noScriptGuides(lang)
    case '/guides/website-for-a-barbershop':
    case '/fr/guides/site-pour-un-barbier':
      return noScriptGuide(lang, 'barbershop')
    case '/guides/getting-more-calls':
    case '/fr/guides/plus-d-appels':
      return noScriptGuide(lang, 'calls')
    case '/guides/website-cost-montreal':
    case '/fr/guides/prix-site-web-montreal':
      return noScriptGuide(lang, 'cost')
    case '/guides/google-maps-for-local-business':
    case '/fr/guides/google-maps':
      return noScriptGuide(lang, 'maps')
    case '/guides/instagram-or-website':
    case '/fr/guides/instagram-ou-site-web':
      return noScriptGuide(lang, 'instagram')
    case '/guides/how-to-ask-for-reviews':
    case '/fr/guides/comment-demander-un-avis':
      return noScriptGuide(lang, 'reviews')
    default:
      return ''
  }
}

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', async (c) => {
  const url = new URL(c.req.url)
  const path = url.pathname.replace(/\/+$/, '') || '/'

  const demo = demos[path]
  if (demo) {
    // The asset server redirects /x/index.html to /x/. Follow it inside the
    // asset fetch, so the browser gets the page and not the redirect.
    return c.env.ASSETS.fetch(
      new Request(new URL(demo, url), { method: 'GET', headers: c.req.raw.headers, redirect: 'follow' }),
    )
  }

  const res = await c.env.ASSETS.fetch(c.req.raw)
  const type = res.headers.get('content-type') ?? ''
  if (!type.includes('text/html')) return res

  // A wrong address under /fr gets the French 404: same page, French head.
  const known = pages[path]
  const page = known ?? (path === '/fr' || path.startsWith('/fr/') ? notFoundFr : notFound)

  // The language of the document, so a crawler and a visitor with JavaScript
  // off get the right one before React runs.
  const html = (await res.text())
    .replace('<html lang="en">', `<html lang="${page.lang}">`)
    .replace('<!--SEO-->', headFor(page))
    .replace('<!--NOSCRIPT-->', known ? plainFor(path, page.lang) : '')
    .replace('<!--BOOT-->', bootFor(page.lang))

  return new Response(html, {
    status: known ? res.status : 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' },
  })
})

export default app
