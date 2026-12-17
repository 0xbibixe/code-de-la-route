import type { ReactNode } from 'react';
import { Piece, type Art } from './elementArt';

/** Marquages au sol dessinés dans Figma (fichier « Permis Pocket — Décor »), tracés blancs sans police. */
const STOP: Art = {
  cx: 14,
  cy: 4.5,
  svg:
    '<g fill="none" stroke="white" stroke-width="1.5" stroke-linejoin="round">' +
    '<path d="M5.4 2.2C5.4 1.5 4.5 1.1 3.5 1.1C2.4 1.1 1.6 1.7 1.6 2.7C1.6 3.7 2.6 4 3.5 4.3C4.5 4.6 5.6 4.9 5.6 6C5.6 7 4.6 7.6 3.5 7.6C2.4 7.6 1.6 7.1 1.5 6.3"/>' +
    '<path d="M7.4 1.1H13.2M10.3 1.1V7.8"/>' +
    '<path d="M17.2 1.1C15.2 1.1 14.4 2.5 14.4 4.4C14.4 6.3 15.2 7.7 17.2 7.7C19.2 7.7 20 6.3 20 4.4C20 2.5 19.2 1.1 17.2 1.1Z"/>' +
    '<path d="M22 7.8V1.1H24.5C25.8 1.1 26.5 1.8 26.5 2.8C26.5 3.8 25.8 4.6 24.5 4.6H22"/></g>',
};

/** Flèche tout droit : tête vers +x (cadre 27 x 14, origine = centre de la hampe à 12 du bord). */
const ARROW_STRAIGHT: Art = {
  cx: 13,
  cy: 7,
  svg: '<path d="M1 7H16" fill="none" stroke="white" stroke-width="3.4"/><path d="M16 1.5L26 7L16 12.5Z" fill="white" stroke="white" stroke-width="1" stroke-linejoin="round"/>',
};

/** Flèche tourne à gauche (cadre 23 x 20) ; à droite = symétrie verticale. */
const ARROW_LEFT: Art = {
  cx: 13,
  cy: 18,
  svg:
    '<path d="M1 18H10Q16 18 16 12V9" fill="none" stroke="white" stroke-width="3.4"/>' +
    '<path d="M10.5 9H21.5L16 1Z" fill="white" stroke="white" stroke-width="1" stroke-linejoin="round"/>',
};

/** « STOP » peint au sol, ≈ 26 x 8, centré ; tourner de 90° pour qu'il se lise dans le sens de la marche. */
export const StopWordArt = (): ReactNode => <Piece art={STOP} />;
export const RoadArrowArt = ({ kind }: { kind: 'straight' | 'left' | 'right' }): ReactNode =>
  kind === 'straight' ? (
    <Piece art={ARROW_STRAIGHT} />
  ) : (
    <g transform={kind === 'right' ? 'scale(1 -1)' : undefined}>
      <Piece art={ARROW_LEFT} />
    </g>
  );
