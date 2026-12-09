/*
  The plain page for a visitor with JavaScript off, per route.

  One list, used twice: the Worker writes it into the noscript block at request
  time, and scripts/prerender.mjs writes the same block into the HTML files at
  build time. A page cannot say one thing on Cloudflare and another on Apache.
*/
import type { Lang } from '../content'
import {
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
} from './seo'

export function plainFor(path: string, lang: Lang): string {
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
