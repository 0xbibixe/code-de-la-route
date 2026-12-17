import { Actor, Building, drive, laneCoord, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Leader, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feux tricolores en panne : jaune clignotant',
  desc: 'Carrefour sans panneau dont les feux clignotent en jaune au centre. Une voiture bleue laisse passer une voiture rouge venant de la droite, puis s’engage prudemment.',
} as const;

const LANE_N = laneCoord('N');
const LANE_W = laneCoord('W');
const egoApproach = polyline([[LANE_N, 300], [LANE_N, 178]]);
const egoGo = polyline([[LANE_N, 178], [LANE_N, 36]]);
const redPass = polyline([[450, LANE_W], [34, LANE_W]]);
const waitingPed = polyline([[138, 164], [138, 164]]);

const STEPS = [
  par(
    seq(drive('ego', egoApproach, 3000, 'easeOut'), wait(1700), set('go', true), drive('ego', egoGo, 2200, 'easeIn')),
    seq(wait(700), set('prio', true), wait(500), drive('red', redPass, 4400, 'linear')),
    lamp('ego', 'brake', 3000),
  ),
  wait(200),
] as const;

/** Traffic lights out of order (flashing amber): ordinary priority to the right applies. */
export default function SignalisationFeuJauneClignotant({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const prio = useValue(tl, 'prio', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={108} height={40} />
      <Building x={18} y={186} width={90} height={46} color="#d8c9b8" />
      <Building x={250} y={190} width={90} height={42} color="#cfd6dc" />
      <Tree x={330} y={150} size={0.8} />
      <Tree x={26} y={112} size={0.9} />
      <Road layout="cross" />
      <TrafficLight x={222} y={166} state="blinking" />
      <TrafficLight x={226} y={76} state="blinking" />
      <TrafficLight x={134} y={76} state="blinking" />
      <Actor id="wait" initial={startPose(waitingPed)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="red" initial={startPose(redPass)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="ego" initial={startPose(egoApproach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[100, 58]} to={[128, 74]} />
      <Tag x={66} y={34} lines={['Jaune clignotant', 'au milieu :', 'prudence']} />
      <Leader from={[296, 76]} to={[262, 106]} visible={prio} />
      <Tag x={300} y={62} lines={['Priorité', 'à droite']} visible={prio} />
    </SceneFrame>
  );
}
