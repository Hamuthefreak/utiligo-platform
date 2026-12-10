import { getLang, ui } from '../content'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'

/*
  The Utiligo mark: the owner's telephone handset on an ink tile, served from
  public/brand/mark-512.png. One file feeds the header, the footer and the
  tab icons, so the mark is the same everywhere. Change them together.
*/
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/brand/mark-96.png"
      alt="Utiligo"
      width={28}
      height={28}
      className={cx('size-7 shrink-0 select-none', className)}
      decoding="async"
    />
  )
}

/*
  The wordmark: lowercase, Plus Jakarta Sans 800, tight tracking, and a full
  stop. Mark then wordmark, centred on one line.
*/
export function Logo({ className, mark = true, tone = 'ink' }: { className?: string; mark?: boolean; tone?: 'ink' | 'white' }) {
  return (
    <Link href={getLang() === 'fr' ? '/fr' : '/'} className={cx('round inline-flex min-h-11 w-fit items-center gap-2.5 rounded-[10px] py-1 focus-visible:outline-2 focus-visible:outline-leaf sm:min-h-0', className)} aria-label={ui.home}>
      {mark ? <LogoMark /> : null}
      <span className={cx('font-display text-[21px] font-extrabold leading-none tracking-[-0.05em]', tone === 'white' ? 'text-white' : 'text-ink')}>utiligo.</span>
    </Link>
  )
}
