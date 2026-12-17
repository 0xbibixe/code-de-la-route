import { useState } from 'react';
import { Button } from '../components/Button';
import { ChoiceGroup, type ChoiceOption } from '../components/Choice';
import { Mascot } from '../components/Mascot';

export const GOAL_CHOICES: readonly ChoiceOption<number>[] = [
  { value: 10, label: 'Tranquille', hint: '10 XP, environ 5 minutes par jour' },
  { value: 30, label: 'Régulier', hint: '30 XP, environ 15 minutes par jour' },
  { value: 50, label: 'Intense', hint: '50 XP, environ 25 minutes par jour' },
];

/** First-run screen: pick a daily goal, then land on Home. */
export function Welcome({ initialGoal, onDone }: { initialGoal: number; onDone: (goal: number) => void }) {
  const [goal, setGoal] = useState(GOAL_CHOICES.some((c) => c.value === initialGoal) ? initialGoal : 30);
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <Mascot mood="happy" size={104} label="Étincelle, la mascotte, te souhaite la bienvenue" />
      <h1 id="welcome-title" className="display">
        Bienvenue sur Pocket Academy
      </h1>
      <p className="lede">
        Les cours de Claude Academy en petites leçons de quelques minutes, pour préparer les quiz officiels depuis ton
        téléphone. Quel rythme te convient ?
      </p>
      <ChoiceGroup legend="Objectif quotidien" options={GOAL_CHOICES} value={goal} onChange={setGoal} layout="stack" />
      <div className="welcome__cta">
        <Button variant="primary" block onClick={() => onDone(goal)}>
          Commencer
        </Button>
        <p className="fine">Tu pourras changer d’objectif à tout moment dans les réglages.</p>
      </div>
    </section>
  );
}
