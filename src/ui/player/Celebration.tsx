import type { CSSProperties } from 'react';
import { MOTION_ASSET_URLS } from '../../assets/motion';
import styles from './result.module.css';

const CONFETTI = 16;
const SPARKS = 8;
const COLORS = ['#FF8A2B', '#FFD36B', '#E08A68', '#FF6B8B', '#4FD3A6', '#FFFFFF'];

/** Radial confetti piece i (motion spec §5): deterministic, no randomness at render. */
function piece(i: number): CSSProperties {
  const angle = ((i * 22.5 + (i % 2 ? 9 : -6)) * Math.PI) / 180;
  const dist = 95 + ((i * 37) % 50);
  return {
    background: COLORS[i % COLORS.length],
    '--pa-dx': `${Math.round(Math.cos(angle) * dist)}px`,
    '--pa-dy': `${Math.round(Math.sin(angle) * dist * 0.8)}px`,
    '--pa-rot': `${(i % 2 ? 1 : -1) * (200 + i * 23)}deg`,
  } as CSSProperties;
}

function drop(i: number): CSSProperties {
  return {
    left: `${6 + i * 12}%`,
    animationDelay: `${300 + ((i * 3) % 8) * 80}ms`,
    '--pa-fall': '260px',
  } as CSSProperties;
}

/** Lesson-complete burst + spark rain around la mascotte. Decorative; not rendered under reduced motion. */
export function Celebration() {
  return (
    <div className={styles.celebration} data-testid="confetti" aria-hidden="true">
      <div className={styles.rain}>
        {Array.from({ length: SPARKS }, (_, i) => (
          <img
            key={i}
            src={MOTION_ASSET_URLS.spark}
            width={12 + (i % 3) * 4}
            height={12 + (i % 3) * 4}
            alt=""
            className={`${styles.drop} pa-anim-spark-fall`}
            style={drop(i)}
          />
        ))}
      </div>
      <div className={styles.burst}>
        {Array.from({ length: CONFETTI }, (_, i) => (
          <span key={i} className={`${i % 3 ? styles.piece : styles.dot} pa-anim-confetti`} style={piece(i)} />
        ))}
      </div>
    </div>
  );
}
