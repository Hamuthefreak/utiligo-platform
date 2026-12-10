/*
  The same four edits the Worker makes to the shell, from the same source:
  language, head tags, the no-JS block and the first-paint block. The build
  runs this for every route, so an Apache host and the Worker cannot drift.
*/
import type { PageSeo } from '../src/lib/seo'
import { bootFor, headFor, notFound, pages } from '../src/lib/seo'
import { plainFor } from '../src/lib/plain'

/*
  The first paint waits for the stylesheet, so the stylesheet must be the
  first thing the browser finds. Vite writes it last in the head, after the
  module script and after the hero picture preload, which on a slow link puts
  a picture ahead of the paint. Move the sheet up, move the picture down.
*/
function orderHead(html: string): string {
  const sheet = html.match(/<link rel="stylesheet"[^>]*>/)?.[0]
  const hero = html.match(/<link rel="preload" as="image"[^>]*>/)?.[0]
  if (!sheet && !hero) return html
  let out = html
  if (sheet) out = out.replace(sheet, '')
  if (hero) out = out.replace(hero, '')
  if (sheet) out = out.replace(/(<meta charset="[^"]*">)/, `$1\n    ${sheet}`)
  if (hero) out = out.replace('</head>', `    ${hero}\n  </head>`)
  return out
}

export function fill(template: string, page: PageSeo, plain: string): string {
  const html = template
    .replace('<html lang="en">', `<html lang="${page.lang === 'fr' ? 'fr-CA' : 'en'}">`)
    .replace('<!--SEO-->', headFor(page))
    .replace('<!--NOSCRIPT-->', plain)
    .replace('<!--BOOT-->', bootFor(page.lang))
  return orderHead(html)
}

/* One file per page in `pages`: the Worker's route table, nothing more. */
export function render(template: string): { path: string; html: string }[] {
  return Object.values(pages).map((page) => ({
    path: page.path,
    html: fill(template, page, plainFor(page.path, page.lang)),
  }))
}

/* The 404 document Apache serves. Same head as the Worker's not-found page. */
export function render404(template: string): string {
  return fill(template, notFound, '')
}
