import { Link } from 'react-router-dom';
import type { Track } from '../../../content/schema';
import { TRACK_LABELS } from '../../lib/labels';
import { coursePath } from '../../player/routes';
import { Icon } from '../Icon';

interface UnitBannerProps {
  slug: string;
  unit: number;
  track: Track;
  title: string;
  done: number;
  total: number;
}

/** Sticky unit header in the colour of its track, with a shortcut to the theme page (the "guide"). */
export function UnitBanner({ slug, unit, track, title, done, total }: UnitBannerProps) {
  return (
    <header className="unit-banner" data-testid="unit-banner">
      <div className="unit-banner__text">
        <p className="unit-banner__kicker">
          Unité {unit} · {TRACK_LABELS[track]}
        </p>
        <h2 id={`unit-${slug}`} className="unit-banner__title">
          {title}
        </h2>
        {total > 0 ? (
          <p className="unit-banner__meta">
            {done} sur {total} terminées
          </p>
        ) : null}
      </div>
      <Link to={coursePath(slug)} className="unit-banner__guide" aria-label={`Voir le thème : ${title}`}>
        <Icon name="book" size={22} />
      </Link>
    </header>
  );
}
