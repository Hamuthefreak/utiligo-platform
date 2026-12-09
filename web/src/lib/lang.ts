import type { Lang } from '../content'

/* The French site lives under /fr. Everything else is English. */
export function langOf(path: string): Lang {
  return path === '/fr' || path.startsWith('/fr/') ? 'fr' : 'en'
}

/* Each English page and its French twin. Every route in App.tsx has a line. */
const pairs: Record<string, string> = {
  '/': '/fr',
  '/fr': '/',
  '/pricing': '/fr/tarifs',
  '/fr/tarifs': '/pricing',
  '/contact': '/fr/contact',
  '/fr/contact': '/contact',
  '/exemples': '/fr/exemples',
  '/fr/exemples': '/exemples',
  '/faq': '/fr/faq',
  '/fr/faq': '/faq',
  '/check': '/fr/verification',
  '/fr/verification': '/check',
  '/one-pager': '/fr/feuillet',
  '/fr/feuillet': '/one-pager',
  '/process': '/fr/processus',
  '/fr/processus': '/process',
  '/barbers': '/fr/barbiers',
  '/fr/barbiers': '/barbers',
  '/plumbers': '/fr/plombiers',
  '/fr/plombiers': '/plumbers',
  '/clinics': '/fr/cliniques',
  '/fr/cliniques': '/clinics',
  '/electricians': '/fr/electriciens',
  '/fr/electriciens': '/electricians',
  '/salons': '/fr/salons',
  '/fr/salons': '/salons',
  '/restaurants': '/fr/restaurants',
  '/fr/restaurants': '/restaurants',
  '/depanneurs': '/fr/depanneurs',
  '/fr/depanneurs': '/depanneurs',
  '/guides': '/fr/guides',
  '/fr/guides': '/guides',
  '/guides/website-for-a-barbershop': '/fr/guides/site-pour-un-barbier',
  '/fr/guides/site-pour-un-barbier': '/guides/website-for-a-barbershop',
  '/guides/getting-more-calls': '/fr/guides/plus-d-appels',
  '/fr/guides/plus-d-appels': '/guides/getting-more-calls',
  '/guides/website-cost-montreal': '/fr/guides/prix-site-web-montreal',
  '/fr/guides/prix-site-web-montreal': '/guides/website-cost-montreal',
  '/guides/google-maps-for-local-business': '/fr/guides/google-maps',
  '/fr/guides/google-maps': '/guides/google-maps-for-local-business',
  '/guides/instagram-or-website': '/fr/guides/instagram-ou-site-web',
  '/fr/guides/instagram-ou-site-web': '/guides/instagram-or-website',
  '/guides/how-to-ask-for-reviews': '/fr/guides/comment-demander-un-avis',
  '/fr/guides/comment-demander-un-avis': '/guides/how-to-ask-for-reviews',
}

/* The same page in the other language, or that language's home page. */
export function counterpart(path: string, to: Lang): string {
  const other = pairs[path]
  if (other && langOf(other) === to) return other
  return to === 'fr' ? '/fr' : '/'
}
