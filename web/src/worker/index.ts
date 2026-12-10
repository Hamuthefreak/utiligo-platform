import { Hono } from 'hono'

import { bootFor, headFor, notFound, notFoundFr, pages } from '../lib/seo'
// The same list the build writes into the HTML files, so the two hosts agree.
import { plainFor } from '../lib/plain'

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

const demos: Record<string, string> = {
  '/demos/barber': '/demos/barber/index.html',
  '/demos/dental': '/demos/dental/index.html',
  '/demos/shop': '/demos/shop/index.html',
  '/demos/resto': '/demos/resto/index.html',
  '/demos/contractor': '/demos/contractor/index.html',
  '/demos/salon': '/demos/salon/index.html',
  '/demos/plumber': '/demos/plumber/index.html',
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

  // A request for a real file (script, picture, sitemap) is not a page: hand
  // it to the asset server as it is, as before.
  if (/\.[a-z0-9]+$/i.test(path)) return c.env.ASSETS.fetch(c.req.raw)

  // The blank shell, not the page file: the build filled every page file at
  // build time, and the Worker fills the same markers here. The shell has no
  // title and no head, so the page gets only the tags written below.
  const shell = new URL('/shell.html', url)
  const res = await c.env.ASSETS.fetch(new Request(shell, { headers: c.req.raw.headers }))
  const type = res.headers.get('content-type') ?? ''
  if (!type.includes('text/html')) return res

  // A wrong address under /fr gets the French 404: same page, French head.
  const known = pages[path]
  const page = known ?? (path === '/fr' || path.startsWith('/fr/') ? notFoundFr : notFound)

  // The language of the document, so a crawler and a visitor with JavaScript
  // off get the right one before React runs.
  const html = (await res.text())
    .replace('<html lang="en">', `<html lang="${page.lang === 'fr' ? 'fr-CA' : 'en'}">`)
    .replace('<!--SEO-->', headFor(page))
    .replace('<!--NOSCRIPT-->', known ? plainFor(path, page.lang) : '')
    .replace('<!--BOOT-->', bootFor(page.lang))

  return new Response(html, {
    status: known ? 200 : 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' },
  })
})

export default app
