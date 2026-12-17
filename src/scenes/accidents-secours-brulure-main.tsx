import { Actor, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Fade, Shoulder, Smoke, WaterPour, makeZoom, pose } from './accidents-secours-parts';
import { FONT_FAMILY } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Brûlure simple de la main : refroidir à l\u2019eau',
  desc: "Vue de dessus : au bord d'une route, un conducteur debout tient sa main sous un filet d'eau tiré d'une bouteille que lui verse un témoin ; son véhicule fumant est garé derrière lui.",
} as const;

const Z = makeZoom(190, 168, 1.5);
const DRIVER = { x: 206, y: 172 } as const;
const HAND = { x: 224, y: 172 } as const;
const walk = polyline([[330, 172], [262, 172]]);

const STEPS = [
  set('min', 0),
  par(
    seq(drive('w', walk, 1800, 'easeOut'), set('pour', true), wait(200),
      set('min', 1), wait(800), set('min', 3), wait(1000), set('min', 5), wait(1000), set('min', 10), wait(1000), set('min', 15), wait(1000), set('min', 20), wait(500)),
  ),
] as const;

/** Elapsed-time gauge (minutes of cooling) with the 10 and 20 minute marks. */
function MinutesBar({ x, y, min, visible }: { x: number; y: number; min: number; visible: boolean }) {
  const barW = 130;
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`} data-testid="minutes-bar">
        <rect x={-108} y={-17} width={216} height={34} rx={17} fill={palette.white} stroke={palette.blue} strokeWidth={2} />
        <text x={-92} y={0.5} dominantBaseline="central" fontSize={14} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>
          {min} min
        </text>
        <rect x={-18} y={-6} width={barW} height={9} rx={4.5} fill={palette.grayLight} />
        <rect x={-18} y={-6} width={(barW * min) / 20} height={9} rx={4.5} fill={palette.blue} />
        <line x1={-18 + barW / 2} y1={-8} x2={-18 + barW / 2} y2={5} stroke={palette.text} strokeWidth={1.5} />
        <text x={-18 + barW / 2} y={12} textAnchor="middle" fontSize={11} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>10</text>
        <text x={-18 + barW + 12} y={0.5} dominantBaseline="central" fontSize={11} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>20</text>
      </g>
    </Fade>
  );
}

/** A simple burn: cool the hand under running tempered water, gently, for at least 10 minutes. */
export default function AccidentsSecoursBrulureMain({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const pour = useValue(tl, 'pour', false);
  const min = useValue(tl, 'min', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
        <Road layout="straight" />
        <Shoulder y={150} height={50} />
        <Actor id="car" initial={pose(100, 168, 8)}>
          <Vehicle kind="car" color="#9aa0a6" />
        </Actor>
        <Smoke x={124} y={150} level={1} />
        <g transform={`translate(${DRIVER.x} ${DRIVER.y})`}>
          <Pedestrian kind="adult" color={palette.gold} />
        </g>
        <line x1={DRIVER.x + 4} y1={DRIVER.y} x2={HAND.x - 3} y2={HAND.y} stroke={palette.gold} strokeWidth={4.4} strokeLinecap="round" />
        <circle cx={HAND.x} cy={HAND.y} r={4.4} fill="#e8605a" stroke="#a83a35" strokeWidth={1} />
        <circle cx={HAND.x + 1.2} cy={HAND.y - 1.2} r={1.3} fill={palette.white} />
        <Actor id="w" initial={startPose(walk)}>
          <Pedestrian kind="adult" color={palette.blue} />
        </Actor>
        <WaterPour x={HAND.x} y={HAND.y} from={[HAND.x + 14, HAND.y]} active={pour} />
        <Fade visible={pour}>
          <rect x={HAND.x + 12} y={HAND.y - 3.4} width={14} height={6.8} rx={3} fill="#bfe9fd" stroke={palette.blue} strokeWidth={1} />
          <rect x={HAND.x + 10} y={HAND.y - 2} width={3} height={4} rx={1} fill={palette.white} />
        </Fade>
      </g>
      <MinutesBar x={180} y={26} min={min} visible />
      <Caption x={180} y={196} lines={['Eau tempérée, faible pression']} tone="ok" />
      <Caption x={180} y={222} lines={['Au moins 10 minutes, idéalement 20']} tone="ok" visible={min >= 5} />
    </SceneFrame>
  );
}
