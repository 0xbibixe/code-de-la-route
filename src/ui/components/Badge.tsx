import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type BadgeTone = 'neutral' | 'primary' | 'accent' | 'success' | 'gold';

interface BadgeProps {
  tone?: BadgeTone;
  icon?: IconName;
  children: ReactNode;
}

/** Small inline chip. Meaning is always carried by text, colour only reinforces it. */
export function Badge({ tone = 'neutral', icon, children }: BadgeProps) {
  return (
    <span className={`chip chip--${tone}`}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

/** Gold medal shown once the official quiz is self-reported as passed. */
export function GoldBadge({ size = 56 }: { size?: number }) {
  return (
    <svg className="gold-badge" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Quiz officiel réussi">
      <path d="M20 4h10l4 14h-10zM44 4H34l-4 14h10z" fill="var(--color-primary)" />
      <circle cx="32" cy="38" r="22" fill="var(--color-gold)" />
      <circle cx="32" cy="38" r="16.5" fill="none" stroke="var(--color-gold-ink)" strokeWidth="2" opacity=".5" />
      <path d="m32 27 3.4 6.9 7.6 1.1-5.5 5.3 1.3 7.5L32 44.2l-6.8 3.6 1.3-7.5-5.5-5.3 7.6-1.1z" fill="var(--color-gold-ink)" />
    </svg>
  );
}
