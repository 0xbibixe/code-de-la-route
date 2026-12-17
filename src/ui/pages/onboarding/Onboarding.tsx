import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { useCallback, useEffect, useReducer, useRef, useState, type FormEvent } from 'react';
import '../../../styles/onboarding.css';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Mascot } from '../../components/Mascot';
import { useReducedMotion } from '../../motion/hooks';
import { commitOnboarding, skipOnboarding, type OnboardingResult } from './commit';
import {
  canContinue,
  canGoBack,
  flowReducer,
  initialFlow,
  isAnswered,
  progressPercent,
  STEPS,
  type StepId,
} from './flow';
import {
  ExamScreen,
  GoalScreen,
  LevelScreen,
  NameScreen,
  PrepareScreen,
  ReadyScreen,
  ReasonsScreen,
  WelcomeScreen,
} from './Screens';

export const SPLASH_MS = 900;
const SLIDE_PX = 48;
const SLIDE_S = 0.2;

const slide: Variants = {
  enter: ({ dir, reduced }: { dir: number; reduced: boolean }) => ({ x: reduced ? 0 : dir * SLIDE_PX, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: ({ dir, reduced }: { dir: number; reduced: boolean }) => ({ x: reduced ? 0 : -dir * SLIDE_PX, opacity: 0 }),
};

const CTA_LABEL: Partial<Record<StepId, string>> = { welcome: 'Commencer', ready: 'Commencer à apprendre' };

interface Props {
  /** Called once with the answers when the learner finishes. */
  onComplete?: (result: OnboardingResult) => void;
  /** Called when the learner skips the presentation from the first screen. */
  onSkip?: () => void;
  /** Splash duration; 0 disables it (it is also skipped under reduced motion). */
  splashMs?: number;
}

/** First-run onboarding: splash, then one screen per question with a progress bar, ending on a recap. */
export function Onboarding({ onComplete = commitOnboarding, onSkip = skipOnboarding, splashMs = SPLASH_MS }: Props) {
  const reduced = useReducedMotion();
  const [flow, dispatch] = useReducer(flowReducer, initialFlow);
  const [now] = useState(() => Date.now());
  const [splash, setSplash] = useState(splashMs > 0 && !reduced);
  const stage = useRef<HTMLDivElement>(null);
  const { step, dir, answers } = flow;

  useEffect(() => {
    if (!splash) return undefined;
    const t = setTimeout(() => setSplash(false), splashMs);
    return () => clearTimeout(t);
  }, [splash, splashMs]);

  // A removed control (the preparation screen has no button) must not leave focus on <body>.
  useEffect(() => {
    if (!splash && step !== 'welcome' && document.activeElement === document.body) stage.current?.focus({ preventScroll: true });
  }, [step, splash]);

  const finish = useCallback(() => {
    if (isAnswered(answers)) onComplete({ answers });
  }, [answers, onComplete]);

  const advance = useCallback(() => {
    if (step === 'ready') finish();
    else dispatch({ type: 'next' });
  }, [step, finish]);
  const goNext = useCallback(() => dispatch({ type: 'next' }), []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (canContinue(step, answers)) advance();
  };

  // Enter continues from anywhere that is not itself a control (the form handles Enter inside controls).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.defaultPrevented || splash) return;
      if (e.target instanceof Element && e.target.closest('button, a, input, select, textarea, summary')) return;
      if (canContinue(step, answers)) advance();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [splash, step, answers, advance]);

  if (splash) {
    return (
      <main id="contenu" className="onb onb--splash" aria-label="Permis Pocket">
        <Mascot mood="idle" size={96} icon />
        <p className="onb-splash__name">Permis Pocket</p>
      </main>
    );
  }

  const index = STEPS.indexOf(step);
  const pct = progressPercent(step);
  const label = CTA_LABEL[step] ?? 'Continuer';

  return (
    <main id="contenu" className="onb">
      <h1 className="visually-hidden">Présentation de Permis Pocket</h1>
      <header className="onb__top">
        {canGoBack(step) ? (
          <button type="button" className="onb__back" aria-label="Retour" onClick={() => dispatch({ type: 'back' })}>
            <Icon name="back" size={24} />
          </button>
        ) : (
          <span className="onb__back onb__back--none" aria-hidden="true" />
        )}
        {step !== 'welcome' && (
          <div
            className="onb-progress"
            role="progressbar"
            aria-label="Progression de la présentation"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-valuetext={`Étape ${index} sur ${STEPS.length - 1}`}
          >
            <div className="onb-progress__fill" style={{ width: `${pct}%` }} />
          </div>
        )}
      </header>
      <form className="onb__form" onSubmit={onSubmit} noValidate>
        <div className="onb__stage" ref={stage} tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false} custom={{ dir, reduced }}>
            <motion.div
              key={step}
              className="onb__slide"
              custom={{ dir, reduced }}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduced ? 0 : SLIDE_S, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {renderScreen(step, flow, dispatch, now, goNext)}
            </motion.div>
          </AnimatePresence>
        </div>
        <footer className="onb__foot">
          {step !== 'prepare' && (
            <Button type="submit" variant="primary" block disabled={!canContinue(step, answers)}>
              {label}
            </Button>
          )}
          {step === 'welcome' && (
            <Button variant="ghost" block onClick={onSkip}>
              Passer la présentation
            </Button>
          )}
        </footer>
      </form>
    </main>
  );
}

function renderScreen(
  step: StepId,
  { answers }: { answers: typeof initialFlow.answers },
  dispatch: (a: Parameters<typeof flowReducer>[1]) => void,
  now: number,
  goNext: () => void,
) {
  const props = { answers, dispatch };
  switch (step) {
    case 'welcome':
      return <WelcomeScreen />;
    case 'exam':
      return <ExamScreen {...props} />;
    case 'level':
      return <LevelScreen {...props} />;
    case 'reasons':
      return <ReasonsScreen {...props} />;
    case 'name':
      return <NameScreen {...props} />;
    case 'goal':
      return <GoalScreen {...props} />;
    case 'prepare':
      return <PrepareScreen onDone={goNext} />;
    case 'ready':
      return <ReadyScreen answers={answers} now={now} />;
  }
}
