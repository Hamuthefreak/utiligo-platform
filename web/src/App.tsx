import { lazy, Suspense, useEffect, useRef } from 'react'
import type { ComponentType, ReactNode } from 'react'

import { brand, setLang, ui } from './content'
import type { Lang } from './content'
import { langOf } from './lib/lang'
import { startPointerGlow } from './lib/pointerGlow'
import { match, navigate, scrollToHash, useLocation } from './lib/router'
import { startSmoothScroll } from './lib/smoothScroll'
import { read, write } from './lib/storage'
import { ActionBar, BAR_PAGES } from './components/ActionBar'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Footer } from './sections/Footer'
import { Nav } from './sections/Nav'

// Inner pages load on demand so the landing page ships alone.
const page = <K extends string>(load: () => Promise<Record<K, ComponentType<{ slug?: string }>>>, name: K) => lazy(() => load().then((m) => ({ default: m[name] })))
const PricingPage = page(() => import('./pages/PricingPage'), 'PricingPage')
const ContactPage = page(() => import('./pages/ContactPage'), 'ContactPage')
const ExamplesPage = page(() => import('./pages/ExamplesPage'), 'ExamplesPage')
const FaqPage = page(() => import('./pages/FaqPage'), 'FaqPage')
const CheckPage = page(() => import('./pages/CheckPage'), 'CheckPage')
const OnePager = page(() => import('./pages/OnePager'), 'OnePager')
const ProcessPage = page(() => import('./pages/ProcessPage'), 'ProcessPage')
const GuidesPage = page(() => import('./pages/GuidesPage'), 'GuidesPage')
// One article template; the guide id picks the words in both languages.
const GuidePage = lazy(() => import('./pages/GuidePage').then((m) => ({ default: m.GuidePage })))
// The three trade pages share one template but take their trade as a prop.
const TradePage = lazy(() => import('./pages/TradePage').then((m) => ({ default: m.TradePage })))

/*
  The route table. Each page exists twice: English at the root, French under
  /fr. Add a page with two lines here and two links in `nav` or `footer`
  (src/content.en.ts and src/content.fr.ts).
*/
type Route = { path: string; title: string; lang: Lang; render: () => ReactNode }

const routes: Route[] = [
  { path: '/', title: 'Utiligo', lang: 'en', render: () => <Home /> },
  { path: '/pricing', title: 'Pricing', lang: 'en', render: () => <PricingPage /> },
  { path: '/exemples', title: 'Work', lang: 'en', render: () => <ExamplesPage /> },
  { path: '/faq', title: 'Questions', lang: 'en', render: () => <FaqPage /> },
  { path: '/check', title: 'Free check', lang: 'en', render: () => <CheckPage /> },
  { path: '/contact', title: 'Contact', lang: 'en', render: () => <ContactPage /> },
  { path: '/one-pager', title: 'One page', lang: 'en', render: () => <OnePager /> },
  { path: '/process', title: 'Process', lang: 'en', render: () => <ProcessPage /> },
  { path: '/barbers', title: 'Barbers', lang: 'en', render: () => <TradePage trade="barber" /> },
  { path: '/plumbers', title: 'Plumbers', lang: 'en', render: () => <TradePage trade="plumber" /> },
  { path: '/clinics', title: 'Clinics', lang: 'en', render: () => <TradePage trade="clinic" /> },
  { path: '/electricians', title: 'Electricians', lang: 'en', render: () => <TradePage trade="electrician" /> },
  { path: '/salons', title: 'Salons', lang: 'en', render: () => <TradePage trade="salon" /> },
  { path: '/restaurants', title: 'Restaurants', lang: 'en', render: () => <TradePage trade="restaurant" /> },
  { path: '/depanneurs', title: 'Corner shops', lang: 'en', render: () => <TradePage trade="depanneur" /> },
  { path: '/fr', title: 'Utiligo', lang: 'fr', render: () => <Home /> },
  { path: '/fr/tarifs', title: 'Tarifs', lang: 'fr', render: () => <PricingPage /> },
  { path: '/fr/exemples', title: 'Exemples', lang: 'fr', render: () => <ExamplesPage /> },
  { path: '/fr/faq', title: 'Questions', lang: 'fr', render: () => <FaqPage /> },
  { path: '/fr/verification', title: 'Vérification gratuite', lang: 'fr', render: () => <CheckPage /> },
  { path: '/fr/contact', title: 'Contact', lang: 'fr', render: () => <ContactPage /> },
  { path: '/fr/feuillet', title: 'Une feuille', lang: 'fr', render: () => <OnePager /> },
  { path: '/fr/processus', title: 'Démarche', lang: 'fr', render: () => <ProcessPage /> },
  { path: '/fr/barbiers', title: 'Barbiers', lang: 'fr', render: () => <TradePage trade="barber" /> },
  { path: '/fr/plombiers', title: 'Plombiers', lang: 'fr', render: () => <TradePage trade="plumber" /> },
  { path: '/fr/cliniques', title: 'Cliniques', lang: 'fr', render: () => <TradePage trade="clinic" /> },
  { path: '/fr/electriciens', title: 'Électriciens', lang: 'fr', render: () => <TradePage trade="electrician" /> },
  { path: '/fr/salons', title: 'Salons', lang: 'fr', render: () => <TradePage trade="salon" /> },
  { path: '/fr/restaurants', title: 'Restaurants', lang: 'fr', render: () => <TradePage trade="restaurant" /> },
  { path: '/fr/depanneurs', title: 'Dépanneurs', lang: 'fr', render: () => <TradePage trade="depanneur" /> },
  { path: '/guides', title: 'Guides', lang: 'en', render: () => <GuidesPage /> },
  { path: '/guides/website-for-a-barbershop', title: 'A barbershop website', lang: 'en', render: () => <GuidePage id="barbershop" /> },
  { path: '/guides/getting-more-calls', title: 'More calls', lang: 'en', render: () => <GuidePage id="calls" /> },
  { path: '/guides/website-cost-montreal', title: 'What a site costs', lang: 'en', render: () => <GuidePage id="cost" /> },
  { path: '/guides/google-maps-for-local-business', title: 'Found on the map', lang: 'en', render: () => <GuidePage id="maps" /> },
  { path: '/guides/instagram-or-website', title: 'Instagram or a site', lang: 'en', render: () => <GuidePage id="instagram" /> },
  { path: '/guides/how-to-ask-for-reviews', title: 'Ask for a review', lang: 'en', render: () => <GuidePage id="reviews" /> },
  { path: '/fr/guides', title: 'Guides', lang: 'fr', render: () => <GuidesPage /> },
  { path: '/fr/guides/site-pour-un-barbier', title: 'Un site de barbier', lang: 'fr', render: () => <GuidePage id="barbershop" /> },
  { path: '/fr/guides/plus-d-appels', title: 'Plus d’appels', lang: 'fr', render: () => <GuidePage id="calls" /> },
  { path: '/fr/guides/prix-site-web-montreal', title: 'Prix d’un site', lang: 'fr', render: () => <GuidePage id="cost" /> },
  { path: '/fr/guides/google-maps', title: 'Trouvé sur la carte', lang: 'fr', render: () => <GuidePage id="maps" /> },
  { path: '/fr/guides/instagram-ou-site-web', title: 'Instagram ou un site', lang: 'fr', render: () => <GuidePage id="instagram" /> },
  { path: '/fr/guides/comment-demander-un-avis', title: 'Demander un avis', lang: 'fr', render: () => <GuidePage id="reviews" /> },
]

/* Read once, before any effect can write the language of the current page. */
const storedLang = read<Lang | null>('lang', null)

function resolve(path: string) {
  for (const r of routes) {
    if (match(r.path, path)) return r
  }
  return null
}

export function App() {
  const { path, hash } = useLocation()
  const hit = resolve(path)
  const lang: Lang = hit ? hit.lang : langOf(path)
  // Set before the page renders, so every component reads the right language.
  setLang(lang)
  const bar = BAR_PAGES.includes(path)
  const main = useRef<HTMLElement>(null)
  const lastPath = useRef<string | null>(null)
  const title = hit ? hit.title : ui.nfTitle

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title === brand.name ? `${brand.name}: ${brand.tagline}` : `${title} · ${brand.name}`
    write('lang', lang)
  }, [title, lang])

  // Smooth scroll (mouse only, never with less motion) and the pointer light
  // on cards. Both are one setup for the whole page.
  useEffect(() => startSmoothScroll(), [])
  useEffect(() => startPointerGlow(), [])

  // A plain hash link (the skip link) is the browser's own jump, which the
  // smooth scroller would undo. Take it over and glide to the same block.
  useEffect(() => {
    const onHash = () => scrollToHash(window.location.hash, true)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // A visitor who chose French last time lands on the French home page.
  useEffect(() => {
    if (storedLang === 'fr' && window.location.pathname === '/') navigate('/fr', { replace: true })
  }, [])

  // On navigation: jump to the hash target (after the page renders) or the
  // top, and move focus to <main> so screen readers announce the new page.
  useEffect(() => {
    // Compare paths rather than counting runs, so StrictMode's double effect
    // in development does not steal focus on the first load.
    const initial = lastPath.current === null
    const samePage = lastPath.current === path
    lastPath.current = path
    let raf = 0
    let tries = 0
    const run = () => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (hash && !target && tries++ < 120) {
        raf = requestAnimationFrame(run)
        return
      }
      if (!(samePage && !hash)) scrollToHash(hash, !initial)
      if (!initial && !samePage && !hash) main.current?.focus({ preventScroll: true })
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [path, hash])

  return (
    <>
      <a href="#main" className="sr-only rounded-full bg-night px-5 text-[15px] font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:inline-flex focus:min-h-11 focus:items-center">
        {ui.skip}
      </a>
      <Nav />
      {/* The phone action bar needs room under the footer where it shows. */}
      <div className={bar ? 'action-bar-space' : undefined}>
        <main id="main" ref={main} tabIndex={-1} className="outline-none">
          <Suspense fallback={<div className="min-h-dvh" />}>{hit ? hit.render() : <NotFound />}</Suspense>
        </main>
        <Footer />
      </div>
      <ActionBar page={bar} />
    </>
  )
}
