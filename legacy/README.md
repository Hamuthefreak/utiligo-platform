# Utiligo platform (PHP)

The public website at **https://utiligo.ca** is now the agency site, maintained in
**Hamuthefreak/utiligo-site** and deployed by that repository's GitHub Actions
workflow to `/utiligo.ca/htdocs/`.

This repository is the PHP lead-generation platform: landing page, leads, admin CRM,
payments and Whop onboarding, the site generator, cron workers, DB migrations and
assets. It is kept intact and un-archived, and nothing in it was moved or rewritten.

## Live state

- The tag **`live-2026-12-08`** marks the commit that was last served at the domain root.
- The platform's files are still on the InfinityFree server, in the same folder. The new
  site's `.htaccess` is what stops them being served: `DirectoryIndex index.html`,
  every PHP request returns 410, and `config.php` / `db.php` / `userdb.php` stay blocked
  with 403.
- This repository's deploy workflow is now `workflow_dispatch` only, so a push here
  cannot overwrite the live site.

## Bringing the platform back

1. Preferred: host it on a subdomain (for example `app.utiligo.ca`) pointed at its own
   folder, leaving the root as the agency site.
2. Or run this repository's workflow from the Actions tab after restoring this repo's
   own `.htaccess`, making sure its `DirectoryIndex` prefers `index.php`, and removing
   the agency site's `index.html` from the server folder.
3. Database credentials live in `config.php` on the server and are never deployed.
