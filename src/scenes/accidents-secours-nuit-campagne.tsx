import { useId } from 'react';
import { Actor, blink, drive, fade, palette, par, Pedestrian, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Fade, Shoulder, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Accident de nuit sur route de campagne',
  desc: "Vue de dessus, de nuit : deux véhicules immobilisés sur une route de campagne, l'un en travers, l'autre dans le fossé ; un blessé est assis sur l'accotement et un témoin arrive à pied.",
} as const;

const NIGHT = '#0a1633';
/** Green witness car comes from the right edge and pulls onto the verge (distance to the scene is shortened). */
const carPath = pathFrom(400, 105).line(335, 105).curve(312, 105, 318, 80, 292, 80).line(285, 80).build();
const walkPath = polyline([[281, 72], [205, 83]]);
const WHITE = { x: 120, y: 106, angle: 84 } as const;
const BLUE = { x: 105, y: 166, angle: 196 } as const;

const STEPS = [
  set('phase', 0),
  fade('witness', 0, 1),
  par(
    blink('blueGlow', 'hazard', 7800),
    seq(
      drive('wcar', carPath, 2000, 'easeOut'),
      fade('witness', 1, 150),
      drive('witness', walkPath, 1900, 'easeInOut'),
      set('phase', 1),
      wait(1100),
      set('phase', 2),
      wait(1300),
      set('phase', 3),
      wait(1500),
    ),
    seq(drive('wlight', carPath, 2000, 'easeOut')),
  ),
] as const;

function Cone({ x, y, angle, length = 70, spread = 30 }: { x: number; y: number; angle: number; length?: number; spread?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <polygon points={`0,-4 0,4 ${length},${spread} ${length},${-spread}`} fill="#000" />
    </g>
  );
}

function Glow({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={6} fill={palette.orange} opacity={0.6} />;
}

/** Night accident: the witness assesses the risks, then marks out the danger zone. */
export default function AccidentsSecoursNuitCampagne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const phase = useValue<number>(tl, 'phase', 0);
  const uid = useId();
  const maskId = `${uid}-night`;
  const blurId = `${uid}-blur`;
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Road layout="straight" />
      <Shoulder y={58} height={32} />
      <rect x={0} y={150} width={360} height={30} fill="#7fb04a" />
      <Tree x={40} y={210} size={0.9} />
      <Tree x={330} y={208} size={0.8} />
      <Actor id="blue" initial={pose(BLUE.x, BLUE.y, BLUE.angle)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="white" initial={pose(WHITE.x, WHITE.y, WHITE.angle)}>
        <Vehicle kind="car" color="#ffffff" />
      </Actor>
      <Pedestrian kind="adult" color={palette.red} pose={pose(168, 74, 200)} />
      <Actor id="wcar" initial={startPose(carPath)}>
        <Vehicle kind="car" color="#58cc02" />
      </Actor>
      <Actor id="witness" initial={startPose(walkPath)} initialOpacity={0}>
        <Pedestrian kind="adult" />
      </Actor>
      <defs>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <mask id={maskId}>
          <rect width={360} height={240} fill="#fff" />
          <g filter={`url(#${blurId})`} opacity={0.9}>
            <Actor id="white-light" initial={pose(WHITE.x, WHITE.y, WHITE.angle)}>
              <Cone x={16} y={0} angle={0} length={78} spread={26} />
            </Actor>
            <Actor id="wlight" initial={startPose(carPath)}>
              <Cone x={16} y={0} angle={0} length={80} spread={28} />
            </Actor>
          </g>
        </mask>
      </defs>
      <rect width={360} height={240} fill={NIGHT} opacity={0.62} mask={`url(#${maskId})`} />
      <Actor id="blueGlow" initial={pose(BLUE.x, BLUE.y, BLUE.angle)}>
        <g data-lamp="left"><Glow x={-17} y={-9} /><Glow x={17} y={-9} /></g>
        <g data-lamp="right"><Glow x={-17} y={9} /><Glow x={17} y={9} /></g>
      </Actor>
      <Fade visible={phase >= 2}>
        <ellipse cx={128} cy={122} rx={104} ry={72} fill="none" stroke={palette.gold} strokeWidth={9} opacity={0.25} />
        <ellipse cx={128} cy={122} rx={104} ry={72} fill="none" stroke={palette.gold} strokeWidth={2.5} strokeDasharray="9 6" />
      </Fade>
      <Caption x={225} y={50} lines={['Évaluer les risques']} tone="warn" visible={phase === 1} />
      <Caption x={140} y={213} lines={['Délimiter la zone de danger']} tone="warn" visible={phase >= 2} />
      <Caption x={66} y={26} lines={['Protéger']} tone="ok" visible={phase >= 3} />
      <Caption x={180} y={26} lines={['Alerter']} visible={phase >= 3} />
      <Caption x={290} y={26} lines={['Secourir']} visible={phase >= 3} />
    </SceneFrame>
  );
}
