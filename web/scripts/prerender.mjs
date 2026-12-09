// Writes one real HTML file per route, so the site works on a host without the
// Worker. The tags and the no-JS block come from src/lib/seo.ts — the same
// source the Worker reads — so the two hosts cannot say different things.
//
// The entry is TypeScript, so it is bundled first with the Vite that is
// already in node_modules; no extra package is needed.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

async function loadEntry(webDir) {
  const { build } = await import('vite')
  const outDir = join(webDir, 'node_modules', '.prerender')
  await build({
    configFile: false,
    root: webDir,
    logLevel: 'warn',
    build: {
      ssr: 'scripts/prerender-entry.ts',
      outDir,
      emptyOutDir: true,
      minify: false,
      target: 'node20',
      rollupOptions: { output: { format: 'es', entryFileNames: 'entry.mjs' } },
    },
    ssr: { target: 'node', noExternal: true },
  })
  const mod = await import(pathToFileURL(join(outDir, 'entry.mjs')).href)
  return { mod, outDir }
}

export async function prerender(webDir, clientDir) {
  const template = readFileSync(join(clientDir, 'index.html'), 'utf8')
  const { mod, outDir } = await loadEntry(webDir)

  let count = 0
  for (const { path, html } of mod.render(template)) {
    const file = path === '/' ? join(clientDir, 'index.html') : join(clientDir, path.slice(1), 'index.html')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    count += 1
  }

  writeFileSync(join(clientDir, '404.html'), mod.render404(template))
  count += 1

  // The Worker host uses this and fills the same markers itself. Apache never
  // links to it; robots.txt keeps it out of the index.
  writeFileSync(join(clientDir, 'shell.html'), template)

  // The host's rule for a clean demo address wants demos/<name>.html. Keep the
  // folder too: the Worker and a trailing-slash address still find it.
  const demosDir = join(clientDir, 'demos')
  if (existsSync(demosDir)) {
    for (const name of readdirSync(demosDir)) {
      const src = join(demosDir, name, 'index.html')
      if (existsSync(src)) copyFileSync(src, join(demosDir, `${name}.html`))
    }
  }

  rmSync(outDir, { recursive: true, force: true })
  return count
}
