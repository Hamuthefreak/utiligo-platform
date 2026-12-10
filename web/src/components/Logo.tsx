import { getLang, ui } from '../content'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'

/*
  The wordmark: lowercase, Plus Jakarta Sans 800, tight tracking, and a full
  stop. It is the whole brand on the site now. The small mark that used to sit
  beside it is gone: the icon lives in the browser tab, the bookmark and the
  home screen, where a picture is needed, and the site shows the word alone.
*/
export function Logo({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'white' }) {
  return (
    <Link href={getLang() === 'fr' ? '/fr' : '/'} className={cx('round inline-flex min-h-11 w-fit items-center rounded-[10px] py-1 focus-visible:outline-2 focus-visible:outline-leaf sm:min-h-0', className)} aria-label={ui.home}>
      <span className={cx('font-display text-[21px] font-extrabold leading-none tracking-[-0.05em]', tone === 'white' ? 'text-white' : 'text-ink')}>utiligo.</span>
    </Link>
  )
}
