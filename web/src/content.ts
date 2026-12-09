/*
  The site speaks two languages. Each one has its own file with the same shape:
  content.en.ts and content.fr.ts. This module picks the right one for the page
  that is on screen and hands the same names to every component, so no
  component has to know which language it is drawing.

  App sets the language before it renders the page. The values below read the
  current language on every access, so a switch re-renders the whole tree in
  the other language.
*/
import { en } from './content.en'
import { fr } from './content.fr'
import type { Dict } from './content.en'

export type { Plan } from './content.en'
export type { Dict } from './content.en'

export type Lang = 'en' | 'fr'

let lang: Lang = 'en'

export function setLang(next: Lang) {
  lang = next
}

export function getLang(): Lang {
  return lang
}

const dict = (): Dict => (lang === 'fr' ? fr : en)

/* A stand-in for one key of the dictionary. Arrays keep their methods bound to
   the real array, so `plans.map(...)` works as it always did. */
function pick<K extends keyof Dict>(key: K): Dict[K] {
  return new Proxy({} as Dict[K], {
    get(_target, prop) {
      const value = dict()[key] as unknown as Record<string | symbol, unknown>
      const out = value[prop as string]
      return typeof out === 'function' ? (out as (...args: unknown[]) => unknown).bind(value) : out
    },
  })
}

export const brand = pick('brand')
export const images = pick('images')
export const nav = pick('nav')
export const hero = pick('hero')
export const clients = pick('clients')
export const pillars = pick('pillars')
export const exemples = pick('exemples')
export const trades = pick('trades')
export const processPage = pick('processPage')
export const guides = pick('guides')
export const metrics = pick('metrics')
export const process = pick('process')
export const steps = pick('steps')
export const trust = pick('trust')
export const includes = pick('includes')
export const cta = pick('cta')
export const faq = pick('faq')
export const faqPage = pick('faqPage')
export const check = pick('check')
export const plans = pick('plans')
export const comparison = pick('comparison')
export const pricing = pick('pricing')
export const pricingFaq = pick('pricingFaq')
export const contact = pick('contact')
export const footer = pick('footer')
export const wizard = pick('wizard')
export const onePager = pick('onePager')
export const compare = pick('compare')
export const ui = pick('ui')
