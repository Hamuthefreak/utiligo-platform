import { Suspense, useEffect, useRef, useState } from 'react'

import { Button } from '../components/Button'
import { LazySitePreview } from '../components/LazySitePreview'
import { Reveal } from '../components/Reveal'
import { ScaledFrame } from '../components/ScaledFrame'
import { clients, hero, images, ui } from '../content'
import { useNarrow } from '../lib/useNarrow'

/*
  The demo window is its own small chunk. It mounts just after the first paint
  (the frame is already on screen, so the observer fires at once), which keeps
  it out of the bundle that blocks the first paint.
*/

/*
  The hero from the reference: headline over a painted sky, and the live
  product mock standing in the meadow with the near hills in front of it.
  A phone has no room for that collage, so there the same painting is a plain
  band under the window: sky, hills, then the paper. It sits in the page flow,
  so it scrolls like every other block and can never sit on the window.
  The scene is one illustration drawn twice: the full image behind the mock
  and a cut-out of its foreground hills (same pixels, transparent sky) on
  top, both sized and placed identically so they line up at any width.
  CSS variables keep the hill line ~31% down the mock:
    --mock-w   mock width          --scene-w  illustration width
    --ridge    where the hills cut the mock, from its top edge

  The window is real: its controls take clicks, and its links change the view
  inside the frame. It never scrolls itself, so the wheel and the finger over
  it always move the page. The hill band in front of it and the fade below it
  pass clicks through, so nothing hides the window.
*/
const RIDGE_AT = 612 / 1536 // ridge height in the illustration, as a fraction of its width

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const [showMock, setShowMock] = useState(false)
  /* On a phone the 1200 px frame would scale to ~30%, so the demo is drawn
     once at phone size, at 100%, and stays tappable. */
  const narrow = useNarrow()
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShowMock(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative overflow-hidden bg-[linear-gradient(180deg,var(--color-sky)_0%,var(--color-sky)_calc(100%-300px),transparent_100%)] [container-type:inline-size]"
      style={{
        ['--mock-w' as string]: 'min(842px, 100cqw - 40px)',
        ['--scene-w' as string]: 'max(100cqw, 1100px)',
        /* On a phone the demo is a tall frame, so the hill line sits lower to
           leave the top of it clear. */
        ['--ridge' as string]: narrow ? '300px' : 'max(var(--mock-w) * 0.52, 150px)',
      }}
    >
      {/* Copy */}
      <div className="hero-copy relative z-10 mx-auto flex max-w-[1140px] flex-col items-center px-5 pt-[112px] text-center sm:px-8 sm:pt-[118px]">
        <h1
          id="hero-title"
          className="text-balance font-display text-[40px] font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[48px] sm:leading-[0.99] sm:tracking-[-0.036em] lg:text-[56px]"
        >
          {/* Each line rises inside its own mask, 60 ms apart. */}
          {hero.title.map((l, i) => (
            <span key={l} className="hero-line" style={{ ['--i' as string]: String(i) }}>
              <span>{l}</span>
            </span>
          ))}
        </h1>
        <p
          className="rise-in mt-4 max-w-[480px] text-[16px] leading-[1.55] text-body"
          style={{ ['--rise' as string]: '12px', ['--rise-delay' as string]: '0.12s' }}
        >
          {hero.lede}
        </p>
        <div className="rise-in mt-6 flex flex-wrap justify-center gap-2.5" style={{ ['--rise' as string]: '10px', ['--rise-delay' as string]: '0.24s' }}>
          <Button href={hero.primary.href} size="sm" arrow className="sm:px-3.5">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} size="sm" variant="dark">
            {hero.secondary.label}
          </Button>
        </div>
        {/*
          The three prices, on the first screen. A buyer on a phone should not
          have to scroll to learn what the site costs. The words are the ones
          already written for the prices page.
        */}
        <ul
          className="hero-prices rise-in mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[14.5px] font-semibold text-body"
          style={{ ['--rise' as string]: '8px', ['--rise-delay' as string]: '0.24s' }}
        >
          {hero.priceItems.map((item) => (
            <li key={item} className="whitespace-nowrap">
              <a href={hero.priceHref} className="inline-flex min-h-[28px] items-center rounded underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-leaf">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Stage: the mock, the meadow around it and the logo row */}
      {/* The stage carries 170 px of extra height below the hills: that is the
          room the meadow needs to pass into the section under it, instead of
          stopping on a straight line. */}
      <div className="hero-stage relative mt-12">
        <img
          src={images.hero}
          srcSet={`${images.heroSmall} 1280w, ${images.hero} 1536w`}
          sizes="100vw"
          alt=""
          aria-hidden
          width={1536}
          height={1024}
          className="hero-meadow pointer-events-none absolute left-1/2 z-0 max-w-none -translate-x-1/2 select-none"
          style={{ width: 'var(--scene-w)', top: `calc(var(--ridge) - var(--scene-w) * ${RIDGE_AT})` }}
          fetchPriority="high"
          decoding="async"
        />
        {/* Soften the painted sky toward the reference's pale haze */}
        <div
          aria-hidden
          className="hero-haze pointer-events-none absolute inset-x-0 z-0"
          style={{ top: `calc(var(--ridge) - var(--scene-w) * ${RIDGE_AT} - 2px)`, height: `calc(var(--scene-w) * ${RIDGE_AT})`, background: 'linear-gradient(to bottom, var(--color-sky), color-mix(in oklab, var(--color-sky) 50%, transparent) 22%, color-mix(in oklab, var(--color-paper) 16%, transparent) 75%, transparent)' }}
        />

        <div ref={stage} className="hero-mock relative z-10 mx-auto" style={{ width: narrow ? '100%' : 'var(--mock-w)' }}>
          {/* The shadow is its own layer, so it can fade in without repainting the window. */}
          <div
            aria-hidden
            className="mock-shadow pointer-events-none absolute inset-x-8 -bottom-8 top-12 -z-10 rounded-[28px] shadow-[0_44px_90px_-24px_rgb(18_30_8/0.5)]"
          />
          <div className={'mock-in ' + (narrow ? '' : 'rounded-[14px] shadow-mock ring-1 ring-black/5')}>
            {narrow ? (
              <div className="px-1 pb-2">
                {showMock ? (
                  <Suspense fallback={<div className="mx-auto h-[560px] w-[340px] rounded-[28px] border-[5px] border-night bg-card" />}>
                    <LazySitePreview />
                  </Suspense>
                ) : (
                  <div className="mx-auto h-[560px] w-[340px] rounded-[28px] border-[5px] border-night bg-card" />
                )}
              </div>
            ) : (
              <ScaledFrame width={1200} height={720} label="The Plomberie Bélanger demo site in a browser window" interactiveFrom={0}>
                <div className="flex h-[720px] w-[1200px] flex-col overflow-hidden rounded-[18px] bg-card">
                  <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-wash px-4">
                    <span className="round size-2.5 rounded-full bg-line-strong" aria-hidden />
                    <span className="round size-2.5 rounded-full bg-line-strong" aria-hidden />
                    <span className="round size-2.5 rounded-full bg-line-strong" aria-hidden />
                    <span className="ml-4 flex h-6 flex-1 items-center rounded-[6px] bg-card px-3 text-[11px] text-faint ring-1 ring-inset ring-line">utiligo.ca/demos/plumber</span>
                  </div>
                  {/* A real page, not a mock: the Plomberie Bélanger demo, captured at 2x. */}
                  {/* A phone swaps this frame for the live demo, so it never
                      needs the 1684 px capture: the media source keeps it out
                      of the phone's download. */}
                  <picture>
                    <source media="(max-width: 700px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
                    <img
                      src="/demos/plumber/hero-shot-1684.webp"
                      srcSet="/demos/plumber/hero-shot-842.webp 842w, /demos/plumber/hero-shot-1684.webp 1684w"
                      sizes="842px"
                      width={1684}
                      height={948}
                      alt="The Plomberie Bélanger demo site: a plumber in Villeray, with prices, hours and a call button."
                      className="mock-page block w-full"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
              </ScaledFrame>
            )}
          </div>
        </div>

        {/*
          The meadow as its own block, under the window and in the flow.
          It is drawn only under 1024 px; a wide screen keeps the collage
          above, which uses the same picture as a layer.
        */}
        <div className="hero-hill-band">
          <img
            src={images.hero}
            srcSet={`${images.heroSmall} 1280w, ${images.hero} 1536w`}
            sizes="100vw"
            alt=""
            aria-hidden
            width={1536}
            height={1024}
            className="hero-hill-band-img select-none"
            loading="lazy"
            decoding="async"
          />
          {/* The flat sky is laid over the top of the picture, so the picture's
              own sky and the page's sky meet without a line. */}
          <div aria-hidden className="hero-hill-band-sky" />
          {/* The grass ends in the paper, never on a straight green edge. */}
          <div aria-hidden className="hero-hill-band-paper" />
        </div>

        <img
          src={images.heroFront}
          srcSet={`${images.heroFrontSmall} 1280w, ${images.heroFront} 1536w`}
          sizes="100vw"
          alt=""
          aria-hidden
          width={1536}
          height={1024}
          className="hero-meadow hero-front pointer-events-none absolute left-1/2 z-20 max-w-none -translate-x-1/2 select-none"
          style={{ width: 'var(--scene-w)', top: `calc(var(--ridge) - var(--scene-w) * ${RIDGE_AT})` }}
          fetchPriority="low"
          decoding="async"
        />
        {/* A soft band under the words. It fades at both ends: a band that ends
            on a solid stop draws the straight line it was meant to hide. */}
        <div aria-hidden className="hero-fade-words pointer-events-none absolute inset-x-0 bottom-[80px] z-20 h-[260px] bg-[linear-gradient(to_bottom,rgb(26_48_10/0)_0%,rgb(26_48_10/0.5)_34%,rgb(26_48_10/0.62)_62%,rgb(26_48_10/0.24)_86%,rgb(26_48_10/0)_100%)]" />
        {/*
          The meadow passes into the paper, and this is the only thing that
          does it. One ramp, from clear at the top to the section's own colour,
          then solid paper to the very bottom of the box. It used to fade back
          to clear at the last stop, and on a wide screen the picture is taller
          than the stage: the cut edge of the grass showed through that clear
          tail as a bright strip. Solid at the bottom means the picture and the
          page end in the same colour, so there is nothing to see.
        */}
        <div
          aria-hidden
          className="hero-fade-paper pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[300px] bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-paper)_0%,transparent)_0%,color-mix(in_oklab,var(--color-paper)_50%,transparent)_20%,var(--color-paper)_75%,var(--color-paper)_100%)]"
        />

        {/* Logos on the grass */}
        {/* A soft wash of dark behind the trade names: the grass behind them is
            bright, and white type on it is hard to read without it. It fades at
            both ends, so it has no edge of its own. */}
        <div className="hero-clients pointer-events-none absolute inset-x-0 bottom-[80px] z-40 bg-[linear-gradient(to_bottom,rgb(18_21_17/0)_0%,rgb(18_21_17/0.42)_32%,rgb(18_21_17/0.5)_72%,rgb(18_21_17/0)_100%)] px-5 pb-24 text-center sm:pb-28">
          <Reveal delay={0.5}>
            <p className="text-[15px] font-medium text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.6)]">{hero.clientsLabel}</p>
            <ul className="mx-auto mt-4 flex max-w-[820px] flex-wrap items-center justify-center gap-x-10 sm:gap-x-14 gap-y-3 text-white [text-shadow:0_1px_14px_rgb(0_0_0/0.55),0_1px_3px_rgb(0_0_0/0.35)]" aria-label={ui.clientsNav}>
              {clients.map((l) => (
                <li key={l.name} className={logoClass[l.style]}>
                  {l.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const logoClass: Record<(typeof clients)[number]['style'], string> = {
  'italic-serif': "font-['Georgia',serif] text-[24px] font-bold italic tracking-[-0.03em]",
  light: 'font-sans text-[25px] font-normal tracking-[-0.04em]',
  heavy: 'font-display text-[25px] font-extrabold tracking-[-0.06em]',
  regular: 'font-display text-[24px] font-medium tracking-[-0.02em]',
  bold: 'font-sans text-[24px] font-semibold tracking-[-0.035em]',
}
