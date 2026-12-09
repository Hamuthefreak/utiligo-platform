# Test plan — utiligo.ca redesign

Scope: the four shipped rounds (hero seam, header edge, 16 px reading copy, client-name contrast).
Every check runs against the live site at utiligo.ca and against the built output in this repo.

## Screens

| Screen | 1440 | 390×844 |
| --- | --- | --- |
| `/` hero and client names | yes | yes |
| `/pricing` cards and prices | yes | yes |
| `/faq` answers | yes | yes |
| `/check` free check | yes | yes |
| `/contact` form | yes | yes |
| `/process` sticky steps | yes | — |

## Checks

1. **Errors** — no `pageerror` on any screen.
2. **Layout shift** — cumulative layout shift 0 at load.
3. **Sideways scroll** — `scrollWidth` never exceeds the viewport, 360 to 1920.
4. **Scroll** — Lenis on mouse only; wheel step capped at 140 px; no Lenis on touch.
5. **Sticky panels** — `/process` panels still pin at 120 px with `overflow-x: clip` on html and body.
6. **Reduced motion** — reveals sit at opacity 1 with no transform; pointer light off.
7. **Reduced transparency** — the header turns solid.
8. **Keyboard** — Tab reaches the logo, nav and buttons with a 2 px focus ring.
9. **Scripts off** — each page shows its heading, copy, prices and links.
10. **Accessibility** — one h1 per page, no heading skips, every image has alt, every control has a name, text contrast 4.5:1 (3:1 for large text).
11. **Prices** — 650 $, from 1 900 $, from 1 200 $, 70 $/month unchanged.
12. **Addresses** — 51 routes still build and resolve.

## Not covered here

- Firefox and WebKit (only Chromium was available in this session).
- Lighthouse (the host's JS challenge blocks a headless audit).
- axe-core (the site's CSP blocks the CDN script; checks 10 were done by hand).
