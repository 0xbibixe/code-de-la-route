import { Actor, drive, fade, par, pathFrom, Pedestrian, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Caption, Fade, Label, Officer, Tick, WarningTriangle } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Contrôle : gilet dans le coffre',
  desc: 'Vue de dessus : une voiture arrêtée par un agent ; le conducteur ouvre le coffre où se trouve le gilet.',
} as const;

const CAR = { x: 256, y: 174 } as const;
const WALK = pathFrom(254, 152).line(236, 146).line(196, 150).line(186, 172).build();

const STEPS = [
  par(
    seq(wait(300), fade('driver', 1, 300), drive('driver', WALK, 3000, 'easeInOut'), set('vest', true), wait(900), set('tri', true), wait(500), set('cap', true), wait(900)),
    seq(wait(2900), set('open', true)),
  ),
] as const;

function Trunk({ open }: { open: boolean }) {
  return (
    <g transform={`translate(${CAR.x} ${CAR.y}) scale(2)`} data-testid="trunk">
      <rect x={-18} y={-7} width={9} height={14} rx={1.5} fill={open ? '#2f343a' : 'none'} opacity={open ? 1 : 0} />
      <g style={{ opacity: open ? 1 : 0 }}>
        <polygon points="-18,-8 -27,-6 -27,6 -18,8" fill="#9aa2ab" stroke="#6f7780" strokeWidth={0.8} />
        <rect x={-16.5} y={-5} width={6} height={10} rx={1} fill="#ffe600" stroke="#c9b800" strokeWidth={0.6} />
        <path d="M-14.5 -5 V5 M-12.5 -5 V5" stroke="#c9b800" strokeWidth={0.7} />
      </g>
    </g>
  );
}

/** Roadside check: the officer stands at the driver door; the vest is in the open boot, the triangle on the rear shelf. */
export default function ControleGilet({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const open = useValue(tl, 'open', false);
  const vest = useValue(tl, 'vest', false);
  const tri = useValue(tl, 'tri', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={30} y={30} size={1.1} />
      <Tree x={320} y={26} size={0.9} />
      <Road layout="straight" />
      <rect x={0} y={150} width={360} height={46} fill="#7d858f" />
      <line x1={0} y1={150} x2={360} y2={150} stroke={palette.white} strokeWidth={2} />
      <g transform={`translate(${CAR.x} ${CAR.y}) scale(2)`}>
        <Vehicle kind="car" color="#9aa2ab" />
      </g>
      <Trunk open={open} />
      <g transform={`translate(${CAR.x - 10} ${CAR.y})`}>
        <WarningTriangle x={0} y={0} size={5} />
      </g>
      <Officer x={266} y={134} angle={90} />
      <Actor id="driver" initial={startPose(WALK)} initialOpacity={0}>
        <Pedestrian kind="adult" color={palette.blue} />
      </Actor>
      <Fade visible={vest}>
        <line x1={214} y1={134} x2={226} y2={170} stroke={palette.ink} strokeWidth={1.5} strokeDasharray="3 3" />
        <Label x={212} y={124} text="Gilet" size={12} />
      </Fade>
      <Fade visible={tri}>
        <line x1={CAR.x - 10} y1={CAR.y} x2={300} y2={126} stroke={palette.ink} strokeWidth={1.5} strokeDasharray="3 3" />
        <Label x={298} y={116} text="Triangle" size={12} />
        <Tick x={340} y={116} size={7} />
      </Fade>
      <Caption lines={['Gilet hors de portée de main']} visible={cap} />
    </SceneFrame>
  );
}
