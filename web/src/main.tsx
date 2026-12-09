import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The first-paint block in index.html has done its job once React has drawn.
document.getElementById('boot')?.remove()

// Installable app: the worker saves the pages and pictures for the next visit.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* no worker, the site still works */
    })
  })
}
