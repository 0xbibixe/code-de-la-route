import { EXAM_WHEN, LEVELS, REASONS, type ExamWhen, type Level, type Reason } from '../../../engine/profile';

export const STEPS = ['welcome', 'exam', 'level', 'reasons', 'name', 'goal', 'prepare', 'ready'] as const;
export type StepId = (typeof STEPS)[number];

export interface Answers {
  examWhen: ExamWhen | null;
  level: Level | null;
  reasons: readonly Reason[];
  name: string;
  /** XP per day. */
  goal: number | null;
}

export interface FlowState {
  step: StepId;
  /** 1 when moving forward, -1 when going back: drives the slide direction. */
  dir: 1 | -1;
  answers: Answers;
}

export type FlowAction =
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'answer'; patch: Partial<Answers> }
  | { type: 'toggleReason'; reason: Reason };

export const initialFlow: FlowState = {
  step: 'welcome',
  dir: 1,
  answers: { examWhen: null, level: null, reasons: [], name: '', goal: null },
};

/** Steps that cannot be left without an answer (the others are optional). */
export function canContinue(step: StepId, a: Answers): boolean {
  switch (step) {
    case 'exam':
      return a.examWhen !== null;
    case 'level':
      return a.level !== null;
    case 'goal':
      return a.goal !== null;
    case 'prepare':
      return false;
    default:
      return true;
  }
}

/** The step before `step`; the preparation screen is transient, so back skips it. */
export function previousStep(step: StepId): StepId | null {
  const i = STEPS.indexOf(step);
  if (i <= 0) return null;
  const prev = STEPS[i - 1]!;
  return prev === 'prepare' ? 'goal' : prev;
}

export function nextStep(step: StepId): StepId | null {
  return STEPS[STEPS.indexOf(step) + 1] ?? null;
}

/** Whether the header arrow is shown: not on the welcome screen nor the transient preparation. */
export const canGoBack = (step: StepId): boolean => step !== 'welcome' && step !== 'prepare';

/** Progress of the bar, 0..100, by position in the sequence (the welcome screen has no bar). */
export const progressPercent = (step: StepId): number => Math.round((STEPS.indexOf(step) / (STEPS.length - 1)) * 100);

export function flowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'next': {
      if (!canContinue(state.step, state.answers) && state.step !== 'prepare') return state;
      const step = nextStep(state.step);
      return step ? { ...state, step, dir: 1 } : state;
    }
    case 'back': {
      const step = canGoBack(state.step) ? previousStep(state.step) : null;
      return step ? { ...state, step, dir: -1 } : state;
    }
    case 'answer':
      return { ...state, answers: { ...state.answers, ...action.patch } };
    case 'toggleReason': {
      const has = state.answers.reasons.includes(action.reason);
      const reasons = has
        ? state.answers.reasons.filter((r) => r !== action.reason)
        : REASONS.filter((r) => r === action.reason || state.answers.reasons.includes(r));
      return { ...state, answers: { ...state.answers, reasons } };
    }
  }
}

/** True once the three required questions have an answer. */
export const isAnswered = (a: Answers): a is Answers & { examWhen: ExamWhen; level: Level; goal: number } =>
  a.examWhen !== null && EXAM_WHEN.includes(a.examWhen) && a.level !== null && LEVELS.includes(a.level) && a.goal !== null;

export interface Choice<T extends string | number> {
  value: T;
  label: string;
  hint?: string;
}

export const EXAM_CHOICES: readonly Choice<ExamWhen>[] = [
  { value: 'week', label: 'Cette semaine' },
  { value: 'month', label: 'Ce mois-ci' },
  { value: 'soon', label: 'Dans 2 ou 3 mois' },
  { value: 'unknown', label: 'Je ne sais pas encore' },
];

export const LEVEL_CHOICES: readonly Choice<Level>[] = [
  { value: 'novice', label: 'Je n’ai jamais ouvert un livre de code' },
  { value: 'notions', label: 'J’ai déjà des notions' },
  { value: 'revision', label: 'Je révise avant l’examen' },
];

export const REASON_CHOICES: readonly Choice<Reason>[] = [
  { value: 'job', label: 'Pour mon travail' },
  { value: 'freedom', label: 'Gagner en autonomie' },
  { value: 'family', label: 'Pour ma famille' },
  { value: 'travel', label: 'Voyager et partir en week-end' },
  { value: 'study', label: 'Pour mes études' },
  { value: 'safety', label: 'Conduire en sécurité' },
];

/** Daily time to XP: the same scale as the settings screen (10, 20, 30, 50 XP). */
export const GOAL_CHOICES: readonly Choice<number>[] = [
  { value: 10, label: '5 min par jour', hint: 'Tranquille' },
  { value: 20, label: '10 min par jour', hint: 'Régulier' },
  { value: 30, label: '15 min par jour', hint: 'Intensif' },
  { value: 50, label: '20 min par jour', hint: 'Extrême' },
];

/** Goal suggested for each exam horizon (shown as « Conseillé », never preselected). */
export const SUGGESTED_GOAL: Record<ExamWhen, number> = { week: 50, month: 30, soon: 20, unknown: 20 };

export const PREPARE_MS = 1500;
