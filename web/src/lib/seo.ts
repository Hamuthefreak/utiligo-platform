/*
  One place for the head of every page, in both languages. The Worker reads
  this and writes the tags into the HTML it serves, so a crawler sees them
  without running JavaScript. Nothing here is invented: the name, city, email,
  prices and questions come from content.en.ts and content.fr.ts.
*/
import { en } from '../content.en'
import { fr } from '../content.fr'
import { money } from './money'
import { qrMatrix, qrPath } from './qr'

/* The live address. Canonical, hreflang, og:url and the JSON-LD all use it. */
export const SITE = 'https://utiligo.ca'

export type PageSeo = {
  path: string
  lang: 'en' | 'fr'
  title: string
  description: string
  image: string
  imageAlt: string
  /* The same page in the other language. */
  alternate: string
}

export const pages: Record<string, PageSeo> = {
  '/': {
    path: '/',
    lang: 'en',
    title: 'Website design for Montreal businesses | Utiligo',
    description:
      'Utiligo builds websites for Montreal barbers, clinics, shops and plumbers. One price up front, built by hand, usually live in two weeks.',
    image: '/share/home.png',
    imageAlt: 'The Utiligo mark above the wordmark utiligo, on a paper background.',
    alternate: '/fr',
  },
  '/pricing': {
    path: '/pricing',
    lang: 'en',
    title: 'Website prices for Montreal businesses | Utiligo',
    description:
      'Landing page $650. New website from $1,900. Redesign from $1,200. Care plan $70 a month. Fixed quotes for small businesses in Montreal.',
    image: '/share/pricing.png',
    imageAlt: 'The Utiligo mark and the word Prices on a paper background.',
    alternate: '/fr/tarifs',
  },
  '/contact': {
    path: '/contact',
    lang: 'en',
    title: 'Contact Utiligo, website design in Montreal',
    description:
      'Tell me about your business and get a price. Book a free 15-minute call with Utiligo, a website designer in Montreal.',
    image: '/share/contact.png',
    imageAlt: 'The Utiligo mark and the words Book a free call on a paper background.',
    alternate: '/fr/contact',
  },
  '/faq': {
    path: '/faq',
    lang: 'en',
    title: 'Questions owners ask before they pay | Utiligo',
    description:
      'Twelve answers: time, words, photos, Google, the domain and the care plan. What a website from Utiligo costs and what happens after launch.',
    image: '/share/faq.png',
    imageAlt: 'The Utiligo mark and the word Questions on a paper background.',
    alternate: '/fr/faq',
  },
  '/exemples': {
    path: '/exemples',
    lang: 'en',
    title: 'Six demo websites for Montreal businesses | Utiligo',
    description:
      'Six demo sites: a café, an electrician, a salon, a barber, a clinic and a corner shop. Open one on your phone and tap around.',
    image: '/share/exemples.png',
    imageAlt: 'The Utiligo mark and the word Work on a paper background.',
    alternate: '/fr/exemples',
  },
  '/fr': {
    path: '/fr',
    lang: 'fr',
    title: 'Création de sites web pour commerces de Montréal | Utiligo',
    description:
      'Utiligo crée des sites web pour les barbiers, cliniques, commerces et plombiers de Montréal. Un prix connu d’avance, fait à la main, en ligne en deux semaines.',
    image: '/share/fr-home.png',
    imageAlt: 'Le logo Utiligo au-dessus du mot utiligo, sur fond de papier.',
    alternate: '/',
  },
  '/fr/tarifs': {
    path: '/fr/tarifs',
    lang: 'fr',
    title: 'Tarifs de sites web pour commerces de Montréal | Utiligo',
    description:
      'Page unique 650 $. Nouveau site à partir de 1 900 $. Refonte à partir de 1 200 $. Forfait entretien 70 $ par mois. Soumissions fixes pour les petits commerces de Montréal.',
    image: '/share/fr-tarifs.png',
    imageAlt: 'Le logo Utiligo et le mot Tarifs sur fond de papier.',
    alternate: '/pricing',
  },
  '/fr/contact': {
    path: '/fr/contact',
    lang: 'fr',
    title: 'Contactez Utiligo, création de sites web à Montréal',
    description:
      'Parlez-moi de votre commerce et obtenez un prix. Réservez un appel gratuit de 15 minutes avec Utiligo, créateur de sites web à Montréal.',
    image: '/share/fr-contact.png',
    imageAlt: 'Le logo Utiligo et les mots Réservez un appel sur fond de papier.',
    alternate: '/contact',
  },
  '/fr/faq': {
    path: '/fr/faq',
    lang: 'fr',
    title: 'Les questions des propriétaires avant de payer | Utiligo',
    description:
      'Douze réponses : délais, textes, photos, Google, le domaine et le forfait entretien. Ce que coûte un site Utiligo et ce qui arrive après la mise en ligne.',
    image: '/share/fr-faq.png',
    imageAlt: 'Le logo Utiligo et le mot Questions sur fond de papier.',
    alternate: '/faq',
  },
  '/fr/exemples': {
    path: '/fr/exemples',
    lang: 'fr',
        title: 'Sept sites de démonstration pour commerces de Montréal | Utiligo',
    description:
      'Sept sites de démonstration : un café, un électricien, un salon, un barbier, une clinique, un dépanneur et un plombier. Ouvrez-en un sur votre téléphone.',
    image: '/share/fr-exemples.png',
    imageAlt: 'Le logo Utiligo et le mot Exemples sur fond de papier.',
    alternate: '/exemples',
  },
  '/check': {
    path: '/check',
    lang: 'en',
    title: 'Eight questions about your own site | Utiligo',
    description:
      'A free one-minute check for a business website: eight yes or no questions, a score out of 8, and what to do next. No email, nothing saved.',
    image: '/share/check.png',
    imageAlt: 'The Utiligo mark and the words Free check on a paper background.',
    alternate: '/fr/verification',
  },
  '/fr/verification': {
    path: '/fr/verification',
    lang: 'fr',
    title: 'Huit questions sur votre propre site | Utiligo',
    description:
      'Une vérification gratuite d’une minute pour le site d’un commerce : huit questions oui ou non, un score sur 8 et la suite. Sans courriel, rien n’est enregistré.',
    image: '/share/fr-verification.png',
    imageAlt: 'Le logo Utiligo et les mots Vérification gratuite sur fond de papier.',
    alternate: '/check',
  },
  '/one-pager': {
    path: '/one-pager',
    lang: 'en',
    title: 'Utiligo on one page: prices, work and email',
    description:
      'The four prices, three demo sites and the email address on one A4 sheet. Print it, or send it to an owner who wants one page and no scrolling.',
    image: '/share/home.png',
    imageAlt: 'The Utiligo mark above the wordmark utiligo, on a paper background.',
    alternate: '/fr/feuillet',
  },
  '/fr/feuillet': {
    path: '/fr/feuillet',
    lang: 'fr',
    title: 'Utiligo sur une page : prix, exemples et courriel',
    description:
      'Les quatre prix, trois sites de démonstration et l’adresse courriel sur une feuille A4. À imprimer, ou à envoyer à un propriétaire qui veut une seule page.',
    image: '/share/fr-home.png',
    imageAlt: 'Le logo Utiligo au-dessus du mot utiligo, sur fond de papier.',
    alternate: '/one-pager',
  },
  '/process': {
    path: '/process',
    lang: 'en',
    title: 'How a website job runs, step by step | Utiligo',
    description:
      'Seven steps from the first call to launch: the quote, the words, the build, one round of changes, then the files. How a Utiligo job runs, in order.',
    image: '/share/process.png',
    imageAlt: 'The Utiligo mark and the word Process on a paper background.',
    alternate: '/fr/processus',
  },
  '/fr/processus': {
    path: '/fr/processus',
    lang: 'fr',
    title: 'Comment se passe un contrat, étape par étape | Utiligo',
    description:
      'Sept étapes, du premier appel au lancement\u00a0: la soumission, les textes, la construction, une ronde de changements, puis les fichiers. Un contrat Utiligo, dans l’ordre.',
    image: '/share/fr-processus.png',
    imageAlt: 'Le logo Utiligo et le mot Démarche sur fond de papier.',
    alternate: '/process',
  },
  '/barbers': {
    path: '/barbers',
    lang: 'en',
    title: 'Websites for Montreal barbers | Utiligo',
    description:
      'Booking that works on a phone, photos of your cuts and a Google listing that matches. Websites for Montreal barbershops, from $1,900, usually live in two weeks.',
    image: '/share/barbers.png',
    imageAlt: 'The Utiligo mark and the word Barbers on a paper background.',
    alternate: '/fr/barbiers',
  },
  '/fr/barbiers': {
    path: '/fr/barbiers',
    lang: 'fr',
    title: 'Des sites web pour les barbiers de Montréal | Utiligo',
    description:
      'Rendez-vous qui marchent sur un téléphone, photos de vos coupes et une fiche Google qui concorde. Des sites pour les barbiers de Montréal, à partir de 1\u00a0900\u00a0$, en ligne en deux semaines.',
    image: '/share/fr-barbiers.png',
    imageAlt: 'Le logo Utiligo et le mot Barbiers sur fond de papier.',
    alternate: '/barbers',
  },
  '/plumbers': {
    path: '/plumbers',
    lang: 'en',
    title: 'Websites for Montreal plumbers | Utiligo',
    description:
      'A phone number a thumb can hit, an emergency line and the boroughs you drive to. Websites for Montreal plumbers, from $1,900, one price agreed before the work.',
    image: '/share/plumbers.png',
    imageAlt: 'The Utiligo mark and the word Plumbers on a paper background.',
    alternate: '/fr/plombiers',
  },
  '/fr/plombiers': {
    path: '/fr/plombiers',
    lang: 'fr',
    title: 'Des sites web pour les plombiers de Montréal | Utiligo',
    description:
      'Un numéro que le pouce peut frapper, une ligne d’urgence et les quartiers où vous vous rendez. Des sites pour les plombiers de Montréal, à partir de 1\u00a0900\u00a0$, un prix convenu avant le travail.',
    image: '/share/fr-plombiers.png',
    imageAlt: 'Le logo Utiligo et le mot Plombiers sur fond de papier.',
    alternate: '/plumbers',
  },
  '/clinics': {
    path: '/clinics',
    lang: 'en',
    title: 'Websites for Montreal clinics | Utiligo',
    description:
      'Appointment requests, hours and directions, and a page per service. Websites for Montreal clinics, from $1,900, in French and English, usually live in two weeks.',
    image: '/share/clinics.png',
    imageAlt: 'The Utiligo mark and the word Clinics on a paper background.',
    alternate: '/fr/cliniques',
  },
  '/fr/cliniques': {
    path: '/fr/cliniques',
    lang: 'fr',
    title: 'Des sites web pour les cliniques de Montréal | Utiligo',
    description:
      'Demandes de rendez-vous, heures et chemin, une page par service. Des sites pour les cliniques de Montréal, à partir de 1\u00a0900\u00a0$, en français et en anglais.',
    image: '/share/fr-cliniques.png',
    imageAlt: 'Le logo Utiligo et le mot Cliniques sur fond de papier.',
    alternate: '/clinics',
  },
  '/electricians': {
    path: '/electricians',
    lang: 'en',
    title: 'Websites for Montreal electricians | Utiligo',
    description:
      'The jobs you take with a starting price, your licence line and a number for an evening call. Websites for Montreal electricians, from $1,900, usually live in two weeks.',
    image: '/share/electricians.png',
    imageAlt: 'The Utiligo mark and the word Electricians on a paper background.',
    alternate: '/fr/electriciens',
  },
  '/fr/electriciens': {
    path: '/fr/electriciens',
    lang: 'fr',
    title: 'Des sites web pour les électriciens de Montréal | Utiligo',
    description:
      'Les travaux que vous prenez avec un prix de départ, votre ligne de licence et un numéro pour un appel en soirée. Des sites pour les électriciens de Montréal, à partir de 1\u00a0900\u00a0$, en ligne en deux semaines.',
    image: '/share/fr-electriciens.png',
    imageAlt: 'Le logo Utiligo et le mot Électriciens sur fond de papier.',
    alternate: '/electricians',
  },
  '/salons': {
    path: '/salons',
    lang: 'en',
    title: 'Websites for Montreal hair salons | Utiligo',
    description:
      'Photos of your work, a price list that fits on one screen and booking with the stylist’s name on it. Websites for Montreal salons, from $1,900, usually live in two weeks.',
    image: '/share/salons.png',
    imageAlt: 'The Utiligo mark and the word Salons on a paper background.',
    alternate: '/fr/salons',
  },
  '/fr/salons': {
    path: '/fr/salons',
    lang: 'fr',
    title: 'Des sites web pour les salons de coiffure de Montréal | Utiligo',
    description:
      'Des photos de votre travail, une liste de prix qui tient sur un écran et une réservation au nom de la coiffeuse. Des sites pour les salons de Montréal, à partir de 1\u00a0900\u00a0$, en ligne en deux semaines.',
    image: '/share/fr-salons.png',
    imageAlt: 'Le logo Utiligo et le mot Salons sur fond de papier.',
    alternate: '/salons',
  },
  '/restaurants': {
    path: '/restaurants',
    lang: 'en',
    title: 'Websites for Montreal restaurants and cafés | Utiligo',
    description:
      'Today’s hours, the menu as text with today’s price, and a table to book from the street. Websites for Montreal restaurants and cafés, from $1,900, usually live in two weeks.',
    image: '/share/restaurants.png',
    imageAlt: 'The Utiligo mark and the word Restaurants on a paper background.',
    alternate: '/fr/restaurants',
  },
  '/fr/restaurants': {
    path: '/fr/restaurants',
    lang: 'fr',
    title: 'Des sites web pour les restaurants et les cafés de Montréal | Utiligo',
    description:
      'Les heures du jour, le menu en texte avec le prix du jour, et une table qu’on réserve de la rue. Des sites pour les restaurants et les cafés de Montréal, à partir de 1\u00a0900\u00a0$, en ligne en deux semaines.',
    image: '/share/fr-restaurants.png',
    imageAlt: 'Le logo Utiligo et le mot Restaurants sur fond de papier.',
    alternate: '/restaurants',
  },
  '/depanneurs': {
    path: '/depanneurs',
    lang: 'en',
    title: 'Websites for Montreal corner shops | Utiligo',
    description:
      'Hours that include tonight, stock that is true, one number to call ahead and two languages on one page. Websites for Montreal corner shops and dépanneurs, from $1,900.',
    image: '/share/depanneurs.png',
    imageAlt: 'The Utiligo mark and the word Corner shops on a paper background.',
    alternate: '/fr/depanneurs',
  },
  '/fr/depanneurs': {
    path: '/fr/depanneurs',
    lang: 'fr',
    title: 'Des sites web pour les dépanneurs de Montréal | Utiligo',
    description:
      'Des heures qui incluent ce soir, une liste de marchandise vraie, un numéro pour appeler d’avance et les deux langues sur une page. Des sites pour les dépanneurs de Montréal, à partir de 1\u00a0900\u00a0$.',
    image: '/share/fr-depanneurs.png',
    imageAlt: 'Le logo Utiligo et les mots Dépanneurs sur fond de papier.',
    alternate: '/depanneurs',
  },
  '/guides': {
    path: '/guides',
    lang: 'en',
    title: 'Guides for small business websites | Utiligo',
    description:
      'Six short guides: what a trade site must do, why a site stays quiet, what a site costs in Montreal, how the map chooses a shop, what Instagram cannot do, and how to ask for a review.',
    image: '/share/guides.png',
    imageAlt: 'The Utiligo mark and the word Guides on a paper background.',
    alternate: '/fr/guides',
  },
  '/guides/website-for-a-barbershop': {
    path: '/guides/website-for-a-barbershop',
    lang: 'en',
    title: 'What a barbershop website must do | Utiligo',
    description:
      'Real photos of your cuts, prices for a cut and a beard, your hours, walk-ins or booking, a map with parking, and one tap to call. What a barbershop website must do.',
    image: '/share/guide-barbershop.png',
    imageAlt: 'The Utiligo mark and the words A barbershop site on a paper background.',
    alternate: '/fr/guides/site-pour-un-barbier',
  },
  '/guides/getting-more-calls': {
    path: '/guides/getting-more-calls',
    lang: 'en',
    title: 'Why a local business gets no calls | Utiligo',
    description:
      'Six reasons a local business site gets no calls: the number is hard to find, the form opens an email app, no prices, a slow page, no proof, one language.',
    image: '/share/guide-calls.png',
    imageAlt: 'The Utiligo mark and the words More calls on a paper background.',
    alternate: '/fr/guides/plus-d-appels',
  },
  '/guides/website-cost-montreal': {
    path: '/guides/website-cost-montreal',
    lang: 'en',
    title: 'What a website costs in Montreal | Utiligo',
    description:
      'What changes the price of a small business website in Montreal: pages, photos, words, two languages, booking and the domain. The three Utiligo prices and what each includes.',
    image: '/share/guide-cost.png',
    imageAlt: 'The Utiligo mark and the words What it costs on a paper background.',
    alternate: '/fr/guides/prix-site-web-montreal',
  },
  '/fr/guides': {
    path: '/fr/guides',
    lang: 'fr',
    title: 'Guides pour les sites de petits commerces | Utiligo',
    description:
      'Six guides courts\u00a0: ce qu’un site de métier doit faire, pourquoi un site reste tranquille, combien coûte un site à Montréal, comment la carte choisit un commerce, ce qu’Instagram ne peut pas faire, et comment demander un avis.',
    image: '/share/fr-guides.png',
    imageAlt: 'Le logo Utiligo et le mot Guides sur fond de papier.',
    alternate: '/guides',
  },
  '/fr/guides/site-pour-un-barbier': {
    path: '/fr/guides/site-pour-un-barbier',
    lang: 'fr',
    title: 'Ce qu’un site de barbier doit faire | Utiligo',
    description:
      'Des photos de vos vraies coupes, les prix d’une coupe et d’une barbe, vos heures, sans rendez-vous ou sur rendez-vous, une carte et un seul geste pour appeler.',
    image: '/share/fr-guide-barbier.png',
    imageAlt: 'Le logo Utiligo et les mots Un site de barbier sur fond de papier.',
    alternate: '/guides/website-for-a-barbershop',
  },
  '/fr/guides/plus-d-appels': {
    path: '/fr/guides/plus-d-appels',
    lang: 'fr',
    title: 'Pourquoi un commerce ne reçoit pas d’appels | Utiligo',
    description:
      'Six raisons pour lesquelles le site d’un commerce ne reçoit pas d’appels\u00a0: le numéro est caché, le formulaire ouvre le courriel, pas de prix, une page lente, une seule langue.',
    image: '/share/fr-guide-appels.png',
    imageAlt: 'Le logo Utiligo et les mots Plus d’appels sur fond de papier.',
    alternate: '/guides/getting-more-calls',
  },
  '/fr/guides/prix-site-web-montreal': {
    path: '/fr/guides/prix-site-web-montreal',
    lang: 'fr',
    title: 'Combien coûte un site web à Montréal | Utiligo',
    description:
      'Ce qui fait changer le prix d’un site pour un petit commerce à Montréal\u00a0: les pages, les photos, les textes, les deux langues et le domaine. Les trois prix Utiligo.',
    image: '/share/fr-guide-prix.png',
    imageAlt: 'Le logo Utiligo et les mots Combien ça coûte sur fond de papier.',
    alternate: '/guides/website-cost-montreal',
  },
  '/guides/google-maps-for-local-business': {
    path: '/guides/google-maps-for-local-business',
    lang: 'en',
    title: 'How a Montreal shop gets found on Google Maps | Utiligo',
    description:
      'Claim your Google Business Profile, pick the right category, add twenty real photos, keep your hours correct and ask happy customers for reviews the right way.',
    image: '/share/guide-maps.png',
    imageAlt: 'The Utiligo mark and the words Found on the map on a paper background.',
    alternate: '/fr/guides/google-maps',
  },
  '/fr/guides/google-maps': {
    path: '/fr/guides/google-maps',
    lang: 'fr',
    title: 'Comment un commerce de Montréal se fait trouver sur Google Maps | Utiligo',
    description:
      'Revendiquez votre fiche Google, choisissez la bonne catégorie, ajoutez vingt vraies photos, gardez vos heures exactes et demandez des avis de la bonne façon.',
    image: '/share/fr-guide-maps.png',
    imageAlt: 'Le logo Utiligo et les mots Trouvé sur la carte sur fond de papier.',
    alternate: '/guides/google-maps-for-local-business',
  },
  '/guides/instagram-or-website': {
    path: '/guides/instagram-or-website',
    lang: 'en',
    title: 'Do you need a website if you have Instagram? | Utiligo',
    description:
      'An honest answer: Instagram is good at photos and messages, but it cannot be found on Google, keep a price list that lasts, or show your hours.',
    image: '/share/guide-instagram.png',
    imageAlt: 'The Utiligo mark and the words Instagram or a site on a paper background.',
    alternate: '/fr/guides/instagram-ou-site-web',
  },
  '/fr/guides/instagram-ou-site-web': {
    path: '/fr/guides/instagram-ou-site-web',
    lang: 'fr',
    title: 'Avez-vous besoin d’un site si vous avez Instagram ? | Utiligo',
    description:
      'Une réponse honnête : Instagram est bon pour les photos et les messages, mais il ne se trouve pas sur Google, ne garde pas une liste de prix et n’affiche pas vos heures.',
    image: '/share/fr-guide-instagram.png',
    imageAlt: 'Le logo Utiligo et les mots Instagram ou un site sur fond de papier.',
    alternate: '/guides/instagram-or-website',
  },
  '/guides/how-to-ask-for-reviews': {
    path: '/guides/how-to-ask-for-reviews',
    lang: 'en',
    title: 'How to ask for a Google review | Utiligo',
    description:
      'Who to ask, the best moment, the exact text to send by text message, what to do with a bad review, and what never to do.',
    image: '/share/guide-reviews.png',
    imageAlt: 'The Utiligo mark and the words Ask for a review on a paper background.',
    alternate: '/fr/guides/comment-demander-un-avis',
  },
  '/fr/guides/comment-demander-un-avis': {
    path: '/fr/guides/comment-demander-un-avis',
    lang: 'fr',
    title: 'Comment demander un avis Google | Utiligo',
    description:
      'À qui demander, le bon moment, le texte exact à envoyer par texto, quoi faire avec un mauvais avis, et ce qu’il ne faut jamais faire.',
    image: '/share/fr-guide-avis.png',
    imageAlt: 'Le logo Utiligo et les mots Un avis, s’il vous plaît sur fond de papier.',
    alternate: '/guides/how-to-ask-for-reviews',
  },
}

/*
  Apache serves one 404.html for every wrong address, in both languages, so
  this head names both. The Worker uses notFoundFr under /fr instead.
*/
export const notFound: PageSeo = {
  path: '/404',
  lang: 'en',
  title: 'Page introuvable · Page not found | Utiligo',
  description: 'Cette page n’existe pas. This page does not exist.',
  image: '/share/home.png',
  imageAlt: 'The Utiligo mark above the wordmark utiligo.',
  alternate: '/',
}

export const notFoundFr: PageSeo = {
  path: '/404',
  lang: 'fr',
  title: 'Page introuvable | Utiligo',
  description: 'Cette page n’existe pas. Revenez à l’accueil d’Utiligo.',
  image: '/share/fr-home.png',
  imageAlt: 'Le logo Utiligo au-dessus du mot utiligo.',
  alternate: '/fr',
}

/*
  The host answers a clean address without a slash with a redirect to the
  slashed one, because each page is a folder. One extra round trip per visit
  on a phone. So every address we publish or write carries the slash, and a
  visitor we send ourselves never pays for the redirect.
*/
export const served = (path: string) =>
  path === '/' || path === '/404' || !path.startsWith('/') ? path : path.replace(/\/+$/, '') + '/'

const urlFor = (path: string) => `${SITE}${served(path)}`

/*
  The host answers every clean address with one document, and that document
  carries the home page's head. So the browser has to write the head itself:
  title, description, canonical, the two language links and the share tags.
  Without this, every address on the site says it is the home page.

  Run it on first paint and on every navigation. It only touches tags that
  already exist, or adds the one that is missing.
*/
export function syncHead(path: string) {
  const key = path.replace(/\/+$/, '') || '/'
  const page = pages[key] ?? pages['/']
  if (!page) return
  const url = urlFor(page.path)
  const en = page.lang === 'en' ? page.path : page.alternate
  const fr = page.lang === 'fr' ? page.path : page.alternate

  const tag = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
    let el = document.head.querySelector(selector)
    if (!el) {
      el = create()
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }
  const meta = (key: string, value: string, kind: 'name' | 'property' = 'name') =>
    tag(`meta[${kind}="${key}"]`, () => {
      const m = document.createElement('meta')
      m.setAttribute(kind, key)
      return m
    }, 'content', value)
  const link = (rel: string, value: string, hreflang?: string) =>
    tag(`link[rel="${rel}"]${hreflang ? `[hreflang="${hreflang}"]` : ''}`, () => {
      const l = document.createElement('link')
      l.setAttribute('rel', rel)
      if (hreflang) l.setAttribute('hreflang', hreflang)
      return l
    }, 'href', value)

  meta('description', page.description)
  link('canonical', url)
  link('alternate', urlFor(en), 'en')
  link('alternate', urlFor(fr), 'fr')
  link('alternate', urlFor(en), 'x-default')
  meta('og:url', url, 'property')
  meta('og:title', page.title, 'property')
  meta('og:description', page.description, 'property')
  meta('og:image', `${SITE}${page.image}`, 'property')
  meta('og:locale', page.lang === 'fr' ? 'fr_CA' : 'en_CA', 'property')
  meta('twitter:title', page.title)
  meta('twitter:description', page.description)
  meta('twitter:image', `${SITE}${page.image}`)
}

/*
  One graph per page. Every node carries a stable @id, so a Service or an
  Article points at the one business node instead of repeating it, and no two
  nodes on a page describe the same thing.

  Nothing is invented. There is no street address and no phone number, because
  the studio publishes neither. There is no rating, because there are no
  reviews to count.
*/

/* The Montréal boroughs the studio names on its own pages. A city, not a
   street address: the studio works across the island. */
const boroughs = [
  'Rosemont–La Petite-Patrie',
  'Villeray–Saint-Michel–Parc-Extension',
  'Le Plateau-Mont-Royal',
  'Mercier–Hochelaga-Maisonneuve',
  'Le Sud-Ouest',
  'Verdun',
]

function businessFor(lang: 'en' | 'fr') {
  const d = lang === 'fr' ? fr : en
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE}/#business`,
    name: 'Utiligo',
    url: `${SITE}/`,
    email: 'hello@utiligo.ca',
    description:
      lang === 'fr'
        ? 'Création de sites web pour les petits commerces de Montréal : barbiers, cliniques, commerces, plombiers et dépanneurs.'
        : 'Website design and build for small businesses in Montreal: barbers, clinics, shops, plumbers and dépanneurs.',
    image: { '@type': 'ImageObject', '@id': `${SITE}/#share`, url: `${SITE}/og.png`, width: 1200, height: 630 },
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE}/#logo`,
      url: `${SITE}/brand/mark-512.png`,
      contentUrl: `${SITE}/brand/mark-512.png`,
      width: 512,
      height: 512,
      caption: 'Utiligo',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Montréal',
      addressRegion: 'QC',
      addressCountry: 'CA',
    },
    areaServed: [
      { '@type': 'City', name: 'Montréal' },
      ...boroughs.map((name) => ({
        '@type': 'AdministrativeArea',
        name,
        containedInPlace: { '@type': 'City', name: 'Montréal' },
      })),
    ],
    knowsLanguage: ['en-CA', 'fr-CA'],
    /* The published prices: $650 to $1,900 for the work. The care plan is a
       monthly line and is not part of the range. */
    priceRange: '$650–$1,900',
    currenciesAccepted: 'CAD',
    makesOffer: d.plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: String(p.price),
      priceCurrency: 'CAD',
      description: p.blurb,
      url: urlFor(lang === 'fr' ? '/fr/tarifs/' : '/pricing/'),
    })),
  }
}

/* The site itself, one node, so every page can name the same @id. */
function websiteFor() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: `${SITE}/`,
    name: 'Utiligo',
    inLanguage: ['en-CA', 'fr-CA'],
    publisher: { '@id': `${SITE}/#business` },
  }
}

/* The page as Google sees it: what it is about, in which language, and what
   it sits under. */
function webPageFor(page: PageSeo, hasCrumb: boolean) {
  const url = urlFor(page.path)
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: page.lang === 'fr' ? 'fr-CA' : 'en-CA',
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': `${SITE}/#business` },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${page.image}` },
    ...(hasCrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  }
}

/* Short names for the trail. Long titles make a poor breadcrumb. */
const crumbLabel: Record<string, string> = {
  '/': 'Home',
  '/fr': 'Accueil',
  '/pricing': 'Prices',
  '/fr/tarifs': 'Tarifs',
  '/contact': 'Contact',
  '/fr/contact': 'Contact',
  '/faq': 'Questions',
  '/fr/faq': 'Questions',
  '/exemples': 'Work',
  '/fr/exemples': 'Exemples',
  '/check': 'Free check',
  '/fr/verification': 'Vérification gratuite',
  '/one-pager': 'One page',
  '/fr/feuillet': 'Une page',
  '/process': 'How it works',
  '/fr/processus': 'Démarche',
  '/barbers': 'Barbers',
  '/fr/barbiers': 'Barbiers',
  '/plumbers': 'Plumbers',
  '/fr/plombiers': 'Plombiers',
  '/clinics': 'Clinics',
  '/fr/cliniques': 'Cliniques',
  '/electricians': 'Electricians',
  '/fr/electriciens': 'Électriciens',
  '/salons': 'Salons',
  '/fr/salons': 'Salons',
  '/restaurants': 'Restaurants',
  '/fr/restaurants': 'Restaurants',
  '/depanneurs': 'Corner shops',
  '/fr/depanneurs': 'Dépanneurs',
  '/guides': 'Guides',
  '/fr/guides': 'Guides',
  '/guides/website-for-a-barbershop': 'A barbershop site',
  '/fr/guides/site-pour-un-barbier': 'Un site de barbier',
  '/guides/getting-more-calls': 'More calls',
  '/fr/guides/plus-d-appels': 'Plus d’appels',
  '/guides/website-cost-montreal': 'What it costs',
  '/fr/guides/prix-site-web-montreal': 'Combien ça coûte',
  '/guides/google-maps-for-local-business': 'Found on the map',
  '/fr/guides/google-maps': 'Trouvé sur la carte',
  '/guides/instagram-or-website': 'Instagram or a site',
  '/fr/guides/instagram-ou-site-web': 'Instagram ou un site',
  '/guides/how-to-ask-for-reviews': 'Ask for a review',
  '/fr/guides/comment-demander-un-avis': 'Demander un avis',
}

const nameOf = (path: string, page: PageSeo) =>
  crumbLabel[path] ?? page.title.replace(/\s*\|\s*Utiligo\s*$/, '')

/* Home, then Guides where there is one, then the page. The home page has no
   trail, because a trail of one step says nothing. */
function trailFor(page: PageSeo): { name: string; url: string }[] {
  const home = page.lang === 'fr' ? '/fr' : '/'
  const items = [{ name: nameOf(home, page), url: urlFor(home) }]
  if (page.path === home) return items
  if (page.path.startsWith('/guides/') || page.path.startsWith('/fr/guides/')) {
    const g = page.lang === 'fr' ? '/fr/guides' : '/guides'
    items.push({ name: nameOf(g, page), url: urlFor(g) })
  }
  items.push({ name: nameOf(page.path, page), url: urlFor(page.path) })
  return items
}

function breadcrumbFor(page: PageSeo) {
  const items = trailFor(page)
  if (items.length < 2) return null
  return {
    '@type': 'BreadcrumbList',
    '@id': `${urlFor(page.path)}#breadcrumb`,
    itemListElement: items.map((i, n) => ({
      '@type': 'ListItem',
      position: n + 1,
      name: i.name,
      item: i.url,
    })),
  }
}

function faqFor(lang: 'en' | 'fr', path: string) {
  const d = lang === 'fr' ? fr : en
  return {
    '@type': 'FAQPage',
    '@id': `${urlFor(path)}#faq`,
    inLanguage: lang === 'fr' ? 'fr-CA' : 'en-CA',
    mainEntity: d.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/* The same twelve questions as the page shows, word for word. */
function faqPageFor(lang: 'en' | 'fr', path: string) {
  const d = (lang === 'fr' ? fr : en).faqPage
  return {
    '@type': 'FAQPage',
    '@id': `${urlFor(path)}#faq`,
    inLanguage: lang === 'fr' ? 'fr-CA' : 'en-CA',
    mainEntity: d.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/*
  The trade named on a trade page, with Montréal as the area served. The
  Service block points at the one business block every page already carries,
  so a crawler reads one business and three services, not four businesses.
*/
type TradeKey = 'barber' | 'plumber' | 'clinic' | 'electrician' | 'salon' | 'restaurant' | 'depanneur'

const tradeService: Record<string, { id: TradeKey; service: string; audience: string }> = {
  '/barbers': { id: 'barber', service: 'Website design for barbers', audience: 'Barbers' },
  '/fr/barbiers': { id: 'barber', service: 'Création de sites web pour barbiers', audience: 'Barbiers' },
  '/plumbers': { id: 'plumber', service: 'Website design for plumbers', audience: 'Plumbers' },
  '/fr/plombiers': { id: 'plumber', service: 'Création de sites web pour plombiers', audience: 'Plombiers' },
  '/clinics': { id: 'clinic', service: 'Website design for clinics', audience: 'Clinics' },
  '/fr/cliniques': { id: 'clinic', service: 'Création de sites web pour cliniques', audience: 'Cliniques' },
  '/electricians': { id: 'electrician', service: 'Website design for electricians', audience: 'Electricians' },
  '/fr/electriciens': { id: 'electrician', service: 'Création de sites web pour électriciens', audience: 'Électriciens' },
  '/salons': { id: 'salon', service: 'Website design for hair salons', audience: 'Hair salons' },
  '/fr/salons': { id: 'salon', service: 'Création de sites web pour salons de coiffure', audience: 'Salons de coiffure' },
  '/restaurants': { id: 'restaurant', service: 'Website design for restaurants and cafés', audience: 'Restaurants and cafés' },
  '/fr/restaurants': { id: 'restaurant', service: 'Création de sites web pour restaurants et cafés', audience: 'Restaurants et cafés' },
  '/depanneurs': { id: 'depanneur', service: 'Website design for corner shops and dépanneurs', audience: 'Corner shops and dépanneurs' },
  '/fr/depanneurs': { id: 'depanneur', service: 'Création de sites web pour dépanneurs', audience: 'Dépanneurs' },
}

/* The same three questions the trade page shows, word for word. Nothing is
   added here that a visitor cannot read on the page. */
function tradeFaqFor(page: PageSeo) {
  const t = tradeService[page.path]
  if (!t) return null
  const d = (page.lang === 'fr' ? fr : en).trades[t.id]
  return {
    '@type': 'FAQPage',
    '@id': `${urlFor(page.path)}#faq`,
    inLanguage: page.lang === 'fr' ? 'fr-CA' : 'en-CA',
    mainEntity: d.questions.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/*
  /process as a HowTo: one step per visible step, in the same order, with the
  same words and the same line on what the client gets at the end.
*/
function howToFor(page: PageSeo) {
  const d = (page.lang === 'fr' ? fr : en).processPage
  return {
    '@type': 'HowTo',
    '@id': `${urlFor(page.path)}#howto`,
    name: d.title,
    description: page.description,
    url: urlFor(page.path),
    inLanguage: page.lang === 'fr' ? 'fr-CA' : 'en-CA',
    step: d.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: `${s.body} ${d.getLabel} ${s.get}`,
    })),
  }
}

/*
  Which guide a path is, in either language. The Article block below reads the
  same words the page shows: headline, description, the studio as author, the
  language and the canonical URL. No person is named and no date is invented.
*/
const guideIds: Record<string, 'barbershop' | 'calls' | 'cost'> = {
  '/guides/website-for-a-barbershop': 'barbershop',
  '/fr/guides/site-pour-un-barbier': 'barbershop',
  '/guides/getting-more-calls': 'calls',
  '/fr/guides/plus-d-appels': 'calls',
  '/guides/website-cost-montreal': 'cost',
  '/fr/guides/prix-site-web-montreal': 'cost',
}

function articleFor(page: PageSeo) {
  const id = guideIds[page.path]
  if (!id) return null
  const g = (page.lang === 'fr' ? fr : en).guides.items.find((x) => x.id === id)
  if (!g) return null
  return {
    '@type': 'Article',
    '@id': `${urlFor(page.path)}#article`,
    headline: g.title,
    description: page.description,
    inLanguage: page.lang === 'fr' ? 'fr-CA' : 'en-CA',
    author: { '@id': `${SITE}/#business` },
    publisher: { '@id': `${SITE}/#business` },
    mainEntityOfPage: { '@id': `${urlFor(page.path)}#webpage` },
    url: urlFor(page.path),
    image: `${SITE}${page.image}`,
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
  }
}

function tradeFor(page: PageSeo) {
  const t = tradeService[page.path]
  if (!t) return null
  return {
    '@type': 'Service',
    '@id': `${urlFor(page.path)}#service`,
    name: t.service,
    serviceType: 'Website design',
    description: page.description,
    url: urlFor(page.path),
    inLanguage: page.lang === 'fr' ? 'fr-CA' : 'en-CA',
    provider: { '@id': `${SITE}/#business` },
    areaServed: [
      { '@type': 'City', name: 'Montréal' },
      ...boroughs.map((name) => ({
        '@type': 'AdministrativeArea',
        name,
        containedInPlace: { '@type': 'City', name: 'Montréal' },
      })),
    ],
    audience: { '@type': 'Audience', audienceType: t.audience },
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/* The nodes for one page, in one graph. */
function graphFor(page: PageSeo): unknown[] {
  const crumb = breadcrumbFor(page)
  const nodes: unknown[] = [businessFor(page.lang), websiteFor(), webPageFor(page, crumb !== null)]
  if (crumb) nodes.push(crumb)
  if (page.path === '/' || page.path === '/fr') nodes.push(faqFor(page.lang, page.path))
  if (page.path === '/faq' || page.path === '/fr/faq') nodes.push(faqPageFor(page.lang, page.path))
  const trade = tradeFor(page)
  if (trade) nodes.push(trade)
  const tradeFaq = tradeFaqFor(page)
  if (tradeFaq) nodes.push(tradeFaq)
  if (page.path === '/process' || page.path === '/fr/processus') nodes.push(howToFor(page))
  const article = articleFor(page)
  if (article) nodes.push(article)
  return nodes
}

/* The head block for one page. `json` is escaped so it cannot close the tag. */
export function headFor(page: PageSeo): string {
  const url = urlFor(page.path)
  const image = `${SITE}${page.image}`

  /* One script, one @graph. Google reads a page's structured data as one
     dataset; separate scripts make it harder to see that the nodes agree. */
  const json = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphFor(page),
  }).replace(/</g, '\\u003c')}</script>`

  // The home pages paint the meadow first: start that picture with the HTML,
  // before the script and the stylesheet ask for it.
  const heroPreload =
    page.path === '/' || page.path === '/fr'
      ? `\n    <link rel="preload" as="image" href="/img/meadow-1280.webp" imagesrcset="/img/meadow-1280.webp 1280w, /images/hero.webp?v=2 1536w" imagesizes="100vw" fetchpriority="low">`
      : ''

  const locale = page.lang === 'fr' ? 'fr_CA' : 'en_CA'
  const otherLocale = page.lang === 'fr' ? 'en_CA' : 'fr_CA'

  return `<title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}">${heroPreload}
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${urlFor(page.lang === 'en' ? page.path : page.alternate)}">
    <link rel="alternate" hreflang="fr" href="${urlFor(page.lang === 'fr' ? page.path : page.alternate)}">
    <link rel="alternate" hreflang="x-default" href="${urlFor(page.lang === 'en' ? page.path : page.alternate)}">
    <meta name="robots" content="${page.path === '/404' ? 'noindex, follow' : 'index, follow'}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Utiligo">
    <meta property="og:locale" content="${locale}">
    <meta property="og:locale:alternate" content="${otherLocale}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(page.title)}">
    <meta property="og:description" content="${esc(page.description)}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(page.imageAlt)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(page.title)}">
    <meta name="twitter:description" content="${esc(page.description)}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:image:alt" content="${esc(page.imageAlt)}">
    ${json}`
}

/*
  The three questions as a plain list, for a visitor with JavaScript off.
  The Worker writes this into the <noscript> block on the prices pages, so the
  questions are still readable and the four prices are still there.
*/
/*
  The first paint: a few lines of real text and the ways to reach the studio,
  readable before the script and the fonts arrive. main.tsx removes it after
  React draws the page.
*/
export function bootFor(lang: 'en' | 'fr'): string {
  const line =
    lang === 'fr'
      ? 'Des sites web pour les commerces de Montréal. Le plus souvent en ligne en deux semaines.'
      : 'Websites for small businesses in Montreal. Usually live in two weeks.'
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const prices = lang === 'fr' ? '/fr/tarifs/' : '/pricing/'
  const work = lang === 'fr' ? '/fr/exemples/' : '/exemples/'
  const labels = lang === 'fr' ? ['Contact', 'Tarifs', 'Exemples'] : ['Contact', 'Prices', 'Work']
  /* Classes, not inline styles: the page's policy allows its own stylesheet
     and refuses a style attribute, so an inline block would paint unstyled. */
  return `<div class="boot">
      <p class="boot-mark">utiligo.</p>
      <p>${esc(line)}</p>
      <p class="boot-gap"><a href="mailto:hello@utiligo.ca">hello@utiligo.ca</a></p>
      <p class="boot-links"><a href="${contact}">${labels[0]}</a> · <a href="${prices}">${labels[1]}</a> · <a href="${work}">${labels[2]}</a></p>
    </div>`
}

/* The home page with JavaScript off: the headline, the four prices, the email. */
export function noScriptHome(lang: 'en' | 'fr'): string {
  const d = lang === 'fr' ? fr : en
  const pricesTitle = lang === 'fr' ? 'Les quatre prix' : 'The four prices'
  const care = d.pricing.care
  const prices = d.plans
    .map((p) => `<li style="margin:4px 0">${esc(p.name)} — ${p.from ? `${esc(d.ui.from)} ` : ''}${esc(money(p.price, lang))} ${esc(p.unit)}</li>`)
    .join('')
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const work = lang === 'fr' ? '/fr/exemples/' : '/exemples/'
  const pricing = lang === 'fr' ? '/fr/tarifs/' : '/pricing/'
  const process = lang === 'fr' ? '/fr/processus/' : '/process/'
  const more = lang === 'fr' ? ['Le travail', 'Les tarifs', 'La démarche'] : ['Work', 'Prices', 'How it works']
  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(d.brand.city)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(d.hero.title.join(' '))}</h1>
      <p style="margin:0;color:#4b5348">${esc(d.hero.lede)}</p>
      <h2 style="font-size:20px;margin:26px 0 8px">${esc(pricesTitle)}</h2>
      <ul style="margin:0;padding-left:20px">${prices}<li style="margin:4px 0">${esc(care.name)} — ${esc(care.amount)} ${esc(care.per)}</li></ul>
      <p style="margin:20px 0 0"><a href="${contact}" style="color:#2a5a12;font-weight:600">${esc(d.ui.callLabel)}</a></p>
      <p style="margin:8px 0 0">${esc(d.ui.emailLabel)}\u00a0: <a href="mailto:${esc(d.brand.email)}" style="color:#2a5a12">${esc(d.brand.email)}</a></p>
      <p style="margin:8px 0 0"><a href="${work}" style="color:#2a5a12">${more[0]}</a> · <a href="${pricing}" style="color:#2a5a12">${more[1]}</a> · <a href="${process}" style="color:#2a5a12">${more[2]}</a></p>
    </div>`
}

/* The contact page with JavaScript off: who to write to, and what happens next. */
export function noScriptContact(lang: 'en' | 'fr'): string {
  const d = lang === 'fr' ? fr : en
  const c = d.contact
  const expect = c.expect.map((x) => `<li style="margin:0 0 10px"><strong>${esc(x.title)}</strong><br><span style="color:#4b5348">${esc(x.body)}</span></li>`).join('')
  const write = lang === 'fr' ? 'Écrivez-moi' : 'Write to me'
  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">Contact</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(c.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(c.lede)}</p>
      <p style="margin:20px 0 0;font-size:20px"><a href="mailto:${esc(d.brand.email)}" style="color:#2a5a12;font-weight:700">${esc(d.brand.email)}</a></p>
      <p style="margin:4px 0 0;color:#4b5348">${esc(write)}. ${esc(d.ui.weekdays)}</p>
      <h2 style="font-size:20px;margin:26px 0 8px">${esc(d.ui.expectTitle)}</h2>
      <ul style="margin:0;padding-left:20px">${expect}</ul>
    </div>`
}

export function noScriptFor(lang: 'en' | 'fr'): string {
  const w = (lang === 'fr' ? fr : en).wizard
  const intro =
    lang === 'fr'
      ? 'JavaScript est désactivé, alors les trois questions sont ici en liste. Lisez-les, puis réservez l’appel gratuit de 15 minutes ou écrivez à hello@utiligo.ca.'
      : 'JavaScript is off, so the three questions are here as a plain list. Read them, then book the free 15-minute call or write to hello@utiligo.ca.'
  const pricesTitle = lang === 'fr' ? 'Les quatre prix' : 'The four prices'
  const cta = lang === 'fr' ? 'Réservez un appel gratuit de 15 minutes' : 'Book a free 15-minute call'
  const href = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const prices = [w.results.new, w.results.redesign, w.results.landing, w.results.care].map((r) => `${r.name} — ${r.price}`)

  const questions = w.questions
    .map(
      (q, i) =>
        `<h2 style="font-size:18px;margin:24px 0 8px">${i + 1}. ${esc(q.q)}</h2><ul style="margin:0;padding-left:20px">${q.options
          .map((o) => `<li style="margin:4px 0">${esc(o.label)}</li>`)
          .join('')}</ul>`,
    )
    .join('')

  return `<div style="max-width:640px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(w.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(w.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(intro)}</p>
      ${questions}
      <h2 style="font-size:18px;margin:28px 0 8px">${esc(pricesTitle)}</h2>
      <ul style="margin:0;padding-left:20px">${prices.map((p) => `<li style="margin:4px 0">${esc(p)}</li>`).join('')}</ul>
      <p style="margin:24px 0 0"><a href="${href}" style="color:#2a5a12">${esc(cta)}</a></p>
    </div>`
}

/*
  The six demo sites as a plain list, for a visitor with JavaScript off. The
  filter buttons need JavaScript, so this list shows every demo instead.
*/
export function noScriptExamples(lang: 'en' | 'fr'): string {
  const d = lang === 'fr' ? fr : en
  const x = d.exemples
  const intro =
    lang === 'fr'
      ? 'JavaScript est désactivé, alors les six démonstrations sont ici en liste, sans filtre. Chaque lien ouvre un vrai site de démonstration.'
      : 'JavaScript is off, so the six demos are here as a plain list, without the filter. Each link opens a real demo site.'
  const items = x.items
    .map(
      (i) =>
        `<li style="margin:0 0 14px"><a href="${served(i.demo)}" style="color:#2a5a12;font-weight:600">${esc(i.name)}</a> — ${esc(i.tradeLabel)}<br><span style="color:#4b5348">${esc(i.line)}</span></li>`,
    )
    .join('')

  return `<div style="max-width:640px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(x.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(x.title)}</h1>
      <p style="margin:0 0 20px;color:#4b5348">${esc(intro)}</p>
      <ul style="margin:0;padding-left:20px">${items}</ul>
      <p style="margin:24px 0 0"><a href="${lang === 'fr' ? '/fr/contact/' : '/contact/'}" style="color:#2a5a12">${esc(d.ui.callLabel)}</a></p>
    </div>`
}

/*
  The twelve questions as a plain list, for a visitor with JavaScript off. The
  accordion needs JavaScript, so every answer is written out in order.
*/
export function noScriptFaq(lang: 'en' | 'fr'): string {
  const d = (lang === 'fr' ? fr : en).faqPage
  const items = d.items
    .map(
      (f) =>
        `<h2 style="font-size:17px;line-height:1.3;margin:22px 0 6px">${esc(f.q)}</h2><p style="margin:0;color:#4b5348">${esc(f.a)}</p>`,
    )
    .join('')
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'

  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(d.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(d.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(d.lede)}</p>
      ${items}
      <p style="margin:28px 0 0"><strong>${esc(d.endTitle)}</strong> ${esc(d.endBody)}</p>
      <p style="margin:8px 0 0"><a href="${contact}" style="color:#2a5a12">${esc(d.endLabel)}</a></p>
    </div>`
}

/*
  The eight questions and the three bands as a plain list, for a visitor with
  JavaScript off. The radio buttons need JavaScript, so the bands are written
  out with their ranges and the next step.
*/
export function noScriptCheck(lang: 'en' | 'fr'): string {
  const d = (lang === 'fr' ? fr : en).check
  const intro =
    lang === 'fr'
      ? 'JavaScript est désactivé, alors les huit questions sont ici en liste. Comptez vos réponses oui, puis lisez la bande qui correspond.'
      : 'JavaScript is off, so the eight questions are here as a plain list. Count your yes answers, then read the band that matches.'
  const questions = d.questions.map((q) => `<li style="margin:6px 0">${esc(q.q)}</li>`).join('')
  const bands = d.bands
    .map(
      (b) =>
        `<li style="margin:0 0 14px"><strong>${esc(b.range)} — ${esc(b.name)}</strong><br><span style="color:#4b5348">${esc(b.meaning)}</span><br>${esc(b.step)} <a href="${served(b.href)}" style="color:#2a5a12">${esc(b.cta)}</a></li>`,
    )
    .join('')
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const link = SITE + d.href

  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(d.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(d.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(intro)}</p>
      <p style="margin:12px 0 0;color:#4b5348">${esc(d.noSite)}</p>
      <ol style="margin:20px 0 0;padding-left:22px">${questions}</ol>
      <h2 style="font-size:20px;margin:28px 0 8px">${esc(d.bandsTitle)}</h2>
      <p style="margin:0 0 12px;color:#4b5348">${esc(d.bandsLede)}</p>
      <ul style="margin:0;padding-left:20px">${bands}</ul>
      <p style="margin:24px 0 0">${esc(d.sendTitle)}: <a href="${link}" style="color:#2a5a12">${link}</a></p>
      <p style="margin:20px 0 0"><a href="${contact}" style="color:#2a5a12">${esc(d.callLabel)}</a></p>
    </div>`
}

/*
  The one-page sheet as plain HTML, for a visitor with JavaScript off. It is
  the same content, set to print on one A4 page, and the QR code is drawn here
  from the same encoder, so the sheet still works on paper without scripts.
*/
export function noScriptOnePager(lang: 'en' | 'fr'): string {
  const d = lang === 'fr' ? fr : en
  const o = d.onePager
  const heads =
    lang === 'fr'
      ? 'JavaScript est désactivé, alors la feuille est ici en texte. Utilisez la commande d’impression du navigateur pour l’imprimer.'
      : 'JavaScript is off, so the sheet is here as plain text. Use the browser’s own print command to print it.'
  const plans = ['new', 'redesign', 'landing'].map((id) => d.plans.find((p) => p.id === id)!)
  const care = d.pricing.care
  const { d: path, box } = qrPath(qrMatrix(o.url))
  const cell = 'padding:5px 0;border-top:1px solid #e2ddd0;vertical-align:top'
  const rows = plans
    .map(
      (p) =>
        `<tr><td style="${cell}"><strong>${esc(p.name)}</strong><br><span style="color:#4b5348;font-size:12px">${esc(p.blurb)}</span></td><td style="${cell};text-align:right;white-space:nowrap;font-weight:700">${p.from ? `${esc(d.ui.from)} ` : ''}${esc(money(p.price, lang))}</td></tr>`,
    )
    .join('')
  const careRow = `<tr><td style="${cell}"><strong>${esc(care.name)}</strong><br><span style="color:#4b5348;font-size:12px">${esc(care.blurb)}</span></td><td style="${cell};text-align:right;white-space:nowrap;font-weight:700">${esc(care.amount)} <span style="font-weight:500;color:#4b5348">${esc(care.per)}</span></td></tr>`
  const facts = d.trust.facts.map((f) => `<li style="margin:3px 0"><strong>${esc(f.title)}.</strong> ${esc(f.body)}</li>`).join('')
  const demos = d.exemples.items
    .slice(0, 3)
    .map((x) => `<li style="margin:0 0 8px"><strong>${esc(x.name)}</strong> — ${esc(x.tradeLabel)}</li>`)
    .join('')

  return `<div style="max-width:186mm;margin:0 auto;padding:24px 20px 32px;font:13px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fffdf8">
      <p style="margin:0 0 10px;font-size:12px;color:#4b5348">${esc(heads)}</p>
      <p style="margin:0;font-size:20px;font-weight:800;letter-spacing:-.02em">utiligo.</p>
      <h1 style="font-size:22px;line-height:1.1;margin:6px 0 0;letter-spacing:-.03em">${esc(d.brand.tagline)}</h1>
      <h2 style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#2a5a12;margin:16px 0 4px">${esc(o.factsTitle)}</h2>
      <ul style="margin:0;padding-left:18px">${facts}</ul>
      <h2 style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#2a5a12;margin:14px 0 2px">${esc(o.pricesTitle)}</h2>
      <table style="width:100%;border-collapse:collapse">${rows}${careRow}</table>
      <h2 style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#2a5a12;margin:14px 0 4px">${esc(o.examplesTitle)}</h2>
      <ul style="margin:0;padding-left:18px">${demos}</ul>
      <p style="margin:6px 0 0;color:#4b5348">${esc(o.examplesMore)}</p>
      <h2 style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#2a5a12;margin:14px 0 4px">${esc(o.startTitle)}</h2>
      <p style="margin:0">${esc(d.faqPage.endBody)}</p>
      <p style="margin:4px 0 0">${esc(d.ui.emailLabel)} <a href="mailto:${esc(d.brand.email)}" style="color:#2a5a12;font-weight:600">${esc(d.brand.email)}</a></p>
      <p style="margin:4px 0 0">${esc(o.phoneLabel)} ________________________________________</p>
      <p style="margin:2px 0 0;font-size:11px;color:#6b7268">${esc(o.phoneNote)}</p>
      <div style="margin-top:14px;padding-top:10px;border-top:1px solid #e2ddd0">
        <svg viewBox="0 0 ${box} ${box}" width="104" height="104" shape-rendering="crispEdges" role="img" aria-label="${esc(o.qrLabel)}"><rect width="${box}" height="${box}" fill="#ffffff"/><path d="${path}" fill="#121511"/></svg>
        <p style="margin:4px 0 0">utiligo.ca</p>
        <p style="margin:0;color:#6b7268">${esc(o.qrCaption)}</p>
      </div>
    </div>`
}

/*
  /process as plain HTML, for a visitor with JavaScript off. The seven steps,
  each with its line on what the client gets, then the three worries.
*/
export function noScriptProcess(lang: 'en' | 'fr'): string {
  const d = (lang === 'fr' ? fr : en).processPage
  const intro =
    lang === 'fr'
      ? 'JavaScript est désactivé, alors la démarche est ici en texte. Les sept étapes sont dans l’ordre, avec ce que vous avez à la fin de chacune.'
      : 'JavaScript is off, so the process is here as plain text. The seven steps are in order, with what you have at the end of each one.'
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const steps = d.steps
    .map(
      (s, i) =>
        `<li style="margin:0 0 14px"><strong>${i + 1}. ${esc(s.title)}</strong><br>${esc(s.body)}<br><span style="color:#2a5a12;font-weight:600">${esc(d.getLabel)}</span> ${esc(s.get)}</li>`,
    )
    .join('')
  const worries = d.worries
    .map((w) => `<h2 style="font-size:17px;line-height:1.3;margin:20px 0 6px">${esc(w.q)}</h2><p style="margin:0;color:#4b5348">${esc(w.a)}</p>`)
    .join('')

  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(d.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(d.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(d.lede)}</p>
      <p style="margin:0;color:#6b7268;font-size:14px">${esc(intro)}</p>
      <ol style="margin:20px 0 0;padding-left:22px">${steps}</ol>
      <h2 style="font-size:20px;margin:28px 0 4px">${esc(d.worriesTitle)}</h2>
      ${worries}
      <p style="margin:26px 0 0"><strong>${esc(d.closingTitle)}</strong> ${esc(d.closingBody)}</p>
      <p style="margin:8px 0 0"><a href="${contact}" style="color:#2a5a12">${esc(d.closingCta)}</a></p>
    </div>`
}

/*
  A trade page as plain HTML, for a visitor with JavaScript off. The same
  words as the page: the three needs, the demo, the price line, the three
  answers and the way to the contact page.
*/
export function noScriptTrade(lang: 'en' | 'fr', trade: TradeKey): string {
  const d = (lang === 'fr' ? fr : en).trades[trade]
  const intro =
    lang === 'fr'
      ? 'JavaScript est désactivé, alors la page est ici en texte. Les trois besoins, la démo, les prix et les trois réponses sont plus bas.'
      : 'JavaScript is off, so the page is here as plain text. The three needs, the demo, the prices and the three answers are below.'
  const needsTitle = lang === 'fr' ? 'Ce qu’il faut' : 'What it takes'
  const pricesTitle = lang === 'fr' ? 'Les prix' : 'The prices'
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const needs = d.needs
    .map((n) => `<li style="margin:8px 0"><strong>${esc(n.title)}</strong><br><span style="color:#4b5348">${esc(n.body)}</span></li>`)
    .join('')
  const prices = d.prices
    .map((p) => `<li style="margin:4px 0">${p.lead ? `${esc(p.lead)} ` : ''}${esc(money(p.amount, lang))} ${esc(p.note)}</li>`)
    .join('')
  const questions = d.questions
    .map((q) => `<h2 style="font-size:17px;line-height:1.3;margin:22px 0 6px">${esc(q.q)}</h2><p style="margin:0;color:#4b5348">${esc(q.a)}</p>`)
    .join('')

  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(d.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(d.headline)}</h1>
      <p style="margin:0;color:#4b5348">${esc(d.lede)}</p>
      <p style="margin:0;color:#6b7268;font-size:14px">${esc(intro)}</p>
      <h2 style="font-size:20px;margin:26px 0 8px">${esc(needsTitle)}</h2>
      <ul style="margin:0;padding-left:20px">${needs}</ul>
      <p style="margin:20px 0 0"><a href="${served(d.demo)}" style="color:#2a5a12;font-weight:600">${esc(d.demoLine)}</a> ${esc(d.demoNote)}</p>
      <h2 style="font-size:20px;margin:26px 0 8px">${esc(pricesTitle)}</h2>
      <ul style="margin:0;padding-left:20px">${prices}</ul>
      <p style="margin:8px 0 0;color:#4b5348">${esc(d.pricesNote)}</p>
      <h2 style="font-size:20px;margin:26px 0 4px">${esc(d.questionsTitle)}</h2>
      ${questions}
      <p style="margin:26px 0 0"><strong>${esc(d.closingTitle)}</strong> ${esc(d.closingBody)}</p>
      <p style="margin:8px 0 0"><a href="${contact}" style="color:#2a5a12">${esc(d.closingCta)}</a></p>
    </div>`
}

/*
  The guides index with JavaScript off: the three titles, the one-line summary
  and the link, then the way to the contact page.
*/
export function noScriptGuides(lang: 'en' | 'fr'): string {
  const g = (lang === 'fr' ? fr : en).guides
  const items = g.items
    .map(
      (i) =>
        `<h2 style="font-size:18px;line-height:1.3;margin:22px 0 6px"><a href="${i.href}" style="color:#121511">${esc(i.title)}</a></h2><p style="margin:0;color:#4b5348">${esc(i.line)}</p>`,
    )
    .join('')
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(g.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(g.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(g.lede)}</p>
      ${items}
      <p style="margin:26px 0 0"><a href="${contact}" style="color:#2a5a12;font-weight:600">${esc(g.endLabel)}</a></p>
    </div>`
}

/*
  One guide with JavaScript off: every section in order, the three links and
  the closing call. The words are the same as the page.
*/
export function noScriptGuide(lang: 'en' | 'fr', id: string): string {
  const g = (lang === 'fr' ? fr : en).guides
  const item = g.items.find((x) => x.id === id)
  if (!item) return ''
  const contact = lang === 'fr' ? '/fr/contact/' : '/contact/'
  const sections = item.sections
    .map(
      (s) =>
        `<h2 style="font-size:20px;line-height:1.25;margin:26px 0 8px">${esc(s.heading)}</h2>${s.body
          .map((p) => `<p style="margin:0 0 10px;color:#4b5348">${esc(p)}</p>`)
          .join('')}`,
    )
    .join('')
  const links = item.links
    .map((l) => `<a href="${served(l.href)}" style="color:#2a5a12">${esc(l.label)}</a>`)
    .join(' · ')
  return `<div style="max-width:680px;margin:0 auto;padding:32px 20px;font:16px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#121511;background:#fbf9f2">
      <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#3b7a1a">${esc(g.eyebrow)}</p>
      <h1 style="font-size:28px;line-height:1.1;margin:8px 0">${esc(item.title)}</h1>
      <p style="margin:0;color:#4b5348">${esc(item.lede)}</p>
      <p style="margin:6px 0 0;color:#6b7268;font-size:14px">${esc(g.byline)} · ${esc(g.date)}</p>
      ${sections}
      <p style="margin:26px 0 0">${links}</p>
      <p style="margin:18px 0 0"><strong>${esc(item.endTitle)}</strong> ${esc(item.endBody)}</p>
      <p style="margin:8px 0 0"><a href="${contact}" style="color:#2a5a12;font-weight:600">${esc(g.endLabel)}</a></p>
    </div>`
}

/* The sitemap is written from the same list, with both languages. */
export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(pages)
  .map((p) => `  <url><loc>${urlFor(p.path)}</loc><changefreq>monthly</changefreq><priority>${p.path === '/' || p.path === '/fr' ? '1.0' : '0.8'}</priority></url>`)
  .join('\n')}
</urlset>
`

export const robots = `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`

export const priceNote = en.pricing.note
