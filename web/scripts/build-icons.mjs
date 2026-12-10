/*
  Builds the icon set from one hand-drawn path.

  The mark is a bold U: the first letter of "utiligo.", drawn on a 32 grid with
  straight arms 8 wide, a counter 8 wide and a half-circle bottom. One solid
  shape, one flat colour, no inner detail, so it still reads at 16 px.

  Run: node scripts/build-icons.mjs
*/
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const pub = join(here, '..', 'public')
const share = join(here, '..', '..', 'share')

const INK = '#121511'
const LIME = '#b6e13b'
const PAPER = '#f7f3e9'

/* The mark, on a 32 grid. x 4..28, y 3.5..28.5. */
const U = 'M4 3.5h8v13a4 4 0 0 0 8 0V3.5h8v13a12 12 0 0 1-24 0Z'

/* The tab icon: the U alone, ink on a light strip and lime on a dark one, so
   it is visible on both. One shape, one colour per scheme. */
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <style>
    path { fill: ${INK} }
    @media (prefers-color-scheme: dark) { path { fill: ${LIME} } }
  </style>
  <path d="${U}"/>
</svg>
`

/* An app icon: the same U, lime, on an ink tile. `scale` sets how much of the
   tile the U takes: 13 for the normal icons, 10 for the maskable one, which
   must stay inside the central 80% circle. */
function tile(scale) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${INK}"/>
  <g transform="translate(256 256) scale(${scale}) translate(-16 -16)">
    <path fill="${LIME}" d="${U}"/>
  </g>
</svg>
`
}

/* An ICO file holding PNG images. Old browsers read the first entry. */
function ico(pngs) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  const dir = Buffer.alloc(16 * pngs.length)
  let offset = 6 + dir.length
  pngs.forEach(({ size, data }, i) => {
    const o = i * 16
    dir.writeUInt8(size >= 256 ? 0 : size, o)
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1)
    dir.writeUInt8(0, o + 2)
    dir.writeUInt8(0, o + 3)
    dir.writeUInt16LE(1, o + 4)
    dir.writeUInt16LE(32, o + 6)
    dir.writeUInt32LE(data.length, o + 8)
    dir.writeUInt32LE(offset, o + 12)
    offset += data.length
  })
  return Buffer.concat([header, dir, ...pngs.map((p) => p.data)])
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()

writeFileSync(join(pub, 'favicon.svg'), faviconSvg)

const icoPngs = []
for (const size of [16, 32, 48]) icoPngs.push({ size, data: await png(faviconSvg, size) })
writeFileSync(join(pub, 'favicon.ico'), ico(icoPngs))

const app = tile(13)
for (const size of [180, 192, 512]) {
  writeFileSync(join(pub, `icon-${size}.png`), await png(app, size))
}
writeFileSync(join(pub, 'icon-maskable-512.png'), await png(tile(10), 512))

/* The sheet: the tab icon at five sizes on a light strip and a dark one, then
   the maskable icon inside a circle and inside a squircle. The dark strip uses
   the dark fill, because a rasteriser does not apply the SVG's media query. */
const faviconDark = faviconSvg.replace(`path { fill: ${INK} }`, `path { fill: ${LIME} }`)
const W = 1240
const H = 1520
const layers = []
const panel = async (w, h, bg) => ({ input: { create: { width: w, height: h, channels: 4, background: bg } } })

const LIGHT_STRIP = { r: 222, g: 225, b: 230, alpha: 1 }
const LIGHT_TAB = { r: 247, g: 243, b: 233, alpha: 1 }
const DARK_STRIP = { r: 32, g: 33, b: 36, alpha: 1 }
const DARK_TAB = { r: 53, g: 54, b: 58, alpha: 1 }

for (const [row, strip, tab, art] of [[0, LIGHT_STRIP, LIGHT_TAB, faviconSvg], [1, DARK_STRIP, DARK_TAB, faviconDark]]) {
  const y = 24 + row * 580
  layers.push({ ...(await panel(W - 48, 556, strip)), left: 24, top: y })
  /* A tab with the icon at 16, 32 and 48, the way a browser draws it. */
  let x = 48
  for (const size of [16, 32, 48]) {
    const tabW = 150 + size
    layers.push({ ...(await panel(tabW, 44, tab)), left: x, top: y + 20 })
    layers.push({ input: await png(art, size), left: x + 14, top: y + 20 + (44 - size) / 2 })
    x += tabW + 10
  }
  /* The same art at 180 and 512, on the strip colour. */
  layers.push({ input: await png(art, 180), left: 500, top: y + 110 })
  layers.push({ input: await png(art, 512), left: 700, top: y + 20 })
}

/* Maskable: a circle and a squircle over the 512 icon. */
const maskY = 1200
layers.push({ ...(await panel(W - 48, 296, { r: 120, g: 124, b: 120, alpha: 1 })), left: 24, top: maskY })
const mask = await png(tile(10), 512)
const circle = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><circle cx="256" cy="256" r="256" fill="#fff"/></svg>`,
)
const squircle = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="150" ry="150" fill="#fff"/></svg>`,
)
const cut = async (maskSvg) => {
  const m = await sharp(maskSvg).resize(200, 200).toBuffer()
  return sharp(mask).resize(200, 200).composite([{ input: m, blend: 'dest-in' }]).png().toBuffer()
}
layers.push({ input: await cut(circle), left: 80, top: maskY + 48 })
layers.push({ input: await cut(squircle), left: 320, top: maskY + 48 })

await sharp({ create: { width: W, height: H, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
  .composite(layers)
  .png()
  .toFile(join(share, 'icon-preview.png'))

console.log('favicon.svg, favicon.ico, icon-180, icon-192, icon-512, icon-maskable-512, share/icon-preview.png')
