import { palette } from './kit';
import { Overtake } from './conducteur-kit/overtake';
import type { SceneProps } from './types';

export const meta = {
  title: 'Dépasser un cycliste hors agglomération',
  desc:
    "Vue de dessus : sur une route hors agglomération, une voiture bleue dépasse un cycliste en se déportant à gauche ; " +
    "un trait indique l'écart latéral de 1,5 m.",
} as const;

/** Overtaking a cyclist outside built-up areas: keep at least 1.5 m sideways (1 m in town). */
export default function ConducteurCyclisteDepassement(props: SceneProps) {
  return (
    <Overtake
      {...props}
      title={meta.title}
      desc={meta.desc}
      carColor={palette.blue}
      legend={['Hors agglomération : 1,5 m ;', 'en agglomération : 1 m']}
    />
  );
}
