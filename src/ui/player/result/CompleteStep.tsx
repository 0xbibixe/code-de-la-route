import { HEARTS_MAX } from '../../../engine/hearts';
import { Mascot } from '../../components/Mascot';
import { Celebration } from '../Celebration';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';

interface CompleteStepProps {
  ctx: StepContext;
  practice: boolean;
  pct: number;
  hearts: number;
  cta: Cta;
}

/** Screen 1: the mascot celebrates on a slanted green band under the animated gold title. */
export function CompleteStep({ ctx, practice, pct, hearts, cta }: CompleteStepProps) {
  const { reduced } = ctx;
  const hero = (
    <div className={styles.hero}>
      {!practice ? <div className={styles.band} aria-hidden="true" /> : null}
      <div className={styles.mascotBox}>
        {!practice && !reduced ? <Celebration /> : null}
        <Mascot mood={practice ? 'happy' : 'celebrate'} size={practice ? 128 : 176} animated={!reduced} />
      </div>
    </div>
  );
  return (
    <StepLayout
      title={practice ? 'Entraînement terminé' : 'Leçon terminée !'}
      titleClass={practice ? styles.titlePlain : `${styles.titleGold}${reduced ? '' : ` ${styles.titleAnim}`}`}
      hero={hero}
      cta={cta}
      reduced={reduced}
    >
      {practice ? (
        <>
          <p className={styles.lead}>Précision : {pct} % · Cœurs : {hearts}/{HEARTS_MAX}</p>
          <p className={styles.note}>L’entraînement ne rapporte pas d’XP, mais 5 bonnes réponses rendent un cœur.</p>
        </>
      ) : (
        <p className={styles.lead}>Bravo, tu as terminé cette leçon.</p>
      )}
    </StepLayout>
  );
}
