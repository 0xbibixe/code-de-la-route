import {
  Actor, at, Building, drive, lamp, palette, polyline, Road, SceneFrame, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle,
} from './kit';
import { BarrierArm, Caption, LANE_E, MeCar, RailLights, Railway, SaintAndrewCross } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Passage à niveau, feux clignotants et barrières qui descendent',
  desc: "Vue de dessus : votre voiture bleue arrive à un passage à niveau dont les feux rouges clignotent et dont les barrières descendent ; un train approche.",
} as const;

const TRACK_X = 180;
const STOP_X = 112;
const BAR_STEPS = 20;

const vPath = polyline([[24, LANE_E], [STOP_X, LANE_E]]);
const trainHead = polyline([[TRACK_X, -272], [TRACK_X, 128]]);
const trainTail = polyline([[TRACK_X, -356], [TRACK_X, 44]]);

const barrierSteps = Array.from({ length: BAR_STEPS + 1 }, (_, k) => at(1000 + k * 100, set('bar', k / BAR_STEPS)));
const flashSteps = Array.from({ length: 16 }, (_, k) => at(1000 + k * 450, set('phase', k % 2)));

const STEPS = [
  at(0, drive('v', vPath, 3000, 'easeOut')),
  at(1000, lamp('v', 'brake', 2000)),
  ...barrierSteps,
  ...flashSteps,
  at(1000, set('note', true)),
  at(4600, set('note2', true)),
  at(0, drive('head', trainHead, 8000, 'linear')),
  at(0, drive('tail', trainTail, 8000, 'linear')),
  at(8300, set('end', true)),
] as const;

/** Level crossing with closing barriers and flashing lights; the train comes only at the end. */
export default function PrioritesPnBarrieres({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const bar = useValue(tl, 'bar', 0);
  const phase = useValue(tl, 'phase', 0);
  const note = useValue(tl, 'note', false);
  const note2 = useValue(tl, 'note2', false);
  const lit = bar > 0 ? phase : -1;
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={64} height={30} color="#d8c9b8" />
      <Building x={282} y={192} width={70} height={40} color="#cfd6dc" />
      <Tree x={40} y={196} size={0.9} />
      <Tree x={118} y={62} size={0.8} />
      <Tree x={250} y={190} size={0.8} />
      <Road layout="straight" />
      <Railway x={TRACK_X} />
      <Sign x={58} y={168} shape="triangle" size={26} />
      <path d="M52 172 H64 M54 169 V175 M62 169 V175" stroke={palette.ink} strokeWidth={1.6} fill="none" />
      <SaintAndrewCross x={134} y={166} />
      <RailLights x={150} y={186} phase={lit} />
      <RailLights x={218} y={62} phase={lit === -1 ? -1 : 1 - lit} />
      <BarrierArm x={152} y={156} angle={90 - 180 * bar} length={42} />
      <BarrierArm x={208} y={84} angle={-90 + 180 * bar} length={42} />
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Actor id="tail" initial={startPose(trainTail)}>
        <Vehicle kind="train" color="#e5e5e5" />
      </Actor>
      <Actor id="head" initial={startPose(trainHead)}>
        <Vehicle kind="train" color="#ff4b4b" />
      </Actor>
      <Caption x={86} y={46} lines={['Feux clignotants', '+ barrières : arrêt']} visible={note} />
      <Caption x={272} y={10} lines={['Ne jamais', 'contourner']} visible={note2} />
    </SceneFrame>
  );
}
