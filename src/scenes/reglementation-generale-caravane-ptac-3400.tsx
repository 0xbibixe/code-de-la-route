import { PtacScene, type PtacConfig } from './mech-ptac';
import type { SceneProps } from './types';

export const meta = {
  title: 'Caravane et voiture : PTAC 2 400 + 1 000',
  desc: "Vue de dessus : une voiture de PTAC 2 400 kg tracte une caravane de PTAC 1 000 kg ; un panneau indique 2 400 + 1 000 = 3 400 kg.",
} as const;

const CFG: PtacConfig = {
  ...meta,
  carColor: '#8a6fd6',
  carLabel: 'PTAC 2 400 kg',
  caravanLabel: 'PTAC 1 000 kg',
  sum: '2 400 + 1 000 = 3 400 kg',
  realText: '2 700 kg',
  realCaption: 'Poids réel de l\u2019ensemble|(ne compte pas)',
  permit: 'Permis B',
};

/** Car + caravan: the PTAC sum is 3 400 kg, the real weight of the rig is greyed out. */
export default function CaravanePtac3400(props: SceneProps) {
  return <PtacScene cfg={CFG} {...props} />;
}
