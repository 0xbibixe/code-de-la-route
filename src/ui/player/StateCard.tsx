import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Mascot } from '../components/Mascot';
import styles from './stateCard.module.css';

export interface StateCardProps {
  title: string;
  children: ReactNode;
  backTo: string;
  backLabel?: string;
  /** When set, a "Réessayer" button (e.g. reload a course chunk that failed) precedes the way out. */
  onRetry?: () => void;
}

/** Friendly full-page state (empty, not found) with a way out. */
export function StateCard({ title, children, backTo, backLabel = 'Retour', onRetry }: StateCardProps) {
  return (
    <main className={styles.wrap}>
      <div className={styles.card}>
        <Mascot mood="thinking" size={72} className={styles.mascot} />
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.body}>{children}</p>
        {onRetry ? (
          <button type="button" className={`${styles.back} ${styles.retry}`} onClick={onRetry}>
            Réessayer
          </button>
        ) : null}
        <Link to={backTo} className={styles.back}>{backLabel}</Link>
      </div>
    </main>
  );
}
