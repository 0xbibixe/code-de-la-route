import { Actor, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { CallBadge, Caption, CrossOut, Fade, Hand, Shoulder, makeZoom, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Plaie grave au thorax avec objet planté',
  desc: "Vue de dessus : une victime assise, adossée à un véhicule accidenté, une tige métallique plantée dans le thorax ; un témoin à genoux lui parle sans la toucher et un autre téléphone.",
} as const;

const Z = makeZoom(230, 165, 1.7);
const VICTIM = { x: 234, y: 164 } as const;
const w1 = polyline([[248, 256], [248, 190]]);
const w2 = polyline([[128, 204], [178, 198]]);

const STEPS = [
  par(
    seq(wait(500), drive('w1', w1, 1000, 'easeOut'), set('talk', true), wait(2500), set('hand', true), wait(1600)),
    seq(wait(3000), drive('w2', w2, 1000, 'easeOut'), set('call', true), wait(1400)),
  ),
] as const;

/** Object embedded in the chest: do not remove it, keep the victim seated, call for help. */
export default function AccidentsSecoursPlaieThorax({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const talk = useValue(tl, 'talk', false);
  const hand = useValue(tl, 'hand', false);
  const call = useValue(tl, 'call', false);
  const callPt = Z.pt(178, 180);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
        <Road layout="straight" />
        <Shoulder y={150} height={50} />
        <Actor id="car" initial={pose(204, 164, -6)}>
          <Vehicle kind="car" color="#9aa0a6" />
        </Actor>
        <g transform={`translate(${VICTIM.x} ${VICTIM.y})`} data-testid="seated-victim">
          <Pedestrian kind="adult" color={palette.red} />
          <circle cx={6} cy={0} r={6.5} fill="#d6232f" opacity={0.45} />
          <circle cx={6} cy={0} r={6.5} fill="none" stroke="#d6232f" strokeWidth={1.6} />
          <circle cx={6} cy={0} r={2.2} fill={palette.gray} stroke={palette.text} strokeWidth={1} />
          <circle cx={5.3} cy={-0.7} r={0.8} fill={palette.white} />
        </g>
        <Actor id="w1" initial={startPose(w1)}>
          <Pedestrian kind="adult" color={palette.gold} />
        </Actor>
        <Fade visible={hand}>
          <Hand x={270} y={162} angle={180} />
        </Fade>
        <CrossOut x={268} y={158} visible={hand} size={6} />
        <Actor id="w2" initial={startPose(w2)}>
          <Pedestrian kind="adult" color={palette.purple} />
        </Actor>
      </g>
      <CallBadge x={callPt[0]} y={callPt[1]} visible={call} />
      <Caption x={180} y={28} lines={['Position assise']} tone="ok" />
      <Caption x={180} y={60} lines={["Ne pas retirer l'objet"]} tone="danger" visible={hand} />
      <Caption x={180} y={216} lines={['« Restez assis, les secours arrivent »']} tone="ok" visible={talk} />
    </SceneFrame>
  );
}
