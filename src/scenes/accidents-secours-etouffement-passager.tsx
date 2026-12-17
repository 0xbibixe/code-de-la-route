import { Actor, drive, palette, par, Pedestrian, polyline, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait, fade } from './kit';
import { Caption, Door, Fade, Flash, Hand, makeZoom, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Passager qui s'étouffe dans une voiture à l'arrêt",
  desc: "Vue de dessus : une voiture à l'arrêt, portière passager ouverte ; le passager, penché en avant, se tient la gorge et un témoin placé sur son côté, derrière lui, lève la main.",
} as const;

const Z = makeZoom(172, 105, 1.7);
const CAR = { x: 160, y: 80 } as const;
const PASSENGER = { x: 160, y: 114 } as const;
const arrive = polyline([[262, 100], [184, 106]]);
const face = polyline([[184, 106], [180, 110]]);
const token = polyline([[PASSENGER.x, PASSENGER.y + 9], [PASSENGER.x + 2, PASSENGER.y + 38]]);
const RESCUER = { x: 180, y: 110 } as const;

/** slap: 0 = none, odd = hand raised, even = hand strikes the back. */
const STEPS = [
  fade('token', 0, 1),
  par(
    seq(wait(1000), drive('rescuer', arrive, 1000, 'easeOut'), drive('rescuer', face, 100, 'linear'), set('support', true), wait(900),
      set('slap', 1), wait(400), set('slap', 2), wait(300), set('slap', 3), wait(400), set('slap', 4), wait(300), set('slap', 5), wait(400), set('slap', 6),
      wait(700), fade('token', 1, 150), drive('token', token, 600, 'easeOut'), wait(500)),
  ),
] as const;

/** Total obstruction in a conscious adult: lean him forward, up to five back blows between the shoulder blades. */
export default function AccidentsSecoursEtouffementPassager({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const support = useValue(tl, 'support', false);
  const slap = useValue(tl, 'slap', 0);
  const raised = slap % 2 === 1;
  const hit = slap > 0 && slap % 2 === 0;
  const hand = raised ? [172, 97] : [164, 108];
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#6f7680">
      <g transform={Z.transform}>
        <rect x={124} y={62} width={72} height={42} fill="none" stroke={palette.white} strokeWidth={1.6} opacity={0.8} />
        <Actor id="car" initial={pose(CAR.x, CAR.y)}>
          <Vehicle kind="car" color="#9aa0a6" />
        </Actor>
        <Door x={CAR.x + 10} y={CAR.y + 9} open dir={-1} angleOpen={-60} length={13} />
        <g transform={`translate(${PASSENGER.x} ${PASSENGER.y}) rotate(90)`}>
          <g transform="scale(1.3 1)">
            <Pedestrian kind="adult" color={palette.gold} />
          </g>
        </g>
        <Hand x={158} y={123} angle={-90} />
        <g data-testid="throat-icon" transform="translate(133 117)">
          <circle r={9} fill={palette.white} stroke={palette.red} strokeWidth={2} />
          <path d="M-4.5 -3.5 h9 v5 h-5 l-2.6 2.8 v-2.8 h-1.4 z" fill={palette.text} />
          <line x1={-6.4} y1={6.4} x2={6.4} y2={-6.4} stroke={palette.red} strokeWidth={2.2} strokeLinecap="round" />
        </g>
        <Actor id="rescuer" initial={startPose(arrive)}>
          <Pedestrian kind="adult" color={palette.blue} />
        </Actor>
        <Fade visible={support}>
          <line x1={RESCUER.x - 3} y1={RESCUER.y + 2} x2={166} y2={121} stroke={palette.blue} strokeWidth={4.4} strokeLinecap="round" />
          <circle cx={165} cy={121} r={3} fill="#7a4b2a" />
        </Fade>
        <Fade visible={slap > 0}>
          <line x1={RESCUER.x - 2} y1={RESCUER.y - 3} x2={hand[0] ?? 164} y2={hand[1] ?? 108} stroke={palette.blue} strokeWidth={4.4} strokeLinecap="round" />
          <circle cx={hand[0]} cy={hand[1]} r={3.2} fill="#7a4b2a" stroke="#5a3519" strokeWidth={0.8} />
        </Fade>
        <Flash x={160} y={107} visible={hit} size={0.55} />
        <Actor id="token" initial={startPose(token)} initialOpacity={0}>
          <circle r={3.2} fill={palette.gold} stroke="#b88a00" strokeWidth={1} />
        </Actor>
      </g>
      <Caption x={100} y={36} lines={['Obstruction totale']} tone="danger" />
      <Caption x={262} y={172} lines={['Ne peut ni parler ni tousser']} tone="danger" />
      <Caption x={180} y={216} lines={['1 à 5 claques entre les omoplates']} tone="ok" visible={slap > 0} />
    </SceneFrame>
  );
}
