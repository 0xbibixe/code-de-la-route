import type { HTMLAttributes, ReactNode } from 'react';

type Tone = 'plain' | 'sky' | 'sunk';

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'article' | 'div' | 'aside';
  tone?: Tone;
  children: ReactNode;
}

/** Surface container. "sky" is the indigo hero surface, "sunk" a recessed panel. */
export function Card({ as: Tag = 'section', tone = 'plain', className, children, ...rest }: CardProps) {
  return (
    <Tag className={['card', `card--${tone}`, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </Tag>
  );
}
