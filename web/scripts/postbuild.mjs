// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
// Then writes precache.json: the list of hashed JS and CSS files the service
// worker saves on the first visit, so the second visit works with no signal.
import { readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

const dist = new URL('../dist', import.meta.url).pathname
clean(dist)

try {
  const assetsDir = join(dist, 'client', 'assets')
  const files = readdirSync(assetsDir).filter((f) => /\.(js|css)$/.test(f))
  writeFileSync(join(dist, 'client', 'precache.json'), JSON.stringify(files.map((f) => `/assets/${f}`)))
} catch {
  /* no client build: nothing to list */
}
