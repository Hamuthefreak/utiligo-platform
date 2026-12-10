# Design system: utiligo.ca

The single source of truth for this site. Values come from `src/styles.css`
(`@theme`) and `src/lib/tokens.ts`. Change the token first, then the page.

## 1. Visual theme

A paper page in a painted meadow. Warm paper carries every screen; one
photograph of a meadow sits under the hero and dissolves into the paper. Near
black type, one lime accent for actions, deep leaf green for accent text.
Density 5, variance 5, motion 6: calm, confident, not playful.

The page must look like a studio that charges real money: large type, calm
spacing, few colours, no decoration that does not earn its place.

## 2. Colour

| Name | Value | Role |
| --- | --- | --- |
| Paper | `#f7f3e9` | Page canvas, never plain white |
| Card | `#fffdf8` | Cards, sheets, raised surfaces |
| Wash | `#f2efe6` | Quiet fills, hover on light controls |
| Line | `#e2ddd0` | Hairlines and separators |
| Ink | `#121511` | Headings and primary text |
| Body | `#2f3530` | Running copy |
| Muted | `#586159` | Second-level copy |
| Faint | `#636c64` | Notes and captions, still 4.5:1 on paper |
| Lime | `#9fe270` | Primary action fill only |
| Leaf | `#3b7a1a` | Accent text, focus ring |
| Leaf deep | `#2a5a12` | Accent text on lime-soft |
| Night | `#141714` | Dark surfaces and the dark button |

Rules:
- One accent per screen. Lime fills actions; leaf colours text and focus.
- Not pure black, not pure white.
- No gradients on text, no neon glow, no coloured shadow.
- Contrast: 4.5:1 for text, 3:1 for large text and focus rings.

## 3. Type

| Role | Face | Size | Leading | Tracking |
| --- | --- | --- | --- | --- |
| Display (h1) | Plus Jakarta Sans 700 | 56 / 44 px | 0.98 | -0.045em |
| Section head (h2) | Plus Jakarta Sans 700 | 40 / 32 px | 1.05 | -0.035em |
| Card head (h3) | Plus Jakarta Sans 600 | 20 px | 1.2 | -0.02em |
| Lede | Inter 400 | 17–18 px | 1.55 | 0 |
| Body, sentences | Inter 400 | 16 px | 1.55 | 0 |
| Labels, prices, meta | Inter 500 | 15 px | 1.4 | 0 |
| Micro label (badge only) | Plus Jakarta Sans 600 | 13 px | 1.2 | 0 |
| Figures | Inter 500, `tabular-nums` | as needed | — | 0 |

Rules:
- Nothing that carries meaning sits below 15 px. 13 px is for badge chips only.
- Sentences are 16 px. Meta lines (eyebrows, prices, captions, form hints,
  footer notes) are 15 px.
- Big type gets negative tracking; body stays at 0.
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Line length: 65 characters at most; the hero lede stops at 480 px.

## 4. Spacing and shape

- Container: 1140 px max, 20 px gutter on phones, 32 px from 640 px up.
  Wider screens get wider gutters, not wider content.
- Section rhythm: 96 px top and bottom, 128 px from 768 px up.
- Card padding: 24 px on phones, 28–32 px from 640 px up.
- Grid gaps: 12, 16, 24, 32 px. No other gap values.
- Radius: pill `9999px` for every button and chip; cards 24 px (16 px small);
  controls 12 px; squircle corners elsewhere (`corner-shape: squircle` where supported).
- Shadow: soft and short. No hard edge, no ring on a button.

## 5. Components

**Buttons** — always a pill, never a hard edge. Radius `9999px`, border `0`.
Lime fill for the primary action, night for the dark one, `bg-wash` for the
quiet one. Hover lifts the shadow; press scales to 0.97; focus shows a 2 px
leaf ring with a 2 px offset. Height 40 px (36 px small), 44 px on touch.

**Cards** — `#fffdf8`, 24 px radius, 1 px `line` border, soft shadow. A card
sits inside a card only for the pricing table. Hover adds a faint light and a
1 px lime ring, on mouse only.

**Inputs** — label above, hint below, error below the field. 44 px tap height,
12 px radius, leaf focus ring.

**Header** — blurred paper bar, no dividing line: the page fades under it.
Solid when the reader asks for less transparency.

## 6. Motion

- Scroll: Lenis 1.3.19, mouse and trackpad only, 0.95 s, easing `1-(1-t)^4`,
  wheel step capped at 140 px. Touch keeps the browser's own scroll.
- Reveal: opacity and 16 px rise, 0.55 s spring, 80 ms stagger, once per element.
- Sticky panels: pin at 120 px, only when the viewport is 700 px tall or more.
- Hover: 200 ms on colour and shadow. Press: 100–160 ms scale.
- Only `transform` and `opacity` animate. No `transition: all`.
- Pointer light and hover effects run under `(hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion: reduce` removes travel and the pointer light; content
  stays at full opacity.
- Content must be visible with scripts off.

## 7. Banned here

- No hard edge on a button, no outline ring as the resting state.
- No second accent colour, no gradient text, no glow as an affordance.
- No invented numbers, clients, ratings or claims. Real figures only.
- No emoji as icons, no hand-drawn browser windows outside the real demo preview.
- No Inter in a display role, no serif anywhere.
- No centred hero with a stock second button: the two actions differ in weight.

## 8. Where this differs from google-labs-code/taste-design

Recorded so the next person does not re-litigate it:

| The skill says | This site | Why |
| --- | --- | --- |
| Ban Inter | Inter is the body face | The owner's font set is fixed |
| No centred hero above variance 4 | The hero is centred | The owner's layout is fixed |
| No three equal cards | Pricing shows three plans | The three prices are the content |
| Perpetual micro-motion on every active component | Motion only where it explains something | Constant motion fights reading and reduced motion |
| Spring `stiffness 100, damping 20` | CSS spring curves, 0.55 s reveal | No motion library on the site |

Applied from the skill: one accent, no pure black, no neon, 65-character
measure, 44 px tap targets, `min-h-dvh`, no 3-column feature row outside the
pricing table, DESIGN.md as the single source of truth.
