import { Actor, drive, lamp, par, pathFrom, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, wait, palette } from './kit';
import { DriverHead, Fade, Forbidden, Guardrail, Lanes, laneY, Me, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Arrêt sur la bande d'arrêt d'urgence",
  desc: "Vue de dessus : une voiture ralentit et s'immobilise sur la bande d'arrêt d'urgence, le conducteur téléphone.",
} as const;

const TOP = 62;
const RIGHT = laneY(TOP, 1);
const BAU_Y = TOP + 60 + 11;
const STOP_X = 200;
const mePath = pathFrom(-30, RIGHT).line(55, RIGHT).curve(90, RIGHT, 105, BAU_Y, 140, BAU_Y).line(STOP_X, BAU_Y).build();

const STEPS = [
  par(
    seq(par(drive('me', mePath, 3600, 'easeOut'), lamp('me', 'brake', 3600)), set('step', 1)),
    seq(wait(3800), set('step', 2)),
  ),
  wait(1200),
] as const;

function Phone({ x, y }: { x: number; y: number }) {
  return (
    <g data-testid="phone">
      <circle cx={x} cy={y} r={15} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
      <rect x={x - 5} y={y - 9} width={10} height={18} rx={2.4} fill={palette.ink} />
      <rect x={x - 3.4} y={y - 6.5} width={6.8} height={10} rx={1} fill={palette.blue} />
      <circle cx={x} cy={y + 6.4} r={1} fill={palette.white} />
    </g>
  );
}

/** Stopping on the hard shoulder with nothing wrong: forbidden, it is for absolute necessity only. */
export default function LaRouteArretBau({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={186} size={0.9} />
      <Tree x={320} y={196} />
      <Tree x={120} y={30} size={0.8} />
      <Guardrail y={52} />
      <Lanes top={TOP} count={2} bau={22} />
      <Actor id="me" initial={startPose(mePath)}>
        <Me />
        <DriverHead />
      </Actor>
      <Fade visible={step >= 1}>
        <line x1={STOP_X} y1={BAU_Y + 14} x2={STOP_X} y2={BAU_Y + 28} stroke={palette.gray} strokeWidth={2} strokeDasharray="3 3" />
        <Phone x={STOP_X} y={BAU_Y + 44} />
      </Fade>
      <Forbidden x={STOP_X + 40} y={BAU_Y} visible={step >= 2} />
      <Tag x={180} y={200} text="Pas de nécessité absolue : arrêt interdit" visible={step >= 2} />
    </SceneFrame>
  );
}
