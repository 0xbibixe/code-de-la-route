import {
  Actor, Building, drive, par, pathFrom, Pedestrian, Road, SceneFrame, seq, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait, palette, laneCoord,
} from './kit';
import { Caption, PhoneIcon, Pinned, Waves } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Aide au stationnement à distance',
  desc:
    "Vue de dessus : un conducteur est debout sur le trottoir, à 4 mètres de sa voiture, son téléphone en main ; " +
    'la voiture se gare seule dans un créneau. Un cercle de 6 m de rayon est tracé autour de la voiture.',
} as const;

/** Schematic scale: 10 scene units = 1 m, so the dashed circle has a 60 unit radius. */
const RADIUS = 60;
const START = { x: 175, y: laneCoord('E') + 3 };
const SLOT_Y = 160;
const park = pathFrom(START.x, START.y).curve(150, START.y, 140, SLOT_Y, 116, SLOT_Y).build();
const PERSON = { x: 158, y: 181, angle: -70 };

const STEPS = [
  par(
    seq(wait(1500), drive('car', park, 4000, 'easeInOut'), wait(500), set('end', true), wait(1500)),
    set('legend', true),
  ),
] as const;

/** Remote parking assistant: phone in hand is allowed only outside the car, within 6 m. */
export default function ConducteurAideStationnement({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const end = useValue(tl, 'end', false);
  const initial = startPose(park);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={196} y={8} width={150} height={52} />
      <Tree x={40} y={36} size={1} />
      <Tree x={300} y={218} size={0.9} />
      <Road layout="straight" />
      <rect x={0} y={150} width={360} height={20} fill={palette.asphaltDark} />
      <rect x={0} y={170} width={360} height={4} fill="#bdbdbd" />
      <rect x={0} y={174} width={360} height={66} fill={palette.sidewalk} />
      <Actor id="west" initial={{ x: 44, y: SLOT_Y, angle: 0 }}><Vehicle kind="car" color="#9aa0a8" /></Actor>
      <Actor id="east" initial={{ x: 212, y: SLOT_Y, angle: 0 }}><Vehicle kind="car" color={palette.gold} /></Actor>
      <Actor id="car" initial={initial}>
        <circle r={RADIUS} fill={palette.blue} fillOpacity={0.1} stroke={palette.blueDark} strokeWidth={2} strokeDasharray="6 5" data-testid="radius" />
        <g transform="rotate(180)">
          <Vehicle kind="car" color={palette.blue} signals={{ brake: false }} />
        </g>
      </Actor>
      <Pinned tl={tl} id="car" initial={initial} dx={0} dy={-RADIUS - 11}>
        <g>
          <rect x={-18} y={-9} width={36} height={19} rx={9} fill={palette.white} stroke={palette.blueDark} strokeWidth={1.8} />
          <text textAnchor="middle" dominantBaseline="central" y={1} fontSize={11.5} fontWeight={800} fill={palette.blueDark}>6 m</text>
        </g>
      </Pinned>
      <Pedestrian kind="adult" color="#e08a2e" pose={PERSON} />
      <PhoneIcon x={168} y={174} scale={0.8} />
      <Waves x={172} y={170} angle={-80} color={palette.blueDark} />
      <Caption x={180} y={207} lines={['À 4 m, téléphone en main']} visible={!end} />
      <Caption x={180} y={198} lines={['Hors véhicule, ≤ 6 m, seulement', 'pour contrôler la manœuvre']} tone="good" visible={end} />
    </SceneFrame>
  );
}
