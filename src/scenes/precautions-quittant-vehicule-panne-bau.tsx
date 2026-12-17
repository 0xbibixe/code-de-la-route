import { Actor, blink, drive, fade, par, polyline, Pedestrian, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Caption, Guardrail, HazardHalo, Lanes, laneY, Me, WarningTriangle } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panne sur la bande d’arrêt d’urgence',
  desc:
    'Vue de dessus : une voiture en panne s’est arrêtée sur la bande d’arrêt d’urgence d’une autoroute, feux de détresse allumés, un triangle posé derrière elle ; les voitures passent sur la voie de droite.',
} as const;

const TOP = 62;
const RIGHT = laneY(TOP, 1);
const BAU_Y = TOP + 60 + 11;
const CAR_X = 205;
const carPath = polyline([[CAR_X - 1, BAU_Y], [CAR_X, BAU_Y]]);
const passing = polyline([[-40, RIGHT], [317, RIGHT]]);
const truck = polyline([[-150, RIGHT], [207, RIGHT]]);
const adultPath = polyline([[CAR_X + 4, BAU_Y + 14], [CAR_X + 8, 176], [CAR_X - 10, 200]]);
const childPath = polyline([[CAR_X + 14, BAU_Y + 14], [CAR_X + 22, 178], [CAR_X + 8, 204]]);

const STEPS = [
  par(
    blink('me', 'hazard', 6000),
    drive('car', passing, 6000, 'linear'),
    drive('truck', truck, 6000, 'linear'),
    seq(wait(1200), par(fade('adult', 1, 150), fade('child', 1, 150), drive('adult', adultPath, 2800, 'linear'), drive('child', childPath, 2800, 'linear'))),
  ),
] as const;

/** Breakdown on the hard shoulder: out of the lanes, hazard lights, triangle, occupants behind the barrier. */
export default function PanneBau({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={200} size={0.9} />
      <Tree x={320} y={196} />
      <Tree x={120} y={24} size={0.8} />
      <Guardrail y={52} />
      <Lanes top={TOP} count={2} bau={22} />
      <Guardrail y={146} />
      <WarningTriangle x={CAR_X - 70} y={BAU_Y} />
      <Actor id="me" initial={startPose(carPath)}>
        <HazardHalo visible />
        <Me />
      </Actor>
      <Actor id="truck" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#f4f4f4" />
      </Actor>
      <Actor id="car" initial={startPose(passing)}>
        <Vehicle kind="car" color="#9aa3ad" />
      </Actor>
      <Actor id="adult" initial={startPose(adultPath)} initialOpacity={0}>
        <Pedestrian kind="adult" color="#7a4bd1" />
      </Actor>
      <Actor id="child" initial={startPose(childPath)} initialOpacity={0}>
        <Pedestrian kind="child" />
      </Actor>
      <Caption x={180} y={10} lines={['Nécessité absolue']} />
    </SceneFrame>
  );
}
