import { Actor, Crosswalk, drive, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree, useTimeline, useValue, wait } from './kit';
import { Beam, Caption, Me, Night, Sidewalk } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Passage piéton de nuit',
  desc:
    "Vue de dessus, de nuit : une voiture aux feux de croisement ralentit et s'arrête avant un passage piétons tandis qu'un piéton en vêtement clair, éclairé par les phares, traverse.",
} as const;

const car = polyline([[-40, 135], [205, 135]]);
const walker = polyline([[240, 78], [240, 168]]);

const STEPS = [
  par(
    seq(drive('car', car, 4000, 'easeOut'), set('step', 1), wait(2000)),
    seq(wait(1800), lamp('car', 'brake', 4200)),
    seq(wait(1800), drive('ped', walker, 4200, 'linear')),
  ),
] as const;

/** At night the beams reveal the pedestrian; the driver slows down and stops. */
export default function ExemplesPassagePietonNuit({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#7fa85a">
      <Tree x={50} y={34} />
      <Tree x={320} y={36} size={1.1} />
      <Sidewalk y={74} />
      <Sidewalk y={150} />
      <Road layout="straight" />
      <Crosswalk x={240} y={120} angle={0} />
      <Night />
      <Actor id="car" initial={startPose(car)}>
        <Beam length={110} spread={26} opacity={0.75} />
        <Me />
      </Actor>
      <Actor id="ped" initial={{ ...startPose(walker), angle: 90 }}>
        <circle r={13} fill="#fff2a8" opacity={0.4} />
        <Pedestrian kind="adult" color={palette.white} />
      </Actor>
      <Caption x={92} y={8} lines={['Feux de croisement']} />
      <Caption x={92} y={36} lines={["Je m'arrête"]} visible={step >= 1} />
    </SceneFrame>
  );
}
