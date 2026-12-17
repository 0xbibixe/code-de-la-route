import {
  Actor, at, blink, Building, drive, laneCoord, par, polyline, Road, SceneFrame, set, startPose,
  Tree, useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, Pinned, PhoneIcon } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Téléphone tenu en main',
  desc:
    "Vue de dessus : sur une route en ville, une voiture rouge roule, son conducteur tient un téléphone contre l'oreille ; " +
    'une voiture de police banalisée la suit.',
} as const;

const LANE = laneCoord('N'); // x of the northbound lane
const red = polyline([[LANE, 156], [LANE, 124], [LANE - 9, 98], [LANE - 5, 80], [LANE, 66]]);
const police = polyline([[LANE, 226], [LANE, 136]]);
const LENS_DX = -92;
const LENS_R = 33;

const STEPS = [
  par(
    drive('red', red, 5600, 'linear'),
    drive('police', police, 5600, 'linear'),
    at(3000, blink('police', 'beacon', 3200)),
    at(300, set('lens', true)),
    at(5000, set('cap', true)),
    wait(7000),
  ),
] as const;

/** Phone held to the ear while driving: fine and loss of points. */
export default function ConducteurTelephoneMain({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue(tl, 'cap', false);
  const initialRed = startPose(red);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={110} height={52} />
      <Building x={236} y={186} width={110} height={48} color="#cfd6dc" />
      <Tree x={22} y={30} size={0.9} />
      <Tree x={40} y={214} size={1} />
      <rect x={128} y={0} width={82 + 24} height={240} fill={palette.sidewalk} />
      <Road arms={['N', 'S']} />
      <Actor id="police" initial={startPose(police)}>
        <Vehicle kind="car" color="#6b7482" signals={{ beacon: false }} />
      </Actor>
      <Actor id="red" initial={initialRed}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Pinned tl={tl} id="red" initial={initialRed} dx={LENS_DX} dy={0}>
        <g>
          <line x1={LENS_R} y1={0} x2={-LENS_DX - 12} y2={0} stroke={palette.red} strokeWidth={2} strokeDasharray="3 3" />
          <circle r={LENS_R + 2} fill="#000" opacity={0.12} cy={2} />
          <circle r={LENS_R} fill={palette.white} stroke={palette.red} strokeWidth={2.5} />
          <ellipse cx={0} cy={9} rx={17} ry={11} fill={palette.red} />
          <circle cx={0} cy={-2} r={10} fill="#7a4b2a" stroke="#5a3519" strokeWidth={1} />
          <rect x={-17} y={-9} width={6} height={13} rx={2.5} fill={palette.ink} transform="rotate(-8 -14 -2)" />
          <path d="M-20,-14 A22,22 0 0 0 -20,12" fill="none" stroke={palette.red} strokeWidth={1.6} opacity={0.6} />
        </g>
      </Pinned>
      <Pinned tl={tl} id="red" initial={initialRed} dx={LENS_DX + 20} dy={-LENS_R - 2}>
        <circle r={12.5} fill={palette.white} stroke={palette.grayLight} strokeWidth={1.5} />
        <PhoneIcon x={0} y={0} banned scale={0.9} />
      </Pinned>
      <Caption x={290} y={76} lines={['Téléphone tenu', 'en main : amende', 'de 4e classe,', '-3 points']} tone="bad" visible={cap} />
    </SceneFrame>
  );
}
