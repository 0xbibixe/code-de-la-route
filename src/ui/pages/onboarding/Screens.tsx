import { useEffect } from 'react';
import { COURSE_CATALOG } from '../../../content/catalog';
import { buildProfile, daysUntilExam, NAME_MAX } from '../../../engine/profile';
import { MascotBubble } from './MascotBubble';
import { InstallInvite } from './InstallInvite';
import {
  EXAM_CHOICES,
  GOAL_CHOICES,
  LEVEL_CHOICES,
  PREPARE_MS,
  REASON_CHOICES,
  SUGGESTED_GOAL,
  type Answers,
  type FlowAction,
} from './flow';
import { MultiOptions, SingleOptions } from './Options';

interface ScreenProps {
  answers: Answers;
  dispatch: (a: FlowAction) => void;
}

const patch = (dispatch: ScreenProps['dispatch'], p: Partial<Answers>) => dispatch({ type: 'answer', patch: p });

export function WelcomeScreen() {
  return (
    <div className="onb-screen onb-screen--center">
      <p className="onb-brand">Permis Pocket</p>
      <MascotBubble mood="happy" size={168} layout="stack">
        Salut ! Je serai ton copilote pour le code de la route.
      </MascotBubble>
      <p className="onb-lede">De courtes leçons, quand tu veux, même sans réseau.</p>
    </div>
  );
}

export function ExamScreen({ answers, dispatch }: ScreenProps) {
  return (
    <div className="onb-screen">
      <MascotBubble mood="idle">Quand passes-tu l’examen ?</MascotBubble>
      <SingleOptions
        legend="Quand passes-tu l’examen ?"
        options={EXAM_CHOICES}
        value={answers.examWhen}
        onChange={(examWhen) => patch(dispatch, { examWhen })}
      />
    </div>
  );
}

export function LevelScreen({ answers, dispatch }: ScreenProps) {
  return (
    <div className="onb-screen">
      <MascotBubble mood="thinking">Quel est ton niveau ?</MascotBubble>
      <SingleOptions
        legend="Quel est ton niveau ?"
        options={LEVEL_CHOICES}
        value={answers.level}
        onChange={(level) => patch(dispatch, { level })}
      />
    </div>
  );
}

export function ReasonsScreen({ answers, dispatch }: ScreenProps) {
  return (
    <div className="onb-screen">
      <MascotBubble mood="happy">Pourquoi passes-tu le permis ? Tu peux en choisir plusieurs.</MascotBubble>
      <MultiOptions
        legend="Pourquoi passes-tu le permis ? Facultatif"
        options={REASON_CHOICES}
        values={answers.reasons}
        onToggle={(reason) => dispatch({ type: 'toggleReason', reason })}
      />
      <p className="onb-note">Facultatif. Ces réponses restent sur ton téléphone.</p>
    </div>
  );
}

export function NameScreen({ answers, dispatch }: ScreenProps) {
  return (
    <div className="onb-screen">
      <MascotBubble mood="happy">Comment t’appelles-tu ?</MascotBubble>
      <label className="onb-field">
        <span className="onb-field__label">Prénom (facultatif)</span>
        <input
          className="onb-field__input"
          type="text"
          value={answers.name}
          maxLength={NAME_MAX}
          autoComplete="given-name"
          enterKeyHint="next"
          onChange={(e) => patch(dispatch, { name: e.target.value })}
        />
      </label>
      <p className="onb-note">Pas de compte : ton prénom reste sur cet appareil.</p>
    </div>
  );
}

export function GoalScreen({ answers, dispatch }: ScreenProps) {
  const suggested = answers.examWhen ? SUGGESTED_GOAL[answers.examWhen] : undefined;
  return (
    <div className="onb-screen">
      <MascotBubble mood="proud">Quel est ton objectif quotidien ?</MascotBubble>
      <SingleOptions
        legend="Quel est ton objectif quotidien ?"
        options={GOAL_CHOICES}
        value={answers.goal}
        suggested={suggested}
        onChange={(goal) => patch(dispatch, { goal })}
      />
      <p className="onb-note">Tu pourras le changer à tout moment dans les réglages.</p>
    </div>
  );
}

/** Transient screen: 1.5 s of « preparation », then moves on by itself. */
export function PrepareScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, PREPARE_MS);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="onb-screen onb-screen--center">
      <MascotBubble mood="thinking" size={168} layout="stack">
        Préparation de ton parcours…
      </MascotBubble>
      <p className="onb-lede">Je choisis les thèmes qui te conviennent le mieux.</p>
      <div className="onb-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

const titleOf = (slug: string): string => COURSE_CATALOG.find((c) => c.slug === slug)?.title ?? slug;

const countdownText = (days: number): string =>
  days === 0 ? 'C’est aujourd’hui ou presque.' : `Environ ${days} jour${days > 1 ? 's' : ''} avant ton examen.`;

export function ReadyScreen({ answers, now }: { answers: Answers; now: number }) {
  const goal = GOAL_CHOICES.find((g) => g.value === answers.goal);
  const profile =
    answers.examWhen && answers.level ? buildProfile({ ...answers, examWhen: answers.examWhen, level: answers.level }, now) : null;
  const days = profile ? daysUntilExam(profile, now) : null;
  const name = answers.name.replace(/\s+/g, ' ').trim();
  return (
    <div className="onb-screen">
      <MascotBubble mood="celebrate">{name ? `Ton parcours est prêt, ${name}\u00a0!` : 'Ton parcours est prêt !'}</MascotBubble>
      <ul className="onb-recap">
        {days !== null && (
          <li className="onb-recap__item">
            <span className="onb-recap__big">{days}</span>
            <span>{countdownText(days)}</span>
          </li>
        )}
        {goal && (
          <li className="onb-recap__item">
            <span className="onb-recap__big">{answers.goal}</span>
            <span>XP par jour, soit {goal.label.replace(' par jour', '')} quotidiennes.</span>
          </li>
        )}
      </ul>
      {profile && (
        <section aria-labelledby="onb-themes" className="onb-themes">
          <h2 id="onb-themes" className="onb-themes__title">
            Pour bien démarrer
          </h2>
          <ol className="onb-themes__list">
            {profile.recommended.slice(0, 3).map((slug) => (
              <li key={slug}>{titleOf(slug)}</li>
            ))}
          </ol>
        </section>
      )}
      <InstallInvite />
    </div>
  );
}
