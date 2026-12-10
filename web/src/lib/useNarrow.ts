import { useEffect, useState } from 'react'

/*
  True when the viewport is phone-sized. Used to draw the demo at phone size
  instead of scaling the 1200 px browser frame down to about 30%, where the
  text and the links would be too small to read or tap.
*/
export function useNarrow(query = '(max-width: 700px)') {
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setNarrow(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return narrow
}
