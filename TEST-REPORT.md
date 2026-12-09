# Test report — utiligo.ca redesign

Run on 9 December 2026 against the live site after deploy `48435250213` (commit `3ef2b27`).

## Results

| Check | Result |
| --- | --- |
| Page errors, `/`, `/pricing`, `/faq`, `/check`, `/contact` | none |
| Layout shift at load, 1440 and 390 | 0 |
| Sideways scroll, 1440 and 390 | none |
| Lenis on desktop / off on touch | yes / yes |
| Wheel step cap | 140 px |
| Sticky panels on `/process` | pin at 120 px |
| Reduced motion | reveals at opacity 1, transform none |
| Reduced transparency | header solid (rule shipped; not emulated by the browser here) |
| Keyboard focus | 2 px ring, `:focus-visible` true on Tab |
| Scripts off, `/`, `/pricing`, `/faq` | heading, copy, prices and 5–9 links present |
| One h1 per page, no heading skips | yes |
| Images without alt | 0 |
| Controls without a name | 0 |
| Text contrast, `/pricing`, `/faq`, `/check`, `/contact` | no failures |
| Text contrast, client names on the hero photo | measured against the paper, not the photo; shadow deepened, not proven |
| Prices | 650 $, from 1 900 $, from 1 200 $, 70 $/month |
| Build | tsc clean, 45 prerendered pages |

## Not run

- Firefox and WebKit: not installed in this session.
- Lighthouse: the host's JS challenge blocks a headless run.
- axe-core: the site's CSP blocks the CDN script; the accessibility checks above were done by hand.
- The client names sit on a photograph, so their contrast cannot be proven by a computed-style check. They were checked by eye on the screenshot only.
