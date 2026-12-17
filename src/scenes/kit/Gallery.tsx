/**
 * Visual catalogue of every kit primitive plus the validation scenes. Not routed anywhere:
 * it is rendered by tests (and by a temporary dev page) only.
 */
import { useState, type ReactNode } from 'react';
import FeuPietonTourne from '../feu-pieton-tourne';
import PrioriteDroiteCroisement from '../priorite-droite-croisement';
import RondPointCedez from '../rond-point-cedez';
import { Bubble, NumberArrow } from './Legend';
import { BikeBox, Crosswalk, RoadArrow, StopLine, StopText, YieldLine, Zebra } from './Markings';
import { Pedestrian, type PedestrianKind } from './Pedestrian';
import { Road, type RoadLayout } from './Road';
import { BeaconArt, RiderArt, TrafficOfficerArt, VestArt } from './peopleArt';
import { Building, TrafficCone, Tree } from './Scenery';
import { BarrierArmArt, RailLightsArt, RailwayArt, SaintAndrewCrossArt } from './sceneryArt';
import { Sign, type SignGlyph, type SignShape } from './Sign';
import { palette } from './theme';
import { TrafficLight, type LightState } from './TrafficLight';
import { Vehicle } from './Vehicle';
import { VEHICLE_SPECS, type VehicleKind } from './vehicleSpecs';

const LAYOUTS: readonly RoadLayout[] = ['straight', 't', 'cross', 'roundabout'];
const KINDS = Object.keys(VEHICLE_SPECS) as VehicleKind[];
const WALKERS: readonly PedestrianKind[] = ['adult', 'child', 'cane', 'wheelchair'];
const LIGHTS: readonly LightState[] = ['red', 'orange', 'green', 'blinking'];
const SIGNS: readonly (readonly [SignShape, SignGlyph, boolean])[] = [
  ['disc', 'no-entry', false],
  ['triangle', 'none', true],
  ['octagon', 'stop', false],
  ['square', 'arrow-up', false],
  ['disc', 'bike', false],
  ['triangle', 'person', false],
];

function Section({ title, children }: { title: string; children: ReactNode }): ReactNode {
  return (
    <section style={{ marginBottom: 20 }}>
      <h2 style={{ fontSize: 16, color: palette.text, margin: '0 0 8px' }}>{title}</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{children}</div>
    </section>
  );
}

function Cell({ label, width = 96, height = 72, zoom = 1, children }: { label: string; width?: number; height?: number; zoom?: number; children: ReactNode }): ReactNode {
  return (
    <figure style={{ margin: 0, textAlign: 'center', fontSize: 11, color: palette.text }}>
      <svg viewBox={`${-width / 2} ${-height / 2} ${width} ${height}`} width={width * zoom} height={height * zoom} role="img" aria-label={label} style={{ background: palette.asphalt, borderRadius: 8 }}>
        {children}
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function RoadCell({ layout }: { layout: RoadLayout }): ReactNode {
  return (
    <figure style={{ margin: 0, fontSize: 11, color: palette.text, textAlign: 'center' }}>
      <svg viewBox="0 0 360 240" width={170} role="img" aria-label={`route ${layout}`} style={{ background: palette.grass, borderRadius: 8 }}>
        <Road layout={layout} />
      </svg>
      <figcaption>{layout}</figcaption>
    </figure>
  );
}

/** Every primitive and the three validation scenes on one page. */
export function Gallery(): ReactNode {
  const [playing, setPlaying] = useState(false);
  const scenes = [PrioriteDroiteCroisement, RondPointCedez, FeuPietonTourne];
  return (
    <main style={{ padding: 12, maxWidth: 420, fontFamily: 'system-ui, sans-serif' }} data-testid="scene-kit-gallery">
      <h1 style={{ fontSize: 20, color: palette.text }}>Kit de scènes</h1>
      <Section title="Routes">{LAYOUTS.map((l) => <RoadCell key={l} layout={l} />)}</Section>
      <Section title="Véhicules (signaux allumés)">
        {KINDS.map((k) => (
          <Cell key={k} label={k} width={100} height={52} zoom={1.6}>
            <Vehicle kind={k} signals={{ left: true, brake: true, beacon: k === 'ambulance' }} />
          </Cell>
        ))}
      </Section>
      <Section title="Piétons">{WALKERS.map((k) => <Cell key={k} label={k} width={60}><Pedestrian kind={k} /></Cell>)}</Section>
      <Section title="Feux">
        {LIGHTS.map((s) => <Cell key={s} label={s} width={50} height={60}><TrafficLight x={0} y={0} state={s} /></Cell>)}
        {LIGHTS.map((s) => <Cell key={`p-${s}`} label={`piéton ${s}`} width={50} height={60}><TrafficLight x={0} y={0} state={s} kind="pedestrian" /></Cell>)}
      </Section>
      <Section title="Panneaux génériques">
        {SIGNS.map(([shape, glyph, inverted]) => (
          <Cell key={`${shape}-${glyph}`} label={`${shape} ${glyph}`} width={60} height={54}><Sign x={0} y={0} shape={shape} glyph={glyph} inverted={inverted} /></Cell>
        ))}
      </Section>
      <Section title="Marquages">
        <Cell label="passage piéton" width={80}><Crosswalk x={0} y={0} angle={90} span={50} /></Cell>
        <Cell label="stop"><StopLine x={10} y={0} /><StopText x={-14} y={0} /></Cell>
        <Cell label="cédez"><YieldLine x={0} y={0} /></Cell>
        <Cell label="zébra"><Zebra x={0} y={0} width={60} height={36} /></Cell>
        <Cell label="sas vélo"><BikeBox x={0} y={0} width={56} /></Cell>
        <Cell label="flèches" width={110}>
          <RoadArrow x={-32} y={0} kind="straight" /><RoadArrow x={0} y={0} kind="left" /><RoadArrow x={32} y={0} kind="right" />
        </Cell>
      </Section>
      <Section title="Décor et légendes">
        <Cell label="arbre" width={50}><Tree x={0} y={0} /></Cell>
        <Cell label="bâtiment" width={80}><Building x={-30} y={-18} width={60} height={36} /></Cell>
        <Cell label="cône" width={40}><TrafficCone x={0} y={0} size={1.6} /></Cell>
        <Cell label="croix St-André" width={60}><SaintAndrewCrossArt /></Cell>
        <Cell label="feux de PN" width={60}><RailLightsArt /></Cell>
        <Cell label="barrière" width={70}><g transform="translate(-30 0)"><BarrierArmArt length={42} /></g></Cell>
        <Cell label="voie" width={50} height={60}><RailwayArt x={0} height={60} /></Cell>
        <Cell label="cavalier" width={70}><g transform="scale(1.3)"><RiderArt color="#8a5a2b" /></g></Cell>
        <Cell label="agent" width={100}><g transform="scale(1.35)"><TrafficOfficerArt /></g></Cell>
        <Cell label="gilet" width={40}><g transform="scale(2)"><VestArt /></g></Cell>
        <Cell label="gyrophares" width={80}><g transform="translate(-18 0)"><BeaconArt color="#ff9600" /></g><g transform="translate(18 0)"><BeaconArt color="#1cb0f6" /></g></Cell>
        <Cell label="flèche 1-2-3" width={110}><NumberArrow x={-30} y={0} n={1} to={[-10, 8]} /><NumberArrow x={10} y={-4} n={2} /><NumberArrow x={34} y={4} n={3} /></Cell>
        <Cell label="bulle" width={150} height={64}><Bubble x={0} y={0} tail="none" lines={['Priorité à droite']} width={130} /></Cell>
      </Section>
      <Section title="Scènes">
        <button type="button" onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Lecture'}</button>
        {scenes.map((Scene, i) => <div key={i} style={{ width: '100%' }}><Scene playing={playing} /></div>)}
      </Section>
    </main>
  );
}

export default Gallery;
