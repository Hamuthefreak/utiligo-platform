/* Compress the generated pictures to WebP, 1200 px wide, under 80 KB each. */
import sharp from 'sharp'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const src = '/tmp/gen'
const out = '/workspace/chats/aeeb77384f8c55235e3cd023/repo-utiligo-platform/web/public/pictures'

for (const f of readdirSync(src).filter((f) => f.endsWith('.jpg'))) {
  const name = f.replace('.jpg', '')
  let quality = 74
  let buf
  for (let i = 0; i < 6; i++) {
    buf = await sharp(join(src, f)).resize({ width: 1200, withoutEnlargement: true }).webp({ quality, effort: 6 }).toBuffer()
    if (buf.length <= 78 * 1024) break
    quality -= 6
  }
  const dest = join(out, `${name}.webp`)
  const { writeFileSync } = await import('node:fs')
  writeFileSync(dest, buf)
  console.log(name, Math.round(buf.length / 1024) + ' KB', 'q' + quality, statSync(dest).size)
}
