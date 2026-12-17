import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { localTz } from '../../../lib/tz';
import { StreakFlame } from '../../components/StreakFlame';
import { plural, weekCells } from './model';
import { StepLayout, type Cta, type StepContext } from './StepLayout';
import styles from './steps.module.css';

/** Upward drag distance (px) that lights the flame. */
export const LIGHT_DRAG_PX = 70;

interface StreakStepProps {
  ctx: StepContext;
  streak: number;
  cta: Cta;
}

function Week({ streak }: { streak: number }) {
  const cells = useMemo(() => weekCells(Date.now(), localTz(), streak), [streak]);
  return (
    <ol className={styles.week} aria-label="Ta semaine">
      {cells.map((c) => (
        <li key={c.label} className={styles.day} aria-current={c.today ? 'date' : undefined}>
          <span className={styles.dayLetter} aria-hidden="true">{c.letter}</span>
          <span className={c.checked ? `${styles.dayDot} ${styles.dayDotOn}` : styles.dayDot} aria-hidden="true">
            {c.checked ? (
              <svg viewBox="0 0 24 24" width="16" height="16" focusable="false">
                <path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : null}
          </span>
          <span className={styles.srOnly}>{`${c.label} : ${c.checked ? 'série validée' : 'pas encore'}`}</span>
        </li>
      ))}
    </ol>
  );
}

/** Screen 3: a dark flame lit by swiping up, or by the "Allumer ma série" button (keyboard friendly). */
export function StreakStep({ ctx, streak, cta }: StreakStepProps) {
  const { reduced, announce, sfx } = ctx;
  const [lit, setLit] = useState(false);
  const [drag, setDrag] = useState(0);
  const startY = useRef<number | null>(null);

  const light = () => {
    if (lit) return;
    setLit(true);
    setDrag(0);
    sfx('correct');
    announce(`Série allumée : ${plural(streak, 'jour', 'jours')}.`);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (lit) return;
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return;
    setDrag(Math.min(0, Math.max(-120, e.clientY - startY.current)));
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return;
    const dy = e.clientY - startY.current;
    startY.current = null;
    if (dy <= -LIGHT_DRAG_PX) light();
    else setDrag(0);
  };

  return (
    <StepLayout
      title={lit ? `${plural(streak, 'jour', 'jours')} !` : 'Allume ta série'}
      titleClass={lit ? styles.titleOrange : styles.titlePlain}
      hero={
        <div
          className={lit ? `${styles.flameStage} ${styles.flameLit}` : styles.flameStage}
          data-testid="streak-stage"
          data-lit={lit || undefined}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => {
            startY.current = null;
            setDrag(0);
          }}
        >
          <div className={styles.flameHalo} aria-hidden="true" />
          <div className={styles.flameBox} style={{ '--drag': `${drag}px` } as CSSProperties}>
            <StreakFlame streak={lit ? streak : 0} size={168} riseKey="result-streak-step" rose={lit && !reduced} />
          </div>
        </div>
      }
      cta={lit ? cta : { label: 'Allumer ma série', onClick: light, tone: 'blue' }}
      reduced={reduced}
    >
      {lit ? (
        <>
          <p className={styles.lead}>Ta série est lancée : reviens demain pour la prolonger.</p>
          <Week streak={streak} />
        </>
      ) : (
        <p className={styles.lead}>Fais glisser vers le haut pour allumer ta série !</p>
      )}
    </StepLayout>
  );
}
