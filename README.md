# utiligo.ca

The public site for Utiligo, at **https://utiligo.ca**.

Two things live in this repository:

| Path | What it is |
| --- | --- |
| `/` (root) | The agency site that is served. Plain HTML, CSS and one small JS file. No build step. |
| `legacy/` | The PHP lead-generation platform that used to be the public site. Kept for reference. Not served, not uploaded. |

## Layout of the live site

```
index.html               the whole site, one page
404.html                 served by Apache for unknown paths
.htaccess                DirectoryIndex, platform shutdown, headers, caching
assets/css/site.css      all styles; design tokens at the top
assets/js/site.js        contact form + the section marker
assets/fonts/            Bricolage Grotesque (variable, latin, self-hosted)
assets/img/favicon.svg
robots.txt, sitemap.xml
```

## Editing the words

Everything is in `index.html`, in reading order: hero, services, process, work,
pricing, questions, contact. Search for the section comments.

Design tokens (colours, spacing, the display font) are the `:root` block at the
top of `assets/css/site.css`. The accent `--hivis` is only used for actions,
markers and focus rings, never for body text.

## Placeholders — replace these

All of them are marked in the HTML with a comment or `data-provisional`, and
most are labelled on the page:

| What | Where | On the page |
| --- | --- | --- |
| Prices ($650 / $1,900 / $70 per month, redesigns $1,200) | `index.html`, `PROVISIONAL PRICES` block | "Placeholder pricing" note under the plans |
| Email, phone, hours | `PROVISIONAL CONTACT DETAILS` block | "Contact details and hours are placeholders" |
| Three work studies | `#work` section | each tagged "Placeholder study" |
| Business details in the footer | footer `.fine` | says the details are placeholders |

There are no invented testimonials, no client logos and no claims about awards.

## The contact form

It currently opens the visitor's email app with the message pre-filled
(`mailto:` in `assets/js/site.js`). To deliver enquiries properly, set one line
in that file:

```js
const CONTACT_ENDPOINT = 'https://formspree.io/f/xxxxxxxx'
```

Formspree and Web3Forms both accept the JSON body the script already sends. The
note under the button rewrites itself, and the success/error states switch on.
Also add that origin to `connect-src` and `form-action` in the CSP line in
`.htaccess`. Update `MAILBOX` in `site.js` when the real address is confirmed.

## Deploying

Push to `main` (or run the workflow manually from the Actions tab). The workflow
needs three repository secrets, which this repository already has:

- `FTP_SERVER`
- `FTP_USERNAME`
- `FTP_PASSWORD`

Remote target: `/utiligo.ca/htdocs/`, protocol `ftp`, port `21`, cleanup
disabled. Nothing is ever deleted on the server. `legacy/` is excluded, so no
platform PHP is uploaded.

### After a deploy of the .htaccess

Check `https://utiligo.ca/` and `https://www.utiligo.ca/`. The HTTPS redirect
and the `www` → apex redirect are commented out at the bottom of `.htaccess` on
purpose — switch them on only once the certificate is confirmed working.

## What the .htaccess does to the old platform

The platform's files are still on the server in the same folder; `.htaccess` is
what stops them being served:

- `DirectoryIndex index.html` — `/` is the agency site, not the old `index.php`
- every `*.php` request returns **410 Gone**
- `/admin/`, `/portal/`, `/api/`, `/cron/`, `/s/`, `/blog/`, `/leads/` and the
  rest of the retired folders return **410 Gone**
- `/legacy/` returns **410 Gone**
- `config.php`, `db.php`, `userdb.php` return **403**
- no rule rewrites a request into `legacy/` or into any `.php` file

## legacy/ — the retired platform

`legacy/` holds the complete platform as it was on 2026-12-08 (tag
`live-2026-12-08` of this repository): PHP pages, `includes/`, `admin/`, `api/`,
`content/`, `cron/`, `db/`, `migrations/`, `sql/`, `storage/`, `tests/`,
`assets/`, and its own `.htaccess`, `README.md` and `WHOP_SETUP.md`.

It is kept, not run. Its payment-path test suite also moved, so
`.github/workflows/tests.yml` now calls `legacy/tests/run.php`.

### If the platform ever needs to come back

1. Preferred: host it on a subdomain (`app.utiligo.ca`) pointed at its own
   folder, so the root stays the agency site.
2. Or restore it at the root: copy `legacy/*` back to the repository root,
   restore `legacy/.htaccess` as `.htaccess`, put `index.php` before
   `index.html` in the DirectoryIndex, and let the deploy workflow upload it
   (remove `legacy/**` from the exclude list).
3. Or check out tag `live-2026-12-08`, which is the pre-move commit tree.
