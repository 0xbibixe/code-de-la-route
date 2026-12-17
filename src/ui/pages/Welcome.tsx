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
      <Mascot mood="happy" size={104} label="La mascotte te souhaite la bienvenue" />
      <h1 id="welcome-title" className="display">
        Bienvenue sur Permis Pocket
      </h1>
      <p className="lede">
        Prépare le code de la route en petites leçons de quelques minutes, où que tu sois, même sans réseau. Quel rythme te
        convient ?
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
