import { useState } from 'react';
import { MOTION_ASSET_URLS } from '../../../assets/motion';
import { Celebration } from '../Celebration';
import { UNIT_CHEST_BONUS_XP } from './model';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';

interface ChestStepProps {
  ctx: StepContext;
  /** Credits the bonus XP (called once, when the chest opens). */
  onOpen: () => void;
  cta: Cta;
}

function Chest({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 160 140" width="176" height="154" aria-hidden="true" focusable="false" className={styles.chest} style={{ overflow: 'visible' }}>
      <ellipse cx="80" cy="128" rx="62" ry="8" fill="rgb(0 0 0 / 0.18)" />
      <rect x="22" y="62" width="116" height="62" rx="8" fill="#a8602a" stroke="#5e330f" strokeWidth="4" />
      <rect x="22" y="84" width="116" height="10" fill="#5e330f" opacity="0.35" />
      <rect x="70" y="76" width="20" height="26" rx="4" fill="#ffc800" stroke="#9a6700" strokeWidth="3" />
      <g className={open ? styles.lidOpen : styles.lid}>
        <path d="M18 62c0-26 20-40 62-40s62 14 62 40z" fill="#c47a36" stroke="#5e330f" strokeWidth="4" strokeLinejoin="round" />
        <rect x="68" y="50" width="24" height="14" rx="4" fill="#ffc800" stroke="#9a6700" strokeWidth="3" />
      </g>
      {open ? <path d="M30 66h100" stroke="#ffe27a" strokeWidth="6" strokeLinecap="round" opacity="0.9" /> : null}
    </svg>
  );
}

/** Screen 6: end-of-unit chest; "Ouvrir" lifts the lid and reveals the bonus XP. */
export function ChestStep({ ctx, onOpen, cta }: ChestStepProps) {
  const { reduced, sfx, announce } = ctx;
  const [open, setOpen] = useState(false);
  const openChest = () => {
    if (open) return;
    setOpen(true);
    onOpen();
    sfx('done');
    announce(`Coffre ouvert : ${UNIT_CHEST_BONUS_XP} XP bonus.`);
  };
  return (
    <StepLayout
      title={open ? 'Bonus gagné !' : 'Unité terminée !'}
      titleClass={`${styles.titleGold}${reduced || !open ? '' : ` ${styles.titleAnim}`}`}
      hero={
        <div className={styles.mascotBox}>
          {open && !reduced ? <Celebration /> : null}
          <div className={!open && !reduced ? styles.chestWiggle : undefined} data-testid="chest" data-open={open || undefined}>
            <Chest open={open} />
          </div>
        </div>
      }
      cta={open ? cta : { label: 'Ouvrir le coffre', onClick: openChest, tone: 'blue' }}
      reduced={reduced}
    >
      {open ? (
        <p className={styles.xpBig}>
          <img src={MOTION_ASSET_URLS.xp} width={48} height={48} alt="" aria-hidden="true" />
          <span>+{UNIT_CHEST_BONUS_XP}</span> XP
        </p>
      ) : (
        <p className={styles.lead}>Tu as terminé tout le thème. Un coffre t’attend !</p>
      )}
    </StepLayout>
  );
}
