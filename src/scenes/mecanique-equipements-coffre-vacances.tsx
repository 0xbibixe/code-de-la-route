import { Actor, drive, fade, palette, par, polyline, SceneFrame, seq, useTimeline, wait } from './kit';
import { Mark, Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Charger le coffre avant les vacances',
  desc: 'Vue de dessus : voiture familiale coffre ouvert, valises lourdes placées au fond et au plus bas, sacs légers au-dessus, plage arrière dégagée',
} as const;

// Side cut-away (clearer than a top view): hatchback facing right, boot open on the left.
const FLOOR_Y = 174;
const SHELF_Y = 126;
const BOOT_X = 66;

const suitcase1 = polyline([[16, 188], [BOOT_X + 44, FLOOR_Y - 11]]);
const suitcase2 = polyline([[16, 188], [BOOT_X + 16, FLOOR_Y - 11]]);
const bag1 = polyline([[16, 188], [BOOT_X + 46, FLOOR_Y - 28]]);
const bag2 = polyline([[16, 188], [BOOT_X + 18, FLOOR_Y - 28]]);
const sackUp = polyline([[16, 188], [BOOT_X + 30, SHELF_Y - 9]]);
const sackDown = polyline([[BOOT_X + 30, SHELF_Y - 9], [16, 188]]);
const roofBox = polyline([[200, 84], [296, 206]]);

const STEPS = [
  par(
    seq(fade('s1', 1, 1), drive('s1', suitcase1, 900, 'easeInOut')),
    seq(wait(950), fade('s2', 1, 1), drive('s2', suitcase2, 900, 'easeInOut')),
    seq(wait(2000), fade('b1', 1, 1), drive('b1', bag1, 900, 'easeInOut')),
    seq(wait(2900), fade('b2', 1, 1), drive('b2', bag2, 900, 'easeInOut')),
    seq(wait(4000), fade('sack', 1, 1), drive('sack', sackUp, 800, 'easeInOut'), wait(300), drive('sack', sackDown, 700, 'easeInOut'), fade('sack', 0, 1)),
    seq(wait(5400), drive('box', roofBox, 1500, 'easeInOut')),
  ),
  wait(400),
] as const;

function Luggage({ w, h, color }: { w: number; h: number; color: string }) {
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={color} stroke="#2b2f36" strokeWidth={1.2} strokeOpacity={0.5} />
      <line x1={-w / 2 + 5} y1={-h / 2} x2={-w / 2 + 5} y2={h / 2} stroke="#ffffff" strokeWidth={1.2} opacity={0.4} />
      <line x1={w / 2 - 5} y1={-h / 2} x2={w / 2 - 5} y2={h / 2} stroke="#ffffff" strokeWidth={1.2} opacity={0.4} />
    </g>
  );
}

/** Loading the boot: heavy low, weight spread out, nothing heavy on the parcel shelf, empty roof box removed. */
export default function CoffreVacances({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#cfeaff">
      <rect y={190} width={360} height={50} fill="#d9d9d9" />
      <rect y={186} width={360} height={5} fill="#b9b9b9" />
      <g data-testid="house">
        <rect x={282} y={70} width={78} height={116} fill="#f1d9b5" />
        <polygon points="274,72 321,40 368,72" fill="#c9684a" />
        <rect x={300} y={140} width={24} height={46} fill="#8a5a3a" />
        <rect x={296} y={96} width={22} height={20} fill="#d4effc" />
      </g>
      <g data-testid="car-side">
        <path d={`M${BOOT_X - 14} 178 L${BOOT_X - 14} 124 Q${BOOT_X - 14} 112 ${BOOT_X} 108 L${BOOT_X + 36} 96 Q${BOOT_X + 52} 88 ${BOOT_X + 78} 88 L${BOOT_X + 140} 88 Q${BOOT_X + 170} 90 ${BOOT_X + 186} 118 L${BOOT_X + 232} 128 Q${BOOT_X + 246} 132 ${BOOT_X + 246} 150 L${BOOT_X + 246} 178 Z`} fill="#9aa1ab" stroke="#6c747f" strokeWidth={2} />
        <rect x={BOOT_X} y={SHELF_Y} width={66} height={FLOOR_Y + 4 - SHELF_Y} fill="#e9edf1" stroke="#6c747f" strokeWidth={1.4} />
        <rect x={BOOT_X + 66} y={SHELF_Y - 4} width={36} height={50} rx={6} fill="#6c747f" />
        <rect x={BOOT_X + 100} y={96} width={90} height={32} rx={6} fill="#d4effc" />
        <line x1={BOOT_X} y1={SHELF_Y} x2={BOOT_X + 66} y2={SHELF_Y} stroke="#b9770e" strokeWidth={3} />
        <circle cx={BOOT_X + 28} cy={182} r={16} fill="#2b2f36" /><circle cx={BOOT_X + 28} cy={182} r={6} fill="#afafaf" />
        <circle cx={BOOT_X + 196} cy={182} r={16} fill="#2b2f36" /><circle cx={BOOT_X + 196} cy={182} r={6} fill="#afafaf" />
        <line x1={BOOT_X - 14} y1={104} x2={BOOT_X - 40} y2={64} stroke="#6c747f" strokeWidth={5} strokeLinecap="round" />
      </g>
      <g data-testid="roof-box">
        <Actor id="box" initial={{ x: 200, y: 84, angle: 0 }}>
          <rect x={-46} y={-9} width={92} height={18} rx={9} fill="#2b2f36" />
          <rect x={-40} y={-5} width={80} height={4} rx={2} fill="#4b5560" />
        </Actor>
      </g>
      <Actor id="s1" initial={{ x: 16, y: 188, angle: 0 }} initialOpacity={0}><Luggage w={28} h={22} color="#1f3a5f" /></Actor>
      <Actor id="s2" initial={{ x: 16, y: 188, angle: 0 }} initialOpacity={0}><Luggage w={26} h={22} color="#7b2d3b" /></Actor>
      <Actor id="b1" initial={{ x: 16, y: 188, angle: 0 }} initialOpacity={0}><Luggage w={24} h={12} color={palette.orange} /></Actor>
      <Actor id="b2" initial={{ x: 16, y: 188, angle: 0 }} initialOpacity={0}><Luggage w={22} h={12} color={palette.green} /></Actor>
      <Actor id="sack" initial={{ x: 16, y: 188, angle: 0 }} initialOpacity={0}><Luggage w={24} h={14} color="#555b66" /></Actor>
      <Show tl={tl} from={1900}>
        <Mark x={BOOT_X + 84} y={FLOOR_Y - 12} ok />
        <Pill x={8} y={14} align="start" lines={['Lourd en bas']} tone="green" />
      </Show>
      <Show tl={tl} from={3800}>
        <Mark x={BOOT_X + 84} y={FLOOR_Y - 36} ok />
        <Pill x={8} y={38} align="start" lines={['Poids répartis']} tone="green" />
      </Show>
      <Show tl={tl} from={5000}>
        <Mark x={BOOT_X + 84} y={SHELF_Y - 16} ok={false} />
        <Pill x={8} y={62} align="start" lines={['Rien de lourd sur la plage arrière']} tone="red" />
      </Show>
      <Show tl={tl} from={6900}>
        <Mark x={296} y={176} ok />
      </Show>
    </SceneFrame>
  );
}
