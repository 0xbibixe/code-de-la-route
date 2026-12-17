import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DURATIONS, MOTION_ASSET_URLS } from '../../assets/motion';
import { HEARTS_MAX } from '../../engine/hearts';
import { AchievementMedal } from '../components/AchievementMedal';
import { Mascot } from '../components/Mascot';
import { StreakFlame } from '../components/StreakFlame';
import { achievementTitle } from '../lib/labels';
import { Celebration } from './Celebration';
import styles from './result.module.css';

export interface ResultScreenProps {
  practice: boolean;
  xp: number;
  correct: number;
  total: number;
  hearts: number;
  streak: number;
  /** Streak shown before the lesson: the flame pops when the lesson made it rise. */
  streakBefore?: number;
  newAchievements: readonly string[];
  backTo: string;
  onRetry: () => void;
  reducedMotion: boolean;
}

/**
 * Eased integer count from 0 to `target` (ease-out cubic, motion spec §3); jumps straight to the
 * target when motion is reduced. `landed` turns true when an animated count reaches the target.
 */
function useCountUp(target: number, reduced: boolean): { value: number; landed: boolean } {
  const [value, setValue] = useState(reduced ? target : 0);
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    if (reduced || target === 0) {
      setValue(target);
      return undefined;
    }
    let raf = 0;
    // Start on the first frame's own timestamp: rAF and performance.now() clocks may differ.
    let t0: number | null = null;
    const tick = (now: number) => {
      t0 ??= now;
      const p = Math.min(1, Math.max(0, (now - t0) / DURATIONS.xpCountUp));
      setValue(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setLanded(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return { value, landed };
}

export function ResultScreen(p: ResultScreenProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const { value: shown, landed } = useCountUp(p.xp, p.reducedMotion);
  const celebrate = !p.practice;
  const streakRose = p.streakBefore !== undefined && p.streak > p.streakBefore;
  const pct = p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
  const retryLabel = p.practice ? 'Encore un entraînement' : 'Refaire la leçon';

  return (
    <main className={styles.result} aria-labelledby="result-title">
      <div className={styles.hero}>
        {celebrate && !p.reducedMotion ? <Celebration /> : null}
        <Mascot mood={celebrate ? 'celebrate' : 'happy'} size={128} animated={!p.reducedMotion} />
      </div>
      <h1 id="result-title" ref={heading} tabIndex={-1} className={styles.title}>
        {p.practice ? 'Entraînement terminé' : 'Leçon terminée'}
      </h1>
      <p
        className={landed ? `${styles.xp} pa-anim-pulse` : styles.xp}
        data-testid="result-xp"
        data-landed={landed || undefined}
      >
        <img src={MOTION_ASSET_URLS.xp} width={40} height={40} alt="" aria-hidden="true" className={styles.xpIcon} />
        <span aria-hidden="true">+{shown}</span>
        <span className={styles.srOnly}>+{p.xp}</span> XP
      </p>
      {p.practice ? (
        <p className={styles.note}>L’entraînement ne rapporte pas d’XP, mais 5 bonnes réponses rendent un cœur.</p>
      ) : null}
      <dl className={styles.stats}>
        <div className={styles.stat}>
          <dt>Précision</dt>
          <dd>{`${pct} %`}</dd>
        </div>
        <div className={styles.stat}>
          <dt>Cœurs</dt>
          <dd>{`${p.hearts}/${HEARTS_MAX}`}</dd>
        </div>
        <div className={styles.stat}>
          <dt className={styles.streakLabel}>
            <StreakFlame streak={p.streak} size={16} riseKey="result-streak" rose={streakRose} />
            Série
          </dt>
          <dd>{p.streak} {p.streak > 1 ? 'jours' : 'jour'}</dd>
        </div>
      </dl>
      {p.newAchievements.length > 0 ? (
        <section className={styles.badges} aria-label="Nouveaux succès">
          <h2 className={styles.badgesTitle}>Nouveau succès</h2>
          <ul>
            {p.newAchievements.map((id) => (
              <li key={id}>
                <AchievementMedal id={id} size={36} />
                <span>{achievementTitle(id)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className={styles.actions}>
        <Link to={p.backTo} className={styles.cta}>Continuer</Link>
        <button type="button" className={styles.ghost} onClick={p.onRetry}>{retryLabel}</button>
      </div>
    </main>
  );
}
