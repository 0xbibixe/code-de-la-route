import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Blip } from '../sound';
import styles from './steps.module.css';

/** What every end-of-lesson screen receives from the sequence. */
export interface StepContext {
  reduced: boolean;
  /** Polite announcement through the sequence's single live region. */
  announce: (text: string) => void;
  /** Sound effect; silent when the sound setting is off. */
  sfx: (kind: Blip) => void;
}

export interface SecondaryAction {
  label: string;
  onClick?: () => void;
  to?: string;
}

export interface Cta {
  label: string;
  onClick?: () => void;
  /** Renders a link (last screen: back to the course). */
  to?: string;
  tone?: 'green' | 'blue';
  disabled?: boolean;
  /** Secondary "play again" action shown under the CTA. */
  retry?: SecondaryAction;
}

interface StepLayoutProps {
  title: string;
  /** Extra class for the heading (colour, size). */
  titleClass?: string;
  hero?: ReactNode;
  children?: ReactNode;
  cta: Cta;
  secondary?: SecondaryAction;
  reduced: boolean;
}

/** One full-height screen: hero, focused heading, body, and a CTA pinned to the bottom. */
export function StepLayout({ title, titleClass, hero, children, cta, secondary: explicit, reduced }: StepLayoutProps) {
  const secondary = explicit ?? cta.retry;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const tone = cta.tone === 'blue' ? styles.ctaBlue : styles.ctaGreen;
  const ctaClass = `${styles.cta} ${tone}`;
  return (
    <section className={reduced ? `${styles.step} ${styles.stepStill}` : styles.step} aria-labelledby="result-title">
      {hero}
      <h1 id="result-title" ref={heading} tabIndex={-1} className={`${styles.title} ${titleClass ?? ''}`}>
        {title}
      </h1>
      <div className={styles.body}>{children}</div>
      <footer className={styles.footer}>
        {cta.to !== undefined ? (
          <Link to={cta.to} className={ctaClass}>{cta.label}</Link>
        ) : (
          <button type="button" className={ctaClass} onClick={cta.onClick} disabled={cta.disabled}>{cta.label}</button>
        )}
        {secondary ? (
          secondary.to !== undefined ? (
            <Link to={secondary.to} className={styles.ghost}>{secondary.label}</Link>
          ) : (
            <button type="button" className={styles.ghost} onClick={secondary.onClick}>{secondary.label}</button>
          )
        ) : null}
      </footer>
    </section>
  );
}
