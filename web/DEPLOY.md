# Build `web/` for utiligo.ca

This folder is the source of the agency site. The workflow builds it and sends
the result to the web root of utiligo.ca. Nothing here is published as source.

## The facts the workflow needs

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

## Clean addresses: one folder per page, with `index.html`

`npm run build` writes a real file for every page:

```
index.html                      /
pricing/index.html              /pricing
fr/index.html                   /fr
fr/tarifs/index.html            /fr/tarifs
guides/index.html               /guides
guides/google-maps-for-local-business/index.html
404.html                        the not-found document
demos/barber.html               /demos/barber (copy of demos/barber/index.html)
```

Each file carries its own `<title>`, description, canonical, `hreflang` pair,
`og:image`, `og:url`, the JSON-LD and the no-JS page. The values come from
`src/lib/seo.ts` and `src/lib/plain.ts` — the same two modules the Worker
imports — so the two hosts cannot drift. The demo pages keep their own head,
written in `public/demos/*/index.html`.

## The Apache rules

Two rules, plus the demo rule that is already there. Put this block where the
"build's inner pages" allow list is now, and delete that allow list and the
"No folder is browsable" rule: the block below does both jobs.

```apache
  # A clean address serves the page file the build wrote, with no redirect, so
  # /pricing stays /pricing and matches its canonical.
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteCond %{REQUEST_FILENAME}/index.html -f
  RewriteRule ^(.+[^/])$ /$1/index.html [L]

  # No file and no page: the 404 document, with a real 404 status. This also
  # keeps every folder that has no index.html from being listed.
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME}/index.html !-f
  RewriteRule ^ - [R=404,L]
```

Order matters in the existing file:

1. the demo rule `^demos/([a-z0-9-]+)/?$ demos/$1.html` stays above this
   block, so a demo is its own document and not the shell;
2. the two rules above;
3. the `-f` / `-d` pass-through and `ErrorDocument 404 /404.html` stay as they
   are. `[R=404]` hands the address to that error document, so the visitor
   gets `404.html` with a 404 status.

`/pricing/` (with a slash) is served by `DirectoryIndex index.html` and returns
the same page with a 200. The canonical tag still names `/pricing`.

## Two outputs, two hosts

`web/dist/client` is the plain static site. It needs nothing but Apache.

`web/dist/product_analytics/index.js` is the Cloudflare Worker, kept for the
Freebuff host. It writes the same head and the same no-JS block at request
time, from the same source. utiligo.ca does not need it and does not run it.

## Check a build by hand

```sh
cd web
npm ci
npm run build
ls dist/client/index.html dist/client/pricing/index.html dist/client/404.html
```

Serve `dist/client` with any plain static server and open `/pricing`: the file
answers, the app takes over, and `/made-up-path` shows the 404 document with a
404 status. To check the Worker path, run `npm run dev` in `web/`.
