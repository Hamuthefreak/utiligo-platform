import { Button } from '../components/Button'
import { getLang, images, ui } from '../content'
import { useLocation } from '../lib/router'

/*
  One plain thing, and one way back.

  The page used to offer three buttons, a code chip with the broken address and
  the whole menu, on a photograph. That is a lot to read when you only want the
  home page. It says what happened, then it gives one button. The same page is
  drawn for a French address and an English one, so both look the same.
*/
export function NotFound() {
  const { path } = useLocation()
  const home = getLang() === 'fr' ? '/fr' : '/'

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-40 pt-32" aria-labelledby="nf-h">
      <img src={images.loneTree} alt={ui.altTree} width={1200} height={800} className="nf-photo absolute inset-0 -z-10 size-full object-cover object-[30%_60%]" decoding="async" />
      {/*
        The photo hands over to the page under it, with no straight edge. The
        last stop is solid paper, not clear: a clear tail let the cut edge of
        the photo show as a one-pixel line at the bottom of the page.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[300px] bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-paper)_0%,transparent)_0%,color-mix(in_oklab,var(--color-paper)_50%,transparent)_20%,var(--color-paper)_45%,var(--color-paper)_100%)]"
      />
      <div className="mx-auto w-full max-w-[1140px] sm:px-3">
        {/* On a phone the tree is behind the words, so the words sit on a paper card.
            Paper on paper, like every other block on the site. */}
        <div className="max-w-[460px] max-md:rounded-[28px] max-md:border max-md:border-line max-md:bg-paper/92 max-md:p-6 max-md:shadow-card max-md:backdrop-blur-sm">
          <p className="font-display text-[15px] font-semibold text-leaf">{ui.nfEyebrow}</p>
          <h1 id="nf-h" className="mt-3 font-display text-[44px] font-bold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[60px]">
            {ui.nfTitle}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-body">
            {ui.nfBody} <code className="rounded-[6px] bg-card/80 py-0.5 pl-1.5 pr-1 font-mono text-[15px] text-ink">{path}</code>. {ui.nfBody2}
          </p>
          <div className="mt-7">
            <Button href={home} arrow>
              {ui.backHome}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
