import { ui } from '../content'
import { counterpart, langOf } from '../lib/lang'
import { cx } from '../lib/cx'
import { Link, useLocation } from '../lib/router'

/*
  EN / FR, small and quiet, on the same line as the menu. The current language
  is a plain label; the other one is a link to the same page in that language.
  The choice is stored by App, so the next visit opens in the same language.
*/
export function LangSwitch({ className }: { className?: string }) {
  const { path } = useLocation()
  const lang = langOf(path)
  const other = lang === 'en' ? 'fr' : 'en'

  /* 44 px square on a phone: the pair is a real target, not a caption. */
  const item = 'inline-flex h-11 min-w-11 items-center justify-center rounded-[6px] px-1.5 text-[15px] font-semibold tracking-[0.04em] transition-colors focus-visible:outline-2 focus-visible:outline-leaf sm:h-8 sm:min-w-0'

  return (
    <nav aria-label={lang === 'fr' ? 'Langue' : 'Language'} className={cx('flex items-center gap-0.5', className)}>
      <span aria-current="true" className={cx(item, 'text-ink')} lang={lang}>
        {lang.toUpperCase()}
      </span>
      <span aria-hidden className="text-[11px] text-faint">
        /
      </span>
      <Link
        href={counterpart(path, other)}
        hrefLang={other}
        lang={other}
        aria-label={ui.langSwitch}
        className={cx(item, 'text-body underline decoration-transparent decoration-1 underline-offset-4 hover:text-ink hover:decoration-line-strong')}
      >
        {other.toUpperCase()}
      </Link>
    </nav>
  )
}
