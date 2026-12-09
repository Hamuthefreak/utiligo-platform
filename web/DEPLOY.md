# Build `web/` for utiligo.ca

This folder is the source of the agency site. The workflow builds it and sends
the result to the web root of utiligo.ca. Nothing here is published as source.

## The three facts the workflow needs

| What | Value |
| --- | --- |
| Build command | `npm ci && npm run build` |
| Run it in | `web/` |
| Node version | 24 (any `>=22.12.0`; Node 20 is not enough) |
| Static output | `web/dist/client` |
| Worker output | `web/dist/product_analytics/index.js` |

Upload the **contents** of `web/dist/client` to the web root, not the folder:
`index.html` must sit at `/index.html`. Do not upload `web/` itself.

The build needs no secrets, no env vars and no network after `npm ci`.
`npm ci` takes the versions from `package-lock.json`, so do not run
`npm install`.

## What the build makes

- `vite build` runs the React app, the Tailwind styles, the Cloudflare Worker
  and the 7 demo sites (plain HTML in `public/demos/`).
- `scripts/postbuild.mjs` then removes hidden files and source maps from
  `dist/`, and writes `dist/client/precache.json` — the list of hashed JS and
  CSS files that `sw.js` saves for the offline visit.

## Two outputs, two hosts

`web/dist/client` is the plain static site: HTML shell, hashed assets, images,
fonts, share cards, demos, `sw.js`, `sitemap.xml`, `robots.txt`.

`web/dist/product_analytics/index.js` is the Cloudflare Worker. It writes the
per-page title, share tags, JSON-LD and the no-JS page at request time. Apache
on InfinityFree cannot run it. So on utiligo.ca every unknown path has to be
answered with `/index.html`, or the app loads only on `/` and the demos.

A one-line rewrite is enough, and it is the `.htaccess` owner's call, not this
folder's:

```apache
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

Keep the demo rule above it, so `/demos/...` still serves the files it has.

## Check a build by hand

```sh
cd web
npm ci
npm run build
ls dist/client/index.html dist/product_analytics/index.js
```

To look at the result, serve `web/dist/client` with any static server: `/` works
because `index.html` is the shell. The worker pages and the no-JS pages need
`wrangler dev` (from `web/`), which needs the `*.workers.dev` runtime.
