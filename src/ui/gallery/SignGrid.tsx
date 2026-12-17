import { useId, useMemo, useState } from 'react';
import { signUrl } from '../player/media/SignImage';
import { Overlay } from './Overlay';
import { ALL_FAMILIES, familyCounts, filterSigns, SIGNS, type SignEntry } from './signs';

function SignZoom({ sign, onClose }: { sign: SignEntry; onClose: () => void }) {
  return (
    <Overlay title={`Panneau ${sign.code}`} onClose={onClose}>
      <div className="gallery__zoom">
        <img src={signUrl(sign.code)} alt={`Panneau ${sign.code}`} className="gallery__zoom-img" />
        <p className="gallery__overlay-caption">{sign.name}</p>
      </div>
    </Overlay>
  );
}

/** The sign catalogue, filtered by family and text; a tap enlarges a sign. */
export function SignGrid() {
  const [family, setFamily] = useState<string>(ALL_FAMILIES);
  const [query, setQuery] = useState('');
  const [zoomed, setZoomed] = useState<SignEntry | null>(null);
  const searchId = useId();
  const families = useMemo(() => familyCounts(SIGNS), []);
  const shown = useMemo(() => filterSigns(SIGNS, family, query), [family, query]);

  return (
    <div>
      <div className="gallery__chips" role="group" aria-label="Famille de panneaux">
        <button type="button" className="gallery__chip" aria-pressed={family === ALL_FAMILIES} onClick={() => setFamily(ALL_FAMILIES)}>
          Tous ({SIGNS.length})
        </button>
        {families.map(({ family: f, count }) => (
          <button key={f.id} type="button" className="gallery__chip" aria-pressed={family === f.id} onClick={() => setFamily(f.id)}>
            {f.label} ({count})
          </button>
        ))}
      </div>
      <label className="gallery__search" htmlFor={searchId}>
        <span className="gallery__sr">Rechercher un panneau par code ou libellé</span>
        <input
          id={searchId}
          type="search"
          value={query}
          placeholder="Code ou mot (ex. B14, stop)"
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
      </label>
      <p className="gallery__count" role="status" aria-live="polite">
        {shown.length} panneau{shown.length > 1 ? 'x' : ''}
      </p>
      <ul className="gallery__grid gallery__grid--signs" aria-label="Panneaux">
        {shown.map((sign) => (
          <li key={sign.code}>
            <button type="button" className="gallery__sign" onClick={() => setZoomed(sign)}>
              <img src={signUrl(sign.code)} alt="" width={96} height={96} loading="lazy" decoding="async" />
              <span className="gallery__sign-code">{sign.code}</span>
              <span className="gallery__sign-name">{sign.name}</span>
              <span className="gallery__sr"> Agrandir</span>
            </button>
          </li>
        ))}
      </ul>
      {zoomed ? <SignZoom sign={zoomed} onClose={() => setZoomed(null)} /> : null}
    </div>
  );
}
