import { useEffect } from 'react';
import { ACHIEVEMENTS } from '../../lib/labels';
import { AchievementMedal } from '../../components/AchievementMedal';
import { Celebration } from '../Celebration';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';

interface AchievementStepProps {
  ctx: StepContext;
  id: string;
  cta: Cta;
}

/** Screen 5: one unlocked achievement; the medal drops in and seals with a ring. */
export function AchievementStep({ ctx, id, cta }: AchievementStepProps) {
  const { reduced, sfx, announce } = ctx;
  const meta = ACHIEVEMENTS[id];
  const title = meta?.title ?? id;
  useEffect(() => {
    sfx('done');
    announce(`Succès débloqué : ${title}.`);
    // Once per screen.
  }, []);
  return (
    <StepLayout
      title="Succès débloqué !"
      titleClass={`${styles.titleGold}${reduced ? '' : ` ${styles.titleAnim}`}`}
      hero={
        <div className={styles.mascotBox}>
          {!reduced ? <Celebration /> : null}
          <div className={reduced ? styles.medalStill : styles.medalSeal} data-testid="medal-seal">
            <AchievementMedal id={id} size={168} />
            <span className={styles.sealRing} aria-hidden="true" />
          </div>
        </div>
      }
      cta={cta}
      reduced={reduced}
    >
      <p className={styles.achTitle}>{title}</p>
      {meta ? <p className={styles.lead}>{meta.description}</p> : null}
    </StepLayout>
  );
}
