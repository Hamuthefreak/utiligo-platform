// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
// Then writes one real HTML file per route, so the site also works on a host
// without the Worker. Then writes precache.json: the list of hashed JS and CSS
// files the service worker saves on the first visit, so the second visit works
// with no signal.
import { readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { prerender } from './prerender.mjs'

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

const webDir = new URL('..', import.meta.url).pathname
const dist = join(webDir, 'dist')
const client = join(dist, 'client')
clean(dist)

try {
  const pages = await prerender(webDir, client)
  console.log(`prerender: ${pages} HTML files`)
} catch (error) {
  // Without the route files the site still loads on the Worker host, so this
  // is a warning, not a failed build.
  console.warn('prerender failed:', error)
}

try {
  const assetsDir = join(client, 'assets')
  const files = readdirSync(assetsDir).filter((f) => /\.(js|css)$/.test(f))
  writeFileSync(join(client, 'precache.json'), JSON.stringify(files.map((f) => `/assets/${f}`)))
} catch {
  /* no client build: nothing to list */
}
