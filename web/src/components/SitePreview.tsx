import { ArrowRight, Phone } from 'lucide-react'
import { useState } from 'react'

import { getLang, images, ui } from '../content'
import { cx } from '../lib/cx'
import { demoFor } from '../lib/demo'
import { useNarrow } from '../lib/useNarrow'
import type { Demo, DemoTrade, DemoView } from '../lib/demo'

/*
  Placeholder shown where the template had its product screenshot: a small
  business website with one of the painted scenes as its photo. Not a real
  client site: no made-up names or logos beyond a generic one-word trade, and
  the phone numbers use the 555 range, which cannot ring anyone.

  The hero uses the browser layout at 1200x720 (scaled by <ScaledFrame>); the
  cards use the phone layout. The browser layout is a small working site: its
  links change the view inside the same frame, with no page load and no
  scroll. Every trade has its own words, prices and hours (src/lib/demo.ts).

  On a phone the 1200 px browser frame would scale to about 30%, too small to
  read or tap, so below 700 px the same demo is drawn once at phone size, at
  100%, with a real call button and a link to the full demo site.
*/

/* The in-frame trade names are not the demo folder names. */
const slug: Record<DemoTrade, string> = {
  plumber: 'plumber',
  barber: 'barber',
  clinic: 'dental',
  depanneur: 'shop',
  electrician: 'contractor',
  restaurant: 'resto',
  salon: 'salon',
}
export function SitePreview({
  variant = 'browser',
  trade = 'plumber',
  word = 'Barber',
  kicker = 'Walk-ins and bookings',
  action = 'Book a chair',
  image = images.sampleBarber,
}: {
  variant?: 'browser' | 'phone'
  trade?: DemoTrade
  word?: string
  kicker?: string
  action?: string
  image?: string
}) {
  const narrow = useNarrow()
  if (variant === 'phone') return <PhoneSite word={word} kicker={kicker} action={action} image={image} />
  return narrow ? <MobileSite trade={trade} /> : <BrowserSite trade={trade} />
}

/* One demo, drawn at phone size and left tappable. */
function MobileSite({ trade }: { trade: DemoTrade }) {
  const d = demoFor(trade, getLang())
  const s = slug[trade]
  const tel = `tel:${d.phone.replace(/\s/g, '')}`
  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="overflow-hidden rounded-[28px] border-[5px] border-night bg-card shadow-raised">
        <div className="flex justify-center bg-night py-1.5">
          <span className="h-1 w-14 rounded-full bg-white/25" aria-hidden />
        </div>
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="flex items-center gap-2 font-display text-[15px] font-extrabold tracking-[-0.03em] text-ink">
            <span className="grid size-6 place-items-center rounded-[7px] bg-lime font-display text-[10px] font-extrabold text-on-lime">{d.brand.slice(0, 1)}</span>
            {d.brand}
          </span>
          <a href={tel} className="grid size-11 place-items-center rounded-full bg-wash text-ink" aria-label={d.phone}>
            <Phone className="size-4" aria-hidden />
          </a>
        </div>
        <img
          src={`/demos/${s}/hero-960.webp`}
          alt={`${d.brand} — ${ui.altPhoneSite}`}
          width="960"
          height="519"
          className="aspect-[4/3] w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="flex flex-col gap-2.5 px-4 pb-4 pt-3 text-left">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.09em] text-leaf">
            <span className="round size-1.5 rounded-full bg-lime" aria-hidden />
            {d.badge}
          </p>
          <p className="font-display text-[20px] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink">{d.title}</p>
          <ul className="mt-0.5 divide-y divide-line/70 border-y border-line/70">
            {d.services.slice(0, 3).map((r) => (
              <li key={r.name} className="flex items-baseline justify-between gap-3 py-1.5">
                <span className="text-[12.5px] font-medium text-ink">{r.name}</span>
                <span className="text-[12px] tabular-nums text-body">{r.price}</span>
              </li>
            ))}
          </ul>
          <a href={tel} className="round mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-lime font-display text-[14px] font-bold text-on-lime">
            <Phone className="size-4" aria-hidden /> {d.phone}
          </a>
          <a href={`/demos/${s}/`} className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-night font-display text-[13px] font-semibold text-on-dark">
            {ui.openDemo}
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}

function PhoneSite({ word, kicker, action, image }: { word: string; kicker: string; action: string; image: string }) {
  return (
    <div className="mx-auto flex h-full w-[158px] flex-col overflow-hidden rounded-[22px] border border-line-strong bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="font-display text-[9px] font-extrabold tracking-[-0.04em] text-ink">{word}</span>
        <span className="flex flex-col gap-[3px]" aria-hidden>
          <span className="h-[1.5px] w-3 rounded-full bg-ink" />
          <span className="h-[1.5px] w-3 rounded-full bg-ink" />
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {/* The card shows this picture about 157 px wide, so the caller passes
            the 480 px file, not the 960 one. */}
        <img src={image} alt={`${word} — ${ui.altPhoneSite}`} width={480} height={259} className="ambient size-full object-cover object-center" loading="lazy" decoding="async" />
      </div>
      <div className="flex shrink-0 flex-col gap-2 px-3 pb-3 pt-2.5">
        <p className="text-[7px] font-semibold uppercase tracking-[0.08em] text-leaf">{kicker}</p>
        <p className="font-display text-[16px] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink">{word}</p>
        <span className="round mt-auto inline-flex h-6 items-center justify-center gap-1 self-start rounded-full bg-lime px-3 font-display text-[8px] font-bold text-on-lime">
          {action}
          <ArrowRight className="size-2.5" aria-hidden />
        </span>
      </div>
    </div>
  )
}

function BrowserSite({ trade }: { trade: DemoTrade }) {
  const d = demoFor(trade, getLang())
  const [view, setView] = useState<DemoView>('home')
  const tabs: { key: DemoView; label: string }[] = [
    { key: 'services', label: d.nav.services },
    { key: 'about', label: d.nav.about },
    { key: 'hours', label: d.nav.hours },
  ]
  return (
    <div className="flex h-[720px] w-[1200px] flex-col overflow-hidden rounded-[18px] bg-card text-left text-[13px] text-body">
      {/* Browser chrome */}
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-wash px-4">
        <span className="round size-2.5 rounded-full bg-line-strong" aria-hidden />
        <span className="round size-2.5 rounded-full bg-line-strong" aria-hidden />
        <span className="round size-2.5 rounded-full bg-line-strong" aria-hidden />
        <span className="ml-4 flex h-6 flex-1 items-center rounded-[6px] bg-card px-3 text-[11px] text-faint ring-1 ring-inset ring-line">{d.url}</span>
      </div>

      {/* Nav over the painted scene, so the mock still reads at every crop */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <img
          src={images.heroWork}
          srcSet={`${images.heroWorkSmall} 640w, ${images.heroWork} 800w`}
          sizes="(max-width: 700px) 320px, 1200px"
          alt={ui.altWork}
          width={800}
          height={455}
          className="ambient absolute inset-0 size-full object-cover object-[52%_38%]"
          decoding="async"
        />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[96px] bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-card)_94%,transparent),color-mix(in_oklab,var(--color-card)_60%,transparent)_58%,transparent)]" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-10 pt-5">
          <span className="flex items-center gap-2 font-display text-[16px] font-extrabold tracking-[-0.04em] text-ink">
            <span className="grid size-6 place-items-center rounded-[7px] bg-lime font-display text-[10px] font-extrabold text-on-lime">{d.brand.slice(0, 1)}</span>
            {d.brand}
          </span>
          <div className="flex items-center gap-5 text-[11.5px] text-ink/70">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setView(t.key)}
                aria-pressed={view === t.key}
                className={cx('round rounded-full px-2 py-1 transition-colors duration-150 hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf', view === t.key && 'bg-ink/5 text-ink')}
              >
                {t.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setView('call')}
              aria-pressed={view === 'call'}
              className="round inline-flex h-7 items-center rounded-full bg-night px-3.5 font-display text-[11px] font-semibold text-on-dark transition-colors duration-150 hover:bg-night-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              {d.call}
            </button>
          </div>
        </div>

        {/* One card, five views. The card keeps its height so a tap never
            moves the page under the pointer. */}
        <div className="absolute left-10 top-[70px] min-h-[212px] w-[470px] rounded-[16px] bg-card/94 p-5 shadow-[0_20px_44px_-22px_rgb(18_21_17/0.4)] ring-1 ring-line backdrop-blur-sm">
          <div key={view} className="demo-view" aria-live="polite">
            {view === 'home' ? <HomeView d={d} onCall={() => setView('call')} onServices={() => setView('services')} /> : null}
            {view === 'services' ? <ListView title={d.nav.services} rows={d.services} /> : null}
            {view === 'about' ? <AboutView d={d} /> : null}
            {view === 'hours' ? <ListView title={d.nav.hours} rows={d.hours} /> : null}
            {view === 'call' ? <CallView d={d} /> : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function HomeView({ d, onCall, onServices }: { d: Demo; onCall: () => void; onServices: () => void }) {
  return (
    <>
      <p className="inline-flex items-center gap-2 rounded-full bg-lime-soft px-3 py-1 font-display text-[11px] font-semibold text-leaf">
        <span className="round size-1.5 rounded-full bg-lime" aria-hidden />
        {d.badge}
      </p>
      {/* A picture of a site, not a heading: the mock must not break the page outline. */}
      <p className="mt-1.5 font-display text-[31px] font-bold leading-[1.02] tracking-[-0.045em] text-ink">{d.title}</p>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={onCall} className="round inline-flex h-8 items-center gap-1.5 rounded-full bg-lime px-4 font-display text-[11.5px] font-semibold text-on-lime transition-colors duration-150 hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf">
          <Phone className="size-3" aria-hidden /> {d.primary}
        </button>
        <button type="button" onClick={onServices} className="round inline-flex h-8 items-center rounded-full bg-card px-4 font-display text-[11.5px] font-semibold text-ink ring-1 ring-inset ring-line-strong transition-colors duration-150 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf">
          {d.secondary}
        </button>
        <span className="round inline-flex items-center gap-1.5 px-1 text-[10.5px] font-medium text-ink/70">
          <span className="round size-1.5 rounded-full bg-leaf" aria-hidden /> {d.meta}
        </span>
      </div>
    </>
  )
}

type Row = { name?: string; price?: string; day?: string; time?: string }

function ListView({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <>
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf">{title}</p>
      <ul className="mt-2 divide-y divide-line/70">
        {rows.map((r) => (
          <li key={r.name ?? r.day} className="flex items-baseline justify-between gap-4 py-2">
            <span className="font-display text-[13px] font-semibold text-ink">{r.name ?? r.day}</span>
            <span className="text-[12px] tabular-nums text-body">{r.price ?? r.time}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function AboutView({ d }: { d: Demo }) {
  return (
    <>
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf">{d.nav.about}</p>
      <p className="mt-2 max-w-[380px] text-[13.5px] leading-[1.5] text-body">{d.about}</p>
      <p className="mt-3 inline-flex items-center gap-1.5 text-[10.5px] font-medium text-ink/70">
        <span className="round size-1.5 rounded-full bg-leaf" aria-hidden /> {d.meta}
      </p>
    </>
  )
}

function CallView({ d }: { d: Demo }) {
  return (
    <>
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf">{d.call}</p>
      <p className="mt-1 font-display text-[30px] font-bold leading-[1.05] tracking-[-0.04em] tabular-nums text-ink">{d.phone}</p>
      <p className="mt-1 text-[12px] text-body">{d.phoneNote}</p>
      <a href={`tel:${d.phone.replace(/\s/g, '')}`} className="round mt-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-lime px-4 font-display text-[11.5px] font-semibold text-on-lime transition-colors duration-150 hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf">
        <Phone className="size-3" aria-hidden /> {d.primary}
      </a>
    </>
  )
}
