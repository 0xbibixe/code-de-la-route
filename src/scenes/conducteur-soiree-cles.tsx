import {
  Actor, at, Building, drive, fade, par, Pedestrian, polyline, Road, SceneFrame, set, startPose,
  useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Badge, Caption, Fade, NightTint, Pinned, Speech } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Fin de soirée : qui conduit ?',
  desc:
    "Vue de dessus : devant une maison éclairée, quatre amis près d'une voiture ; la conductrice tend ses clés à un ami qui n'a pas bu " +
    'pendant que deux verres de vin sont affichés au-dessus d\u2019elle.',
} as const;

const DOOR: [number, number] = [95, 62];
const cOut = polyline([DOOR, [218, 76]]);
const pOut = polyline([DOOR, [140, 80]]);
const aOut = polyline([DOOR, [118, 72]]);
const bOut = polyline([DOOR, [150, 66]]);
const pToC = polyline([[140, 80], [172, 76]]);
const pToCar = polyline([[172, 76], [214, 94], [232, 124], [252, 126]]);
const cToCar = polyline([[218, 76], [240, 83], [258, 89]]);
const CAR = { x: 255, y: 106, angle: 180 };

const STEPS = [
  par(
    drive('c', cOut, 1800), drive('p', pOut, 1800), drive('a', aOut, 1500), drive('b', bOut, 1600),
    at(1800, set('step', 1)),
    at(2000, drive('p', pToC, 1200)),
    at(2400, set('step', 2)),
    at(3600, set('step', 3)),
    at(5000, set('step', 4)),
    at(5000, drive('p', pToCar, 1700)),
    at(5000, drive('c', cToCar, 1500)),
    at(5800, set('cap', 1)),
    at(6500, fade('c', 0, 150)),
    at(6700, fade('p', 0, 150)),
    at(6900, set('seat', 1)),
    wait(7600),
  ),
] as const;

/** Night, end of an evening: the driver who drank hands over the keys to a sober passenger. */
export default function ConducteurSoireeCles({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const cap = useValue(tl, 'cap', 0);
  const seat = useValue(tl, 'seat', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={30} y={6} width={140} height={50} color="#d8c9b8" />
      <rect x={0} y={56} width={360} height={34} fill={palette.sidewalk} />
      <Road layout="straight" />
      <NightTint opacity={0.4} />
      <circle cx={95} cy={64} r={22} fill="#ffe08a" opacity={0.55} />
      <rect x={87} y={54} width={16} height={5} rx={1.5} fill="#ffd54a" />
      <circle cx={300} cy={80} r={46} fill="#ffe08a" opacity={0.16} />
      <circle cx={32} cy={84} r={36} fill="#ffe08a" opacity={0.16} />
      <circle cx={300} cy={80} r={3} fill="#fff3b0" />
      <circle cx={32} cy={84} r={3} fill="#fff3b0" />
      <Actor id="car" initial={CAR}>
        <Vehicle kind="car" color="#9aa0a8" />
      </Actor>
      <Actor id="a" initial={startPose(aOut)}><Pedestrian kind="adult" color="#8a6fd1" /></Actor>
      <Actor id="b" initial={startPose(bOut)}><Pedestrian kind="adult" color="#e08a2e" /></Actor>
      <Actor id="p" initial={startPose(pOut)}><Pedestrian kind="adult" color={palette.blue} /></Actor>
      <Actor id="c" initial={startPose(cOut)}><Pedestrian kind="adult" color={palette.red} /></Actor>
      <Pinned tl={tl} id="c" initial={startPose(cOut)} dy={-17}><Badge x={0} y={0} letter="C" color={palette.red} /></Pinned>
      <Pinned tl={tl} id="p" initial={startPose(pOut)} dy={-17}><Badge x={0} y={0} letter="P" color={palette.blueDark} /></Pinned>
      <Speech x={218} y={50} lines={['2 verres de vin,', 'il y a 1 h']} visible={step >= 1 && step < 4} />
      <Speech x={172} y={88} lines={["n'a pas bu"]} tail="up" tone="good" visible={step >= 2 && step < 4} />
      <Fade visible={step === 3}>
        <g stroke={palette.green} strokeWidth={3} strokeLinecap="round" fill="none">
          <line x1={208} y1={76} x2={186} y2={76} />
          <polyline points="191,71 185,76 191,81" />
        </g>
        <g transform="translate(197 68)" fill="none" stroke={palette.goldDark} strokeWidth={2.2} strokeLinecap="round">
          <circle cx={-5} cy={0} r={3} />
          <line x1={-2} y1={0} x2={7} y2={0} />
          <line x1={4} y1={0} x2={4} y2={3} />
        </g>
      </Fade>
      <Fade visible={seat >= 1}>
        <Badge x={247} y={127} letter="P" color={palette.blueDark} />
        <Badge x={262} y={86} letter="C" color={palette.red} />
      </Fade>
      <Caption x={180} y={160} lines={['Café, douche, air frais : aucun effet']} visible={step >= 4} />
      <Caption x={180} y={190} lines={['Élimination : 0,10 à 0,15 g/L par heure']} visible={cap >= 1} />
    </SceneFrame>
  );
}
