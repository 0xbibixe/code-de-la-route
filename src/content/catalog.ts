import type { Level, Track } from './schema';

export interface CatalogEntry {
  slug: string;
  title: string;
  /** Official ETG programme theme (1..10); 11 and 12 are cross-cutting units. */
  theme: number;
  track: Track;
  level: Level;
  description: string;
}

type Row = readonly [
  slug: string,
  title: string,
  theme: number,
  track: Track,
  level: Level,
  description: string,
];

const ROWS: readonly Row[] = [
  ['dispositions-legales', 'Dispositions légales en matière de circulation routière', 1, 'regles', 'debutant', 'Permis, assurance, contrôles, sanctions et règles générales de circulation.'],
  ['conducteur', 'Le conducteur', 2, 'conducteur', 'debutant', 'Alcool, drogues, fatigue, médicaments, attention : l’état du conducteur.'],
  ['la-route', 'La route', 3, 'route', 'debutant', 'Types de routes, vitesses, distances de sécurité et conditions de circulation.'],
  ['autres-usagers', 'Les autres usagers de la route', 4, 'usagers', 'debutant', 'Piétons, cyclistes, deux-roues, poids lourds : partager la route en sécurité.'],
  ['reglementation-generale', 'Réglementation générale et divers', 5, 'regles', 'intermediaire', 'Documents, immatriculation, contrôle technique et règles diverses.'],
  ['precautions-quittant-vehicule', 'Précautions nécessaires à prendre en quittant le véhicule', 6, 'vehicule', 'debutant', 'Stationnement, ouverture des portes, immobilisation et sécurité à l’arrêt.'],
  ['mecanique-equipements', 'Éléments mécaniques et équipements liés à la sécurité de la conduite', 7, 'vehicule', 'intermediaire', 'Freins, pneus, éclairage, direction : l’entretien qui sauve.'],
  ['equipements-securite', 'Équipements de sécurité des véhicules', 8, 'vehicule', 'intermediaire', 'Ceinture, airbag, appuie-tête, sièges enfants et aides à la conduite.'],
  ['environnement', 'Respect de l’environnement', 9, 'vehicule', 'debutant', 'Conduite économe, pollution, bruit et gestes écoresponsables.'],
  ['accidents-secours', 'Accidents de la circulation et premiers secours', 10, 'secours', 'intermediaire', 'Protéger, alerter, secourir : les bons gestes en cas d’accident.'],
  ['signalisation', 'Signalisation', 11, 'route', 'debutant', 'Panneaux, feux et marquages au sol : savoir tout lire.'],
  ['priorites-intersections', 'Priorités et intersections', 12, 'route', 'intermediaire', 'Qui passe en premier ? Carrefours, ronds-points et cas particuliers.'],
];

export const COURSE_CATALOG: CatalogEntry[] = ROWS.map(
  ([slug, title, theme, track, level, description]) => ({ slug, title, theme, track, level, description }),
);
