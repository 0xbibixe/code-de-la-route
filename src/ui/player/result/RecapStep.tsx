import { MOTION_ASSET_URLS } from '../../../assets/motion';
import { Mascot } from '../../components/Mascot';
import { encouragement, formatElapsed, spokenElapsed } from './model';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';

interface RecapStepProps {
  ctx: StepContext;
  xp: number;
  pct: number;
  elapsedMs: number | null;
  cta: Cta;
}

function TargetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M7.5 12.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StopwatchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
      <circle cx="12" cy="13.5" r="7.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M12 9.5v4l2.5 1.5M9.5 3h5M12 3v3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Screen 2: three tiles (XP, accuracy, time) and an encouragement; the CTA collects the XP. */
export function RecapStep({ ctx, xp, pct, elapsedMs, cta }: RecapStepProps) {
  const time = elapsedMs === null ? '–' : formatElapsed(elapsedMs);
  return (
    <StepLayout
      title="Récapitulatif"
      titleClass={styles.titleSmall}
      hero={<Mascot mood={pct >= 60 ? 'proud' : 'happy'} size={120} animated={!ctx.reduced} className={styles.recapMascot} />}
      cta={cta}
      reduced={ctx.reduced}
    >
      <p className={styles.lead}>{encouragement(pct)}</p>
      <dl className={styles.tiles}>
        <div className={`${styles.tile} ${styles.tileXp}`}>
          <dt>XP gagnés</dt>
          <dd>
            <img src={MOTION_ASSET_URLS.xp} width={28} height={28} alt="" aria-hidden="true" />
            <span>{xp}</span>
          </dd>
        </div>
        <div className={`${styles.tile} ${styles.tileAcc}`}>
          <dt>Précision</dt>
          <dd>
            <TargetIcon />
            <span>{pct} %</span>
          </dd>
        </div>
        <div className={`${styles.tile} ${styles.tileTime}`}>
          <dt>Temps</dt>
          <dd>
            <StopwatchIcon />
            <span aria-hidden={elapsedMs === null ? undefined : true}>{time}</span>
            {elapsedMs === null ? null : <span className={styles.srOnly}>{spokenElapsed(elapsedMs)}</span>}
          </dd>
        </div>
      </dl>
    </StepLayout>
  );
}
