import { useMemo, type ReactNode } from 'react';
import { shade } from './theme';
import { VEHICLE_ART } from './vehicleArt';
import { VEHICLE_SPECS, type VehicleKind } from './vehicleSpecs';

/** Marge (unités de scène) autour du véhicule dans les cadres Figma exportés : ombre + roues. */
const ART_MARGIN = 3;

/** Remplace les trois teintes de carrosserie du dessin Figma par la couleur demandée. */
function tint(svg: string, color: string): string {
  return svg
    .replaceAll('#FF00FF', color)
    .replaceAll('#E000E0', shade(color, 0.12))
    .replaceAll('#C000C0', shade(color, 0.25));
}

/**
 * Corps vue de dessus, orienté est (+x), centré sur l'origine. Dessiné dans Figma
 * (voir `vehicleArt.ts`) ; le contenu est une chaîne SVG statique issue du dépôt, jamais de l'utilisateur.
 */
export function VehicleBody({ kind, color }: { kind: VehicleKind; color: string }): ReactNode {
  const art = VEHICLE_ART[kind];
  const { length: L, width: W } = VEHICLE_SPECS[kind];
  const html = useMemo(() => tint(art.svg, color), [art.svg, color]);
  return (
    <g
      transform={`translate(${-(L / 2 + ART_MARGIN)} ${-(W / 2 + ART_MARGIN)})`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
