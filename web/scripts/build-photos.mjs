/*
  Grades the fourteen demo photographs into the seven demo palettes and writes
  the WebP files the demo pages load.

  Source: web/scripts/photos-src/<slug>-hero.jpg and <slug>-detail.jpg, the
  photographs as they came out of the camera (or the generator). They are kept
  in the repo so this step can be run again; they are not deployed.

  Output:
    web/public/demos/<slug>/hero.webp        1400 x 875  (16:10, the hero box)
    web/public/demos/<slug>/hero-700.webp     700 x 438  (the same, for a phone)
    web/public/demos/<slug>/detail.webp      1400 x 1050 (4:3, the detail box)

  The grade: a little less saturation, a warm wash of the demo's own paper
  mixed with its accent, and a slight lift in the shadows. The wash is a
  soft-light blend, so the picture keeps its own light and shade: it is a
  photograph with the demo's colour in it, not a duotone.

  Run: node scripts/build-photos.mjs
*/
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const here = dirname(fileURLToPath(import.meta.url))
const src = join(here, 'photos-src')
const pub = join(here, '..', 'public')

/* Each demo's paper and accent, copied from demo.css. Change them together. */
const palette = {
  plumber: { paper: '#f4f6f7', accent: '#2f6f9e' },
  barber: { paper: '#f6efe3', accent: '#7c2f2a' },
  dental: { paper: '#f5faf8', accent: '#2f7f74' },
  shop: { paper: '#fbf3e6', accent: '#c8452c' },
  contractor: { paper: '#f2f1ec', accent: '#e0a516' },
  salon: { paper: '#faf5f1', accent: '#a86b6f' },
  resto: { paper: '#fbf4e8', accent: '#b4552c' },
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))

const HERO = { w: 1400, h: 875 }
const DETAIL = { w: 1400, h: 1050 }
const CARD = { w: 640, h: 400 }
const HERO_SM = { w: 700, h: 438 }

/* Encode at the best quality that still fits the weight budget. */
async function encode(pipeline, budget) {
  let q = 80
  let buf
  for (; q >= 52; q -= 4) {
    buf = await pipeline.clone().webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer()
    if (buf.length <= budget) break
  }
  return { buf, q }
}

async function grade(file, size, pal, budget) {
  const wash = mix(hex(pal.paper), hex(pal.accent), 0.16)
  const base = sharp(file)
    .resize(size.w, size.h, { fit: 'cover', position: 'attention' })
    .modulate({ saturation: 0.84, brightness: 1.02 })
    .linear(1.03, -4)

  const washed = base.clone().composite([
    {
      input: {
        create: {
          width: size.w,
          height: size.h,
          channels: 4,
          background: { r: wash[0], g: wash[1], b: wash[2], alpha: 0.5 },
        },
      },
      blend: 'soft-light',
    },
  ])

  const { buf, q } = await encode(washed, budget)
  return { buf, q }
}

mkdirSync(join(pub, 'pictures'), { recursive: true })

const rows = []
let total = 0
for (const slug of Object.keys(palette)) {
  const pal = palette[slug]
  const heroFile = join(src, `${slug}-hero.jpg`)
  const detailFile = join(src, `${slug}-detail.jpg`)

  const hero = await grade(heroFile, HERO, pal, 92 * 1024)
  mkdirSync(join(pub, 'demos', slug), { recursive: true })
  writeFileSync(join(pub, 'demos', slug, 'hero.webp'), hero.buf)

  /* The same picture at 700 px for a phone: half the bytes, same grade. */
  const heroSm = await grade(heroFile, HERO_SM, pal, 34 * 1024)
  writeFileSync(join(pub, 'demos', slug, 'hero-700.webp'), heroSm.buf)

  const detail = await grade(detailFile, DETAIL, pal, 92 * 1024)
  writeFileSync(join(pub, 'demos', slug, 'detail.webp'), detail.buf)

  /* The work page shows the same picture in a card, so it gets a small copy
     instead of the 1400 px hero. */
  const card = await grade(heroFile, CARD, pal, 30 * 1024)
  writeFileSync(join(pub, 'demos', slug, 'card.webp'), card.buf)

  total += hero.buf.length + heroSm.buf.length + detail.buf.length + card.buf.length
  rows.push(`${slug.padEnd(11)} hero ${(hero.buf.length / 1024).toFixed(0)} KB + ${(heroSm.buf.length / 1024).toFixed(0)} KB phone q${hero.q}   detail ${(detail.buf.length / 1024).toFixed(0)} KB q${detail.q}   card ${(card.buf.length / 1024).toFixed(0)} KB`)
}

/* A sheet to look at: each demo's hero and detail, side by side. */
const W = 380
const H = 238
const tiles = []
let i = 0
for (const slug of Object.keys(palette)) {
  for (const f of [join(pub, 'demos', slug, 'hero.webp'), join(pub, 'demos', slug, 'detail.webp')]) {
    tiles.push({ input: await sharp(f).resize(W, H, { fit: 'cover' }).toBuffer(), left: (i % 4) * W, top: Math.floor(i / 4) * H })
    i++
  }
}
await sharp({ create: { width: W * 4, height: H * Math.ceil(i / 4), channels: 3, background: '#1b1b1b' } })
  .composite(tiles)
  .jpeg({ quality: 86 })
  .toFile(join(here, '..', '..', 'share', 'demo-photos.jpg'))

console.log(rows.join('\n'))
console.log(`total ${(total / 1024).toFixed(0)} KB`)
