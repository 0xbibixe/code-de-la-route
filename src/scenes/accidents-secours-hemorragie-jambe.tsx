import { Actor, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { Blood, CallBadge, Caption, Fade, Lying, Pulse, Shoulder, makeZoom, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Hémorragie de la jambe après un accident',
  desc: "Vue de dessus : une victime allongée au bord de la chaussée, jambe gauche ensanglantée ; un témoin à genoux appuie dessus avec un tissu et un second téléphone aux secours.",
} as const;

const VICTIM = { x: 210, y: 166 } as const;
/** Left leg of a person lying head west: the south-side leg, towards the feet (east). */
const WOUND = { x: VICTIM.x + 12, y: VICTIM.y + 3 } as const;
const Z = makeZoom(200, 172, 1.8);
const w1Run = polyline([[40, 198], [WOUND.x, 198]]);
const w1Face = polyline([[WOUND.x, 198], [WOUND.x, 196]]);
const w2Walk = polyline([[350, 150], [272, 160]]);

const STEPS = [
  set('blood', 1),
  par(
    seq(wait(1200), set('blood', 2), wait(1300), set('blood', 3)),
    seq(wait(0), drive('w1', w1Run, 2000, 'easeOut'), drive('w1', w1Face, 100, 'linear'), wait(900), set('press', true), wait(4900)),
    seq(wait(2300), drive('w2', w2Walk, 1500, 'easeOut'), wait(200), set('call', true), wait(4000)),
  ),
] as const;

/** Four small arrows converging on the wound: direct pressure. */
function PressureArrows({ x, y, active }: { x: number; y: number; active: boolean }) {
  return (
    <Fade visible={active}>
      <g transform={`translate(${x} ${y})`} data-testid="pressure">
        <rect x={-6} y={-5} width={12} height={10} rx={2} fill={palette.white} stroke={palette.gray} strokeWidth={1} />
        <Pulse active={active} to={0.78} period={0.6}>
          {[0, 90, 180, 270].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <polygon points="-13,-3 -13,3 -8,0" fill={palette.green} stroke="#fff" strokeWidth={0.8} />
            </g>
          ))}
        </Pulse>
      </g>
    </Fade>
  );
}

/** Heavy bleeding from the leg: direct pressure on the wound, victim lying, rescue alerted. */
export default function AccidentsSecoursHemorragieJambe({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const blood = useValue(tl, 'blood', 1);
  const press = useValue(tl, 'press', false);
  const call = useValue(tl, 'call', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
      <Road layout="straight" />
      <Shoulder y={150} height={50} />
      <Vehicle kind="scooter" color={palette.green} pose={pose(132, 182, 150)} />
      <g transform={`translate(${VICTIM.x} ${VICTIM.y}) rotate(180)`}>
        <Lying color={palette.blue} scale={1} />
      </g>
      <Blood x={WOUND.x} y={WOUND.y} level={blood} />
      <PressureArrows x={WOUND.x} y={WOUND.y} active={press} />
      <Actor id="w1" initial={startPose(w1Run)}>
        <Pedestrian kind="adult" color={palette.gold} />
      </Actor>
      <Actor id="w2" initial={startPose(w2Walk)}>
        <Pedestrian kind="adult" color={palette.purple} />
      </Actor>
      </g>
      <CallBadge x={Z.pt(272, 146)[0]} y={Z.pt(272, 146)[1]} visible={call} />
      <Caption x={Z.pt(272, 146)[0]} y={Z.pt(272, 146)[1] + 58} lines={['Alerte']} visible={call} />
      <Caption x={110} y={214} lines={['Compression directe']} tone="ok" visible={press} />
    </SceneFrame>
  );
}
