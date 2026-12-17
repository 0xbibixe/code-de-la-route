import { useState } from 'react';
import { useLearner } from '../../store/useLearner';
import { useTodayXp } from '../hooks/dailyXp';
import { AchievementStep } from './result/AchievementStep';
import { ChestStep } from './result/ChestStep';
import { CollectStep } from './result/CollectStep';
import { CompleteStep } from './result/CompleteStep';
import { FailedStep } from './result/FailedStep';
import { GoalStep } from './result/GoalStep';
import { buildSteps, UNIT_CHEST_BONUS_XP, type StepId } from './result/model';
import { RecapStep } from './result/RecapStep';
import { type Cta, type StepContext } from './result/StepLayout';
import { StreakStep } from './result/StreakStep';
import styles from './result.module.css';
import { playBlip, type Blip } from './sound';

export interface ResultScreenProps {
  practice: boolean;
  xp: number;
  correct: number;
  total: number;
  hearts: number;
  streak: number;
  /** Streak shown before the lesson: the streak screen is shown when the lesson made it rise. */
  streakBefore?: number;
  newAchievements: readonly string[];
  backTo: string;
  onRetry: () => void;
  reducedMotion: boolean;
  /** Time spent on the lesson, shown in the recap. */
  elapsedMs?: number;
  /** This lesson finished its unit (theme): shows the end-of-unit chest. */
  unitCompleted?: boolean;
  /** Force the "out of hearts" screen; by default shown when no heart is left and the score is low. */
  failed?: boolean;
}

/** Below this accuracy (%), finishing with no heart left counts as a failed lesson. */
const FAIL_BELOW_PCT = 60;

/**
 * End-of-lesson sequence (one screen at a time, each with a bottom CTA): lesson complete, recap,
 * XP collected, then streak / daily goal / achievements / unit chest when they apply.
 */
export function ResultScreen(p: ResultScreenProps) {
  const goal = useLearner((s) => s.settings.dailyGoalXp);
  const sound = useLearner((s) => s.settings.sound);
  const todayXp = useTodayXp();
  // Frozen at mount: later store changes (chest bonus) must not reshuffle the sequence.
  const [plan] = useState(() => {
    const pct = p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
    const after = Math.max(todayXp, p.xp);
    const before = Math.max(0, after - p.xp);
    const failed = p.failed ?? (!p.practice && p.hearts === 0 && pct < FAIL_BELOW_PCT);
    const goalReached = !p.practice && before < goal && after >= goal;
    const streakRose = p.streakBefore !== undefined && p.streak > p.streakBefore;
    const steps = buildSteps({
      practice: p.practice,
      failed,
      streakRose,
      goalReached,
      achievements: p.newAchievements,
      unitCompleted: p.unitCompleted === true && !p.practice,
    });
    return { pct, before, after, steps };
  });
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState('');
  const [bonusPaid, setBonusPaid] = useState(false);

  const ctx: StepContext = {
    reduced: p.reducedMotion,
    announce: setLive,
    sfx: (kind: Blip) => playBlip(kind, sound),
  };
  const step: StepId = plan.steps[index] ?? 'complete';
  const last = index >= plan.steps.length - 1;
  const next = () => setIndex((i) => Math.min(i + 1, plan.steps.length - 1));
  const retry = { label: p.practice ? 'Encore un entraînement' : 'Refaire la leçon', onClick: p.onRetry };
  // The last screen leaves the sequence; it also offers to play again.
  const cta: Cta = last ? { label: 'Continuer', to: p.backTo, retry } : { label: 'Continuer', onClick: next };
  const payBonus = () => {
    if (bonusPaid) return;
    setBonusPaid(true);
    useLearner.setState((s) => ({ xp: s.xp + UNIT_CHEST_BONUS_XP }));
  };

  let body;
  if (step === 'failed') {
    body = <FailedStep ctx={ctx} correct={p.correct} total={p.total} backTo={p.backTo} onRetry={p.onRetry} />;
  } else if (step === 'complete') {
    body = (
      <CompleteStep
        ctx={ctx}
        practice={p.practice}
        pct={plan.pct}
        hearts={p.hearts}
        cta={cta}
      />
    );
  } else if (step === 'recap') {
    body = <RecapStep ctx={ctx} xp={p.xp} pct={plan.pct} elapsedMs={p.elapsedMs ?? null} cta={{ label: 'Récupérer mes XP', onClick: next, tone: 'blue' }} />;
  } else if (step === 'collect') {
    body = <CollectStep ctx={ctx} xp={p.xp} before={plan.before} after={plan.after} goal={goal} cta={cta} />;
  } else if (step === 'streak') {
    body = <StreakStep ctx={ctx} streak={p.streak} cta={cta} />;
  } else if (step === 'goal') {
    body = <GoalStep ctx={ctx} goal={goal} before={plan.before} cta={cta} />;
  } else if (step === 'chest') {
    body = <ChestStep ctx={ctx} onOpen={payBonus} cta={cta} />;
  } else {
    body = <AchievementStep ctx={ctx} id={step.slice('achievement:'.length)} cta={cta} />;
  }

  return (
    <main className={styles.result} data-step={step.split(':')[0]} data-reduced={p.reducedMotion || undefined}>
      {/* key: each screen is a fresh mount (slide-in, focus on its heading). */}
      <div key={step} className={styles.stage}>
        {body}
      </div>
      <p className={styles.srOnly} role="status" aria-live="polite" data-testid="result-live">{live}</p>
    </main>
  );
}
