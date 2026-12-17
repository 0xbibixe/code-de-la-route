import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';

interface Common {
  variant?: ButtonVariant;
  icon?: IconName;
  iconEnd?: IconName;
  block?: boolean;
  children: ReactNode;
}

const cls = (variant: ButtonVariant, block?: boolean, extra?: string) =>
  ['btn', `btn--${variant}`, block ? 'btn--block' : '', extra ?? ''].filter(Boolean).join(' ');

function Content({ icon, iconEnd, children }: Pick<Common, 'icon' | 'iconEnd' | 'children'>) {
  return (
    <>
      {icon && <Icon name={icon} size={20} />}
      <span>{children}</span>
      {iconEnd && <Icon name={iconEnd} size={18} />}
    </>
  );
}

export function Button({
  variant = 'primary',
  icon,
  iconEnd,
  block,
  className,
  children,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cls(variant, block, className)} {...rest}>
      <Content icon={icon} iconEnd={iconEnd}>
        {children}
      </Content>
    </button>
  );
}

export function ButtonLink({
  to,
  variant = 'primary',
  icon,
  iconEnd,
  block,
  className,
  children,
  ...rest
}: Common & { to: string; className?: string; 'aria-label'?: string }) {
  return (
    <Link to={to} className={cls(variant, block, className)} {...rest}>
      <Content icon={icon} iconEnd={iconEnd}>
        {children}
      </Content>
    </Link>
  );
}

/** External link styled as a button; always opens a new tab without leaking the opener. */
export function ExternalButton({
  href,
  variant = 'secondary',
  icon,
  block,
  className,
  children,
  ...rest
}: Omit<Common, 'iconEnd'> & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls(variant, block, className)} {...rest}>
      <Content icon={icon} iconEnd="external">
        {children}
      </Content>
      <span className="visually-hidden"> (nouvel onglet)</span>
    </a>
  );
}
