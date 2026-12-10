/*
  The same four edits the Worker makes to the shell, from the same source:
  language, head tags, the no-JS block and the first-paint block. The build
  runs this for every route, so an Apache host and the Worker cannot drift.
*/
import type { PageSeo } from '../src/lib/seo'
import { bootFor, headFor, notFound, pages } from '../src/lib/seo'
import { plainFor } from '../src/lib/plain'

export function fill(template: string, page: PageSeo, plain: string): string {
  return template
    .replace('<html lang="en">', `<html lang="${page.lang === 'fr' ? 'fr-CA' : 'en'}">`)
    .replace('<!--SEO-->', headFor(page))
    .replace('<!--NOSCRIPT-->', plain)
    .replace('<!--BOOT-->', bootFor(page.lang))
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
