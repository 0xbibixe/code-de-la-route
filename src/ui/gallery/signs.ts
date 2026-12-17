import signIndex from '../../../public/signs/index.json';

export interface SignEntry {
  readonly code: string;
  readonly name: string;
}

export interface SignFamily {
  /** Letters that start the official code (A13b -> "A"). */
  readonly id: string;
  readonly label: string;
}

/** Families in display order. A code with an unknown prefix falls under "Autres". */
export const SIGN_FAMILIES: readonly SignFamily[] = [
  { id: 'A', label: 'A · Danger' },
  { id: 'AB', label: 'AB · Priorité' },
  { id: 'B', label: 'B · Interdiction et obligation' },
  { id: 'C', label: 'C · Indication' },
  { id: 'M', label: 'M · Panonceaux' },
  { id: 'D', label: 'D · Direction' },
  { id: 'R', label: 'R · Feux' },
  { id: 'OTHER', label: 'Autres' },
];

const KNOWN = new Set(SIGN_FAMILIES.map((f) => f.id));

export const ALL_FAMILIES = 'ALL';

export function signFamily(code: string): string {
  const prefix = /^[A-Za-z]+/.exec(code)?.[0].toUpperCase() ?? '';
  return KNOWN.has(prefix) ? prefix : 'OTHER';
}

/** Index of the catalogue, in file order (the build bundles it, so it works offline). */
export const SIGNS: readonly SignEntry[] = signIndex.map(({ code, name }) => ({ code, name }));

const normalize = (s: string): string =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Signs of one family (or all of them) whose code or label contains the query (accents ignored). */
export function filterSigns(
  signs: readonly SignEntry[],
  family: string = ALL_FAMILIES,
  query = '',
): SignEntry[] {
  const q = normalize(query);
  return signs.filter(
    (s) =>
      (family === ALL_FAMILIES || signFamily(s.code) === family) &&
      (q === '' || normalize(s.code).includes(q) || normalize(s.name).includes(q)),
  );
}

/** Families that actually have signs, with their counts (empty families are not offered as filters). */
export function familyCounts(signs: readonly SignEntry[]): { family: SignFamily; count: number }[] {
  return SIGN_FAMILIES.map((family) => ({
    family,
    count: signs.filter((s) => signFamily(s.code) === family.id).length,
  })).filter((f) => f.count > 0);
}
