import { Actor, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, wait } from './kit';
import { CallBadge, Caption, CountBadge, Compressions, Fade, Lying, Shoulder, makeZoom } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Seul auprès d'une victime en arrêt cardiaque",
  desc: "Vue de dessus : au bord d'une route, une victime allongée sur le dos ; un témoin à genoux a posé son téléphone en haut-parleur à côté d'elle, ses mains au centre de la poitrine.",
} as const;

const VICTIM = { x: 214, y: 168 } as const;
const Z = makeZoom(216, 180, 1.8);
const run = polyline([[30, 198], [VICTIM.x - 2, 198]]);
const face = polyline([[VICTIM.x - 2, 198], [VICTIM.x - 2, 196]]);
const COUNT_STEP_MS = 160;
const COUNTS = Array.from({ length: 30 }, (_, i) => seq(set('n', i + 1), wait(COUNT_STEP_MS)));

const STEPS = [
  par(
    seq(drive('w', run, 2000, 'easeOut'), drive('w', face, 100, 'linear'), wait(900), set('phone', true), wait(150), set('cpr', true), wait(600), set('call', true), wait(4200)),
    seq(wait(3150), ...COUNTS),
  ),
  set('cpr', false),
] as const;

function Phone({ x, y, visible }: { x: number; y: number; visible: boolean }) {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`} data-testid="phone">
        <rect x={-5} y={-8} width={10} height={16} rx={2.4} fill="#2b2f36" stroke="#fff" strokeWidth={1} />
        <rect x={-3.4} y={-6} width={6.8} height={10} rx={1} fill="#7cd3fb" />
        {[7, 11, 15].map((r) => (
          <path key={r} d={`M${r - 2} -${r / 2.2} A${r} ${r} 0 0 1 ${r - 2} ${r / 2.2}`} fill="none" stroke={palette.blue} strokeWidth={1.8} strokeLinecap="round" opacity={1 - r / 24} />
        ))}
      </g>
    </Fade>
  );
}

/** Alone with a speaker-phone: the call and the chest compressions happen at the same time. */
export default function AccidentsSecoursSeulHautParleur({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const phone = useValue(tl, 'phone', false);
  const cpr = useValue(tl, 'cpr', false);
  const call = useValue(tl, 'call', false);
  const n = useValue(tl, 'n', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
      <Road layout="straight" />
      <Shoulder y={150} height={50} />
      <g transform={`translate(${VICTIM.x} ${VICTIM.y})`}>
        <Lying color={palette.red} scale={1} />
      </g>
      <Phone x={VICTIM.x + 28} y={VICTIM.y + 8} visible={phone} />
      <Compressions x={VICTIM.x - 3} y={VICTIM.y + 2} angle={-90} active={cpr} />
      <Actor id="w" initial={startPose(run)}>
        <Pedestrian kind="adult" />
      </Actor>
      </g>
      <CountBadge x={Z.pt(VICTIM.x - 36, VICTIM.y - 4)[0]} y={Z.pt(VICTIM.x - 36, VICTIM.y - 4)[1]} value={n} visible={cpr && n > 0} />
      <Caption x={288} y={92} lines={['Haut-parleur']} visible={phone} />
      <CallBadge x={288} y={206} label="Appel en cours" visible={call} />
      <Caption x={80} y={214} lines={['Compressions']} tone="ok" visible={cpr} />
    </SceneFrame>
  );
}
