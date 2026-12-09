/* Prices in print and on paper: $1,900 in English, 1 900 $ in French. Written
   by hand so the Worker and the page always agree, and so no locale data is
   needed at runtime. */
export function money(n: number, lang: 'en' | 'fr') {
  const digits = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'fr' ? '\u00a0' : ',')
  return lang === 'fr' ? `${digits}\u00a0$` : `$${digits}`
}
