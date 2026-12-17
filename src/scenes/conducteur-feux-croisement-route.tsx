import {
  Actor, at, drive, laneCoord, par, polyline, Road, SceneFrame, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, Cone, NightTint } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feux de route et croisement',
  desc:
    'Vue de dessus, de nuit : sur une route de campagne non éclairée, une voiture bleue roule feux de route allumés (cône long) ; ' +
    'une voiture arrive en sens inverse ; la voiture bleue passe aux feux de croisement (cône court) avant de croiser.',
} as const;

const BLUE_X = laneCoord('N');
const RED_X = laneCoord('S');
const blue = polyline([[BLUE_X, 215], [BLUE_X, 50]]);
const red = polyline([[RED_X, 25], [RED_X, 145]]);
/** Beam lengths are schematic (not to scale): high beam about three times the dipped beam. */
const HIGH = 150;
const LOW = 45;

const STEPS = [
  par(
    drive('blue', blue, 7500, 'linear'),
    drive('red', red, 7500, 'linear'),
    at(3000, set('low', true)),
    at(6300, set('low', false)),
    at(3000, set('seen', true)),
    wait(7500),
  ),
] as const;

/** Oncoming car at night: dip the headlights before crossing, then high beams again. */
export default function ConducteurFeuxCroisementRoute({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const low = useValue(tl, 'low', false);
  const seen = useValue(tl, 'seen', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} size={1.2} />
      <Tree x={92} y={150} size={1} />
      <Tree x={300} y={70} size={1.2} />
      <Tree x={320} y={168} size={1} />
      <Tree x={110} y={212} size={0.9} />
      <Road arms={['N', 'S']} />
      <NightTint opacity={0.58} />
      <Actor id="red" initial={startPose(red)}>
        <Cone length={LOW} spread={22} />
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="blue" initial={startPose(blue)}>
        <Cone length={low ? LOW : HIGH} spread={low ? 22 : 26} />
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Caption x={74} y={178} lines={['Feux de route :', '100 m']} />
      <Caption x={284} y={178} lines={['Feux de croisement :', '30 m, sans éblouir']} visible={seen} tone="good" />
    </SceneFrame>
  );
}
