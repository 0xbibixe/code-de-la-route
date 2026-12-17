import { Mascot } from '../../components/Mascot';
import { StepLayout, type StepContext } from './StepLayout';
import styles from './steps.module.css';

interface FailedStepProps {
  ctx: StepContext;
  correct: number;
  total: number;
  backTo: string;
  onRetry: () => void;
}

/** Out of hearts: a sober screen with an encouraging mascot, retry or quit. No confetti, no fanfare. */
export function FailedStep({ ctx, correct, total, backTo, onRetry }: FailedStepProps) {
  return (
    <StepLayout
      title="Plus de cœurs"
      titleClass={styles.titlePlain}
      hero={
        <div className={styles.mascotBox}>
          <Mascot mood="sad" size={160} animated={!ctx.reduced} />
        </div>
      }
      cta={{ label: 'Réessayer', onClick: onRetry }}
      secondary={{ label: 'Quitter', to: backTo }}
      reduced={ctx.reduced}
    >
      <p className={styles.lead}>Pas de panique : {correct} bonne{correct > 1 ? 's' : ''} réponse{correct > 1 ? 's' : ''} sur {total}.</p>
      <p className={styles.note}>Les cœurs reviennent avec le temps, et le mode entraînement te permet de réviser sans en perdre.</p>
    </StepLayout>
  );
}
