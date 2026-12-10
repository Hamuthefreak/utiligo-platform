import { lazy } from 'react'

/*
  The demo mock is its own chunk. It is a picture of a site, not the page's
  content, so it can arrive after the first paint. Both places that show it
  (the hero window and the phone cards) use this one wrapper, so the chunk is
  fetched once.
*/
export const LazySitePreview = lazy(() => import('./SitePreview').then((m) => ({ default: m.SitePreview })))
