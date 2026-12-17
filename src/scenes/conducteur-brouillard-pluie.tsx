import {
  Actor, at, drive, laneCoord, par, polyline, Road, SceneFrame, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, Cone, Fade, Pinned, Rain, Speech } from './conducteur-kit/parts';
import type { ReactNode } from 'react';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feux arrière de brouillard sous la pluie',
  desc:
    'Vue de dessus : sur une route sous la pluie, une voiture bleue a ses feux de croisement allumés ; derrière elle, une voiture suit ; ' +
    'un panneau « pluie » et un feu arrière de brouillard barré apparaissent au-dessus de la voiture bleue.',
} as const;

const LANE = laneCoord('E');
const blue = polyline([[150, LANE], [300, LANE]]);
const grey = polyline([[60, LANE], [210, LANE]]);

const STEPS = [
  par(
    drive('blue', blue, 7000, 'linear'),
    drive('grey', grey, 7000, 'linear'),
    at(2000, set('dazzled', true)),
    at(4200, set('fog', false)),
    at(4200, set('dazzled', false)),
    at(4200, set('sign', true)),
    at(4800, set('cap', true)),
    wait(7000),
  ),
] as const;

const ink = { stroke: palette.ink, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' } as const;

function SignPanel(): ReactNode {
  return (
    <g data-testid="rain-fog-sign">
      <rect x={-27} y={-14} width={54} height={28} rx={8} fill={palette.white} stroke={palette.red} strokeWidth={2} />
      <g transform="translate(-14 0)">
        <path d="M-7,-1 a4.5,4.5 0 0 1 3,-4.2 a5.5,5.5 0 0 1 10,1.4 a3.6,3.6 0 0 1 -1,7.2 h-10 a3.6,3.6 0 0 1 -2,-4.4z" fill="#8fb4d9" />
        <path d="M-4,4 l-1.4,3.6 M0,4 l-1.4,3.6 M4,4 l-1.4,3.6" stroke="#1c6fb5" strokeWidth={1.6} strokeLinecap="round" />
      </g>
      <g transform="translate(13 0)">
        <path d="M-4,-6 h3 a6,6 0 0 1 0,12 h-3 z" {...ink} />
        <path d="M-8,-4 h3 M-8,0 h3 M-8,4 h3" {...ink} strokeWidth={1.4} />
        <line x1={-9} y1={-9} x2={9} y2={9} stroke={palette.red} strokeWidth={2.6} strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Rear fog lights are for fog or snow only: dazzling in the rain. */
export default function ConducteurBrouillardPluie({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const fog = useValue(tl, 'fog', true);
  const dazzled = useValue(tl, 'dazzled', false);
  const sign = useValue(tl, 'sign', false);
  const cap = useValue(tl, 'cap', false);
  const blueStart = startPose(blue);
  const greyStart = startPose(grey);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#8fb36a">
      <Tree x={30} y={40} size={1.1} />
      <Tree x={230} y={52} size={1} />
      <Tree x={90} y={206} size={1} />
      <Tree x={300} y={210} size={1.1} />
      <Road layout="straight" />
      <rect width={360} height={240} fill="#2f3f5c" opacity={0.32} />
      <Actor id="grey" initial={greyStart}>
        <Cone length={42} spread={16} />
        <Vehicle kind="car" color="#9aa0a8" />
      </Actor>
      <Actor id="blue" initial={blueStart}>
        <Cone length={42} spread={16} />
        <Vehicle kind="car" color={palette.blue} />
        <Fade visible={fog}>
          <circle cx={-24} cy={0} r={22} fill={palette.red} opacity={0.4} />
          <circle cx={-21} cy={0} r={13} fill="#ff2a2a" opacity={0.75} data-testid="fog-halo" />
          <circle cx={-19} cy={0} r={5} fill="#fff1f1" />
        </Fade>
      </Actor>
      <Pinned tl={tl} id="grey" initial={greyStart} dy={-14}>
        <Speech x={0} y={0} lines={['ébloui']} visible={dazzled} tone="bad" clamp={false} />
      </Pinned>
      <Pinned tl={tl} id="blue" initial={blueStart} dy={-30}>
        <Fade visible={sign}>
          <SignPanel />
        </Fade>
      </Pinned>
      <Rain />
      <Caption x={180} y={188} lines={['Feux arrière de brouillard :', 'brouillard ou neige uniquement']} tone="bad" visible={cap} />
    </SceneFrame>
  );
}
