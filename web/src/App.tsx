import { Suspense, useEffect, useRef } from 'react'
import type { ComponentType, ReactNode } from 'react'

import { brand, setLang, ui } from './content'
import type { Lang } from './content'
import { langOf } from './lib/lang'
import { startPointerGlow } from './lib/pointerGlow'
import { startSmoothScroll } from './lib/smoothScroll'
import { syncHead } from './lib/seo'
import { match, navigate, prefetch, registerPage, scrollToHash, useLocation } from './lib/router'
import { read, write } from './lib/storage'
import { ActionBar, showBar } from './components/ActionBar'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Footer } from './sections/Footer'
import { Nav } from './sections/Nav'

/*
  Inner pages load on demand so the landing page ships alone. A page that is
  already in memory renders at once, with no Suspense and no retry pause: a
  link warms its page on hover, focus or touch-start, so the click usually
  lands on a page that is ready.
*/
/* eslint-disable @typescript-eslint/no-explicit-any */
type AnyPage = ComponentType<any>
const cache = new Map<string, AnyPage>()
const warmers = new Map<string, () => Promise<void>>()

function page(id: string, load: () => Promise<Record<string, any>>, name: string) {
  const warm = () => load().then((m) => void cache.set(id, m[name] as AnyPage))
  warmers.set(id, warm)
  return function Page(props: Record<string, unknown>) {
    const C = cache.get(id)
    if (!C) throw warm()
    return <C {...props} />
  }
}

const PricingPage = page('pricing', () => import('./pages/PricingPage'), 'PricingPage')
const ContactPage = page('contact', () => import('./pages/ContactPage'), 'ContactPage')
const ExamplesPage = page('examples', () => import('./pages/ExamplesPage'), 'ExamplesPage')
const FaqPage = page('faq', () => import('./pages/FaqPage'), 'FaqPage')
const CheckPage = page('check', () => import('./pages/CheckPage'), 'CheckPage')
const OnePager = page('one-pager', () => import('./pages/OnePager'), 'OnePager')
const ProcessPage = page('process', () => import('./pages/ProcessPage'), 'ProcessPage')
const GuidesPage = page('guides', () => import('./pages/GuidesPage'), 'GuidesPage')
// One article template; the guide id picks the words in both languages.
const GuidePage = page('guide', () => import('./pages/GuidePage'), 'GuidePage')
// The trade pages share one template but take their trade as a prop.
const TradePage = page('trade', () => import('./pages/TradePage'), 'TradePage')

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

/*
  One loader per page, so a link can warm its chunk on hover, focus or
  touch-start. The import is cached, so asking twice costs nothing.
*/
const TRADE_PATH = /^\/(fr\/)?(barbers|barbiers|plumbers|plombiers|clinics|cliniques|electricians|electriciens|salons|restaurants|depanneurs)$/
const CHUNKS: [RegExp, string][] = [
  [TRADE_PATH, 'trade'],
  [/^\/(fr\/)?guides\/.+$/, 'guide'],
  [/^\/(fr\/)?guides$/, 'guides'],
  [/^\/pricing$|^\/fr\/tarifs$/, 'pricing'],
  [/^\/contact$|^\/fr\/contact$/, 'contact'],
  [/^\/exemples$|^\/fr\/exemples$/, 'examples'],
  [/^\/faq$|^\/fr\/faq$/, 'faq'],
  [/^\/check$|^\/fr\/verification$/, 'check'],
  [/^\/one-pager$|^\/fr\/feuillet$/, 'one-pager'],
  [/^\/process$|^\/fr\/processus$/, 'process'],
]
for (const r of routes) {
  const id = CHUNKS.find(([re]) => re.test(r.path))?.[1]
  const warm = id ? warmers.get(id) : undefined
  if (warm) registerPage(r.path, warm)
}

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
  /* A page that is not found gets no bar: it offers one plain way home. */
  const barPath = hit && showBar(path) ? path : null
  const main = useRef<HTMLElement>(null)
  const lastPath = useRef<string | null>(null)
  /*
    The page on screen right now. While a new page's chunk loads, this stays
    in the frame instead of a blank box, so a slow link never looks like a
    loading screen. The new page then fades in over 220 ms.
  */
  const shown = useRef<ReactNode>(null)
  const page = hit ? hit.render() : <NotFound />
  useEffect(() => {
    shown.current = page
  })
  const title = hit ? hit.title : ui.nfTitle

  useEffect(() => {
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en'
    document.title = title === brand.name ? `${brand.name}: ${brand.tagline}` : `${title} · ${brand.name}`
    // The served document carries the home page's head, so write this page's.
    syncHead(path)
    write('lang', lang)
  }, [title, lang, path])

  /*
    Fetch the pages in the menu while the browser is idle, so a tap lands on a
    page that is already in memory. A ready page is what lets the router fade
    from one page to the next; the first menu page of a visit fades too.
  */
  useEffect(() => {
    const warm = () =>
      document.querySelectorAll<HTMLAnchorElement>('header a[href^="/"], nav a[href^="/"]').forEach((a) => prefetch(a.getAttribute('href') ?? ''))
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    if (idle) idle(warm, { timeout: 2500 })
    else setTimeout(warm, 1500)
  }, [])

  // The pointer light on cards: one setup for the whole page. Scrolling is the
  // browser's own; nothing runs on the main thread while the page moves.
  useEffect(() => startPointerGlow(), [])

  /*
    Smooth wheel scrolling. It stands back for touch, for the keyboard, for
    the scrollbar and for a visitor who asked for less motion; see
    lib/smoothScroll.ts.
  */
  useEffect(() => startSmoothScroll(), [])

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
      /* A page that opens at the top with no hash has nowhere to scroll:
         skipping it keeps a real scroll off the first paint. */
      const alreadyThere = initial && !hash && window.scrollY === 0
      if (!alreadyThere && !(samePage && !hash)) scrollToHash(hash, !initial)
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
      <div className={barPath ? 'action-bar-space' : undefined}>
        <main id="main" ref={main} tabIndex={-1} className="outline-none">
          <Suspense fallback={shown.current ?? <div className="min-h-dvh" />}>
            <div key={path} className="page-fade">
              {page}
            </div>
          </Suspense>
        </main>
        <Footer />
      </div>
      <ActionBar path={barPath} />
    </>
  )
}
