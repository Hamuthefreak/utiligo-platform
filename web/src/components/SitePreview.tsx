import { ArrowRight, Phone } from 'lucide-react'
import { useState } from 'react'

import { images, ui } from '../content'
import { cx } from '../lib/cx'

/*
  Placeholder shown where the template had its product screenshot: a wireframe
  of a small business website with one of the painted scenes as its photo. Not
  a real client site: no made-up names or logos beyond a generic one-word trade.
  The hero uses the browser layout at 1200x720 (scaled by <ScaledFrame>); the
  cards use the phone layout.
*/
export function SitePreview({
  variant = 'browser',
  word = 'Barber',
  kicker = 'Walk-ins and bookings',
  action = 'Book a chair',
  image = images.sampleBarber,
}: {
  variant?: 'browser' | 'phone'
  word?: string
  kicker?: string
  action?: string
  image?: string
}) {
  return variant === 'phone' ? <PhoneSite word={word} kicker={kicker} action={action} image={image} /> : <BrowserSite />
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
        {/* The card shows this picture about 157 px wide, so it gets the small
            file (240 px, ~1.5x) and never the 560 px one. */}
        <img src={image.replace(/\.webp$/, '-sm.webp')} alt={`${word} — ${ui.altPhoneSite}`} width={240} height={192} className="ambient size-full object-cover object-center" loading="lazy" decoding="async" />
      </div>
      <div className="flex shrink-0 flex-col gap-2 px-3 pb-3 pt-2.5">
        <p className="text-[7px] font-semibold uppercase tracking-[0.08em] text-leaf">{kicker}</p>
        <p className="font-display text-[16px] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink">{word}</p>
        <span className="round mt-auto inline-flex h-6 items-center justify-center gap-1 self-start rounded-full bg-lime px-3 font-display text-[8px] font-bold text-ink">
          {action}
          <ArrowRight className="size-2.5" aria-hidden />
        </span>
      </div>
    </div>
  )
}

function BrowserSite() {
  const [picked, setPicked] = useState(0)
  const chosen = ui.mockSection.items[picked]
  return (
    <div className="flex w-[1200px] flex-col rounded-[18px] bg-card text-left text-[13px] text-body">
      {/* Browser chrome */}
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-wash px-4">
        <span className="round size-2.5 rounded-full bg-[#d9dcd6]" aria-hidden />
        <span className="round size-2.5 rounded-full bg-[#d9dcd6]" aria-hidden />
        <span className="round size-2.5 rounded-full bg-[#d9dcd6]" aria-hidden />
        <span className="ml-4 flex h-6 flex-1 items-center rounded-[6px] bg-card px-3 text-[11px] text-faint ring-1 ring-inset ring-line">{ui.mockUrl}</span>
      </div>

      {/* Nav over the painted scene, so the mock still reads at every crop */}
      <div className="relative h-[676px] shrink-0 overflow-hidden">
        <img src={images.heroWork} alt={ui.altWork} width={800} height={455} className="ambient absolute inset-0 size-full object-cover object-[52%_38%]" decoding="async" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[96px] bg-[linear-gradient(180deg,rgb(252_250_244/0.94),rgb(252_250_244/0.6)_58%,transparent)]" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-10 pt-5">
          <span className="flex items-center gap-2 font-display text-[16px] font-extrabold tracking-[-0.04em] text-ink">
            <span className="grid size-6 place-items-center rounded-[7px] bg-lime font-display text-[10px] font-extrabold text-ink">P</span>
            {ui.mockBrand}
          </span>
          <div className="flex items-center gap-5 text-[11.5px] text-ink/70">
            {ui.mockNav.map((n) => (
              <span key={n}>{n}</span>
            ))}
            <span className="round inline-flex h-7 items-center rounded-full bg-night px-3.5 font-display text-[11px] font-semibold text-on-dark">{ui.mockCall}</span>
          </div>
        </div>
        <div className="absolute left-10 top-[70px] max-w-[470px] rounded-[16px] bg-[#fdfbf4]/94 p-5 shadow-[0_20px_44px_-22px_rgb(18_21_17/0.4)] ring-1 ring-white/70 backdrop-blur-sm">
          <p className="inline-flex items-center gap-2 rounded-full bg-lime-soft px-3 py-1 font-display text-[11px] font-semibold text-leaf">
            <span className="round size-1.5 rounded-full bg-lime" aria-hidden />
            {ui.mockBadge}
          </p>
          {/* A picture of a site, not a heading: the mock must not break the page outline. */}
          <p className="mt-1.5 font-display text-[31px] font-bold leading-[1.02] tracking-[-0.045em] text-ink">{ui.mockTitle}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="round inline-flex h-8 items-center gap-1.5 rounded-full bg-lime px-4 font-display text-[11.5px] font-semibold text-ink">
              <Phone className="size-3" aria-hidden /> {ui.mockPrimary}
            </span>
            <span className="round inline-flex h-8 items-center rounded-full bg-card px-4 font-display text-[11.5px] font-semibold text-ink ring-1 ring-inset ring-line-strong">{ui.mockSecondary}</span>
            <span className="round inline-flex items-center gap-1.5 px-1 text-[10.5px] font-medium text-ink/70">
              <span className="round size-1.5 rounded-full bg-leaf" aria-hidden /> {ui.mockMeta}
            </span>
          </div>
        </div>
      </div>

      {/* Below the fold of the frame. Real buttons: a click does its work
          inside the window and nowhere else on the page. */}
      <div className="shrink-0 border-t border-line bg-wash px-10 py-8">
        <p className="font-display text-[20px] font-bold tracking-[-0.04em] text-ink">{ui.mockSection.title}</p>
        <p className="mt-1 text-[12px] text-body">{ui.mockSection.hint}</p>
        <div className="mt-4 flex gap-3">
          {ui.mockSection.items.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={picked === i}
              className={cx(
                'round flex-1 rounded-[12px] border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf',
                picked === i ? 'border-leaf bg-lime-soft' : 'border-line bg-card hover:bg-wash active:bg-wash-2',
              )}
            >
              <span className="block font-display text-[13px] font-semibold text-ink">{s.name}</span>
              <span className="block text-[11.5px] text-body">{s.price}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 inline-flex items-center gap-2 text-[11.5px] font-medium text-ink" aria-live="polite">
          <span className="round size-1.5 rounded-full bg-leaf" aria-hidden />
          {chosen.name} — {chosen.price}
        </p>
      </div>
    </div>
  )
}
