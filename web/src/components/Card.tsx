import type { HTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/cx'

/*
  White surface with a hairline and soft shadow. `tone="wash"` for nested.
  `glow` puts the pointer light on the card (see [data-glow] in styles.css);
  a card that paints its own gradient turns it off, so the two never fight.
*/
export function Card({
  children,
  className,
  tone = 'white',
  pad = 'md',
  glow = true,
  ...rest
}: { children: ReactNode; tone?: 'white' | 'wash' | 'dark'; pad?: 'none' | 'sm' | 'md' | 'lg'; glow?: boolean } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-glow={glow ? '' : undefined}
      className={cx(
        'rounded-[var(--radius-card)] border',
        tone === 'white' && 'border-line bg-card shadow-card',
        tone === 'wash' && 'border-transparent bg-wash',
        tone === 'dark' && 'border-white/10 bg-night text-on-dark',
        pad === 'sm' && 'p-4',
        pad === 'md' && 'p-6',
        pad === 'lg' && 'p-8 sm:p-10',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
