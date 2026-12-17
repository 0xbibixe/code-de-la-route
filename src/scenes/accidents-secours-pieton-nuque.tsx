import { Actor, Crosswalk, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { CallBadge, Caption, CrossOut, Fade, Flash, Hand, Lying, Shoulder, Wobble, makeZoom, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Piéton heurté, douleur à la nuque',
  desc: "Vue de dessus : un piéton allongé sur le dos près d'un passage piéton, conscient, une main sur la nuque ; un témoin à genoux lui parle, une voiture arrêtée à quelques mètres.",
} as const;

const Z = makeZoom(205, 112, 1.6);
const VICTIM = { x: 218, y: 110 } as const;
const w1 = polyline([[340, 106], [240, 106]]);
const w2 = polyline([[84, 62], [150, 70]]);

const STEPS = [
  par(
    seq(wait(800), drive('w1', w1, 1200, 'easeOut'), set('talk', true), wait(1800), set('try', true), wait(1000), set('try', false), wait(300), set('barred', true), wait(1700)),
    seq(wait(5200), drive('w2', w2, 1000, 'easeOut'), set('call', true), wait(1200)),
  ),
] as const;

/** Struck pedestrian with neck pain: do not move him, calm him, have help called. */
export default function AccidentsSecoursPietonNuque({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const talk = useValue(tl, 'talk', false);
  const attempt = useValue(tl, 'try', false);
  const barred = useValue(tl, 'barred', false);
  const call = useValue(tl, 'call', false);
  const callPt = Z.pt(150, 58);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
        <Shoulder y={60} height={30} />
        <Shoulder y={150} height={30} />
        <Road layout="straight" />
        <Crosswalk x={200} y={120} angle={0} />
        <Vehicle kind="car" color="#9aa0a6" pose={pose(167, 135, 0)} />
        <Wobble active={attempt}>
          <g transform={`translate(${VICTIM.x} ${VICTIM.y}) rotate(-90)`}>
            <Lying color={palette.red} scale={0.95} />
          </g>
        </Wobble>
        <Hand x={VICTIM.x - 3} y={VICTIM.y - 8} angle={90} />
        <Flash x={VICTIM.x + 12} y={VICTIM.y - 16} visible size={0.55} />
        <Actor id="w1" initial={startPose(w1)}>
          <Pedestrian kind="adult" color={palette.gold} />
        </Actor>
        <Fade visible={talk}>
          <Hand x={VICTIM.x + 8} y={VICTIM.y - 5} angle={180} />
        </Fade>
        <Fade visible={barred}>
          <path d="M226 90 Q240 78 250 88" fill="none" stroke={palette.green} strokeWidth={3} strokeLinecap="round" />
          <polygon points="246,81 254,90 244,92" fill={palette.green} />
        </Fade>
        <CrossOut x={238} y={82} visible={barred} size={6} />
        <Actor id="w2" initial={startPose(w2)}>
          <Pedestrian kind="adult" color={palette.purple} />
        </Actor>
      </g>
      <CallBadge x={callPt[0]} y={callPt[1]} visible={call} />
      <Caption x={256} y={34} lines={['« Ne bougez pas la tête »']} tone="ok" visible={talk} />
      <Caption x={92} y={214} lines={['Douleur à la nuque']} tone="danger" />
      <Caption x={262} y={214} lines={['Ne pas mobiliser']} tone="ok" visible={barred} />
    </SceneFrame>
  );
}
