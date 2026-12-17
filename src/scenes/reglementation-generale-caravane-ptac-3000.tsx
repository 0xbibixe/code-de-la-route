import { PtacScene, type PtacConfig } from './mech-ptac';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voiture et caravane : somme des PTAC',
  desc: "Vue de dessus : une voiture familiale de PTAC 1 700 kg tracte une caravane de PTAC 1 300 kg ; un panneau affiche 1 700 + 1 300 = 3 000 kg et le conducteur est titulaire du permis B.",
} as const;

const CFG: PtacConfig = {
  ...meta,
  carColor: '#8a6fd6',
  carLabel: 'PTAC 1 700 kg',
  caravanLabel: 'PTAC 1 300 kg',
  sum: '1 700 + 1 300 = 3 000 kg',
  realText: '900 kg',
  realCaption: 'Poids réel :|ne compte pas',
  permit: 'Conducteur : permis B',
};

/** Car + caravan: the PTAC are added up (3 000 kg), the real load does not count. */
export default function CaravanePtac3000(props: SceneProps) {
  return <PtacScene cfg={CFG} {...props} />;
}
