import { palette } from './kit';
import { Overtake } from './conducteur-kit/overtake';
import type { SceneProps } from './types';

export const meta = {
  title: "Dépassement d'un cycliste hors agglomération",
  desc:
    'Vue de dessus : sur une route départementale hors agglomération, un cycliste roule à droite, une voiture se déporte à gauche ' +
    "pour le dépasser, aucun véhicule en sens inverse, un trait d'écart latéral est visible.",
} as const;

/** Same manoeuvre, clear oncoming lane: at least 1.5 m sideways outside built-up areas. */
export default function ConducteurCyclisteHorsAgglo(props: SceneProps) {
  return (
    <Overtake
      {...props}
      title={meta.title}
      desc={meta.desc}
      carColor={palette.red}
      legend={['Hors agglomération :', 'au moins 1,5 m']}
      clearRoad
    />
  );
}
