import { useEffect, useState } from 'react';
import { MOTION_ASSET_URLS } from '../../../assets/motion';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';
import { useCountUp } from './useCountUp';

interface CollectStepProps {
  ctx: StepContext;
  xp: number;
  /** Daily XP before / after this lesson, and the daily goal. */
  before: number;
  after: number;
  goal: number;
  cta: Cta;
}

const pctOf = (n: number, goal: number): number => (goal > 0 ? Math.min(100, Math.max(0, (n / goal) * 100)) : 0);

/** Screen 2b: the XP are added (animated counter) and today's quest bar fills. */
export function CollectStep({ ctx, xp, before, after, goal, cta }: CollectStepProps) {
  const { reduced, announce, sfx } = ctx;
  const { value, landed } = useCountUp(xp, reduced);
  const [filled, setFilled] = useState(reduced);
  useEffect(() => {
    if (reduced) return undefined;
    const raf = requestAnimationFrame(() => setFilled(true));
    return () => cancelAnimationFrame(raf);
  }, [reduced]);
  useEffect(() => {
    if (!landed) return;
    sfx('correct');
    announce(`+${xp} XP récupérés. Objectif du jour : ${Math.min(after, goal)} sur ${goal} XP.`);
    // Announce once when the count lands.
  }, [landed]);
  const shownDaily = filled ? after : before;
  return (
    <StepLayout title="XP récupérés" titleClass={styles.titleGold} cta={cta} reduced={reduced}>
      <p
        className={landed && !reduced ? `${styles.xpBig} pa-anim-pulse` : styles.xpBig}
        data-testid="result-xp"
        data-landed={landed || undefined}
      >
        <img src={MOTION_ASSET_URLS.xp} width={48} height={48} alt="" aria-hidden="true" />
        <span aria-hidden="true">+{value}</span>
        <span className={styles.srOnly}>+{xp}</span> XP
      </p>
      <div className={styles.quest}>
        <p className={styles.questLabel}>Quête du jour</p>
        <div
          className={styles.questTrack}
          role="progressbar"
          aria-label="Objectif du jour"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={Math.min(after, goal)}
          aria-valuetext={`${Math.min(after, goal)} XP sur ${goal}`}
        >
          <div
            className={styles.questFill}
            data-testid="quest-fill"
            style={{ width: `${pctOf(shownDaily, goal)}%`, transitionDuration: reduced ? '0ms' : undefined }}
          />
        </div>
        <p className={styles.questValue} aria-hidden="true">{Math.min(after, goal)} / {goal} XP</p>
      </div>
    </StepLayout>
  );
}
