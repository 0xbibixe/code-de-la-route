import { Actor, Crosswalk, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { CallBadge, Caption, Fade, Hand, Lying, Pulse, Shoulder, makeZoom, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Piéton renversé, inconscient mais qui respire',
  desc: "Vue de dessus : un piéton allongé sur le dos sur un passage piéton, une voiture arrêtée à deux mètres, un témoin à genoux près de sa tête, un second témoin au téléphone.",
} as const;

const CROSS_X = 190;
const VICTIM = { x: 190, y: 108 } as const;
const Z = makeZoom(218, 110, 1.7);
const w1Path = polyline([[CROSS_X, 20], [CROSS_X, 78]]);
const w2Path = polyline([[345, 120], [252, 120]]);

const STEPS = [
  set('breath', true),
  par(
    seq(wait(1000), drive('w1', w1Path, 1000, 'easeOut'), set('hands', true), wait(1000), set('legend', true)),
    seq(wait(3000), drive('w2', w2Path, 1700, 'easeOut'), set('call', true)),
    seq(wait(7800), set('breath', false)),
  ),
  wait(200),
] as const;

/** Unconscious but breathing after a collision: on the back, head tilted gently, rescue called. */
export default function AccidentsSecoursPietonInconscient({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const breath = useValue(tl, 'breath', true);
  const hands = useValue(tl, 'hands', false);
  const call = useValue(tl, 'call', false);
  const legend = useValue(tl, 'legend', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
      <Shoulder y={60} height={30} />
      <Shoulder y={150} height={30} />
      <Road layout="straight" />
      <Crosswalk x={CROSS_X} y={120} angle={0} />
      <Vehicle kind="car" color="#9aa0a6" pose={pose(CROSS_X - 7 - 16 - 18, 135, 0)} />
      <g transform={`translate(${VICTIM.x} ${VICTIM.y}) rotate(-90)`}>
        <Lying color={palette.red} scale={0.95} />
      </g>
      <Pulse active={breath} to={1.18} period={1.1}>
        <ellipse cx={VICTIM.x} cy={VICTIM.y - 2} rx={9} ry={5.5} fill="none" stroke={palette.white} strokeWidth={2.2} opacity={0.9} />
      </Pulse>
      <Actor id="w1" initial={startPose(w1Path)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Fade visible={hands}>
        <Hand x={VICTIM.x - 1} y={VICTIM.y - 20} angle={90} />
        <Hand x={VICTIM.x + 1} y={VICTIM.y - 13} angle={90} />
      </Fade>
      <Actor id="w2" initial={startPose(w2Path)}>
        <Pedestrian kind="adult" color={palette.gold} />
      </Actor>
      </g>
      <CallBadge x={Z.pt(292, 100)[0]} y={Z.pt(292, 100)[1]} label="15 / 18 / 112" visible={call} />
      <Caption x={268} y={40} lines={['Il respire : le', 'thorax se soulève']} tone="ok" visible={legend} />
    </SceneFrame>
  );
}
