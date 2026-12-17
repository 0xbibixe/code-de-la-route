import { Mascot } from '../../components/Mascot';
import { ProgressRing } from '../../components/ProgressRing';
import { Celebration } from '../Celebration';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';

interface GoalStepProps {
  ctx: StepContext;
  goal: number;
  /** Daily XP before the lesson (the ring fills from there). */
  before: number;
  cta: Cta;
}

/** Screen 4: the daily goal was reached with this lesson. */
export function GoalStep({ ctx, goal, before, cta }: GoalStepProps) {
  const { reduced } = ctx;
  return (
    <StepLayout
      title="Objectif du jour atteint !"
      titleClass={`${styles.titleGold}${reduced ? '' : ` ${styles.titleAnim}`}`}
      hero={
        <div className={styles.mascotBox}>
          {!reduced ? <Celebration /> : null}
          <ProgressRing
            value={goal}
            max={goal}
            label="Objectif du jour"
            valueText={`${goal} XP sur ${goal}`}
            size={176}
            burst={!reduced}
            fillFrom={goal > 0 ? before / goal : 0}
          >
            <Mascot mood="celebrate" size={96} animated={!reduced} />
          </ProgressRing>
        </div>
      }
      cta={cta}
      reduced={reduced}
    >
      <p className={styles.lead}>{goal} XP gagnés aujourd’hui : belle régularité !</p>
    </StepLayout>
  );
}
