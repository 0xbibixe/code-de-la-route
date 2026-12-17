import { useMemo, useState } from 'react';
import { COURSE_CATALOG } from '../../content/catalog';
import type { Level, Track } from '../../content/schema';
import { useLearner } from '../../store';
import { Button } from '../components/Button';
import { CourseCard } from '../components/CourseCard';
import { Icon } from '../components/Icon';
import { Mascot } from '../components/Mascot';
import { TrackEmblem } from '../components/TrackEmblem';
import { useCourses, type CourseView } from '../hooks/useCourses';
import { LEVEL_LABELS, LEVELS, plural, TRACK_LABELS, TRACKS } from '../lib/labels';
import { trackEmblemState } from '../motion/logic';

type LevelFilter = Level | 'tous';
type TrackFilter = Track | 'tous';

interface FilterState {
  level: LevelFilter;
  track: TrackFilter;
  quizOnly: boolean;
  query: string;
}

const NO_FILTER: FilterState = { level: 'tous', track: 'tous', quizOnly: false, query: '' };

const normalize = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

function matches(v: CourseView, { level, track, quizOnly, query }: FilterState): boolean {
  if (level !== 'tous' && v.level !== level) return false;
  if (track !== 'tous' && v.track !== track) return false;
  if (quizOnly && !v.hasQuiz) return false;
  const q = normalize(query);
  return q === '' || normalize(`${v.title} ${TRACK_LABELS[v.track]}`).includes(q);
}

function Filters({ filters, update }: { filters: FilterState; update: (patch: Partial<FilterState>) => void }) {
  const levels: Array<[LevelFilter, string]> = [['tous', 'Tous niveaux'], ...LEVELS.map((l) => [l, LEVEL_LABELS[l]] as [Level, string])];
  return (
    <div className="filters">
      <label className="search">
        <span className="visually-hidden">Rechercher un cours</span>
        <Icon name="search" size={20} />
        <input
          type="search"
          className="search__input"
          placeholder="Rechercher un cours"
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
        />
      </label>
      <label className="select">
        <span className="select__label">Parcours</span>
        <select
          className="select__input"
          value={filters.track}
          onChange={(e) => update({ track: e.target.value as TrackFilter })}
        >
          <option value="tous">Tous les parcours</option>
          {TRACKS.map((t) => (
            <option key={t} value={t}>
              {TRACK_LABELS[t]}
            </option>
          ))}
        </select>
      </label>
      <div className="segmented" role="group" aria-label="Niveau">
        {levels.map(([value, label]) => (
          <button
            key={value}
            type="button"
            className="segmented__item"
            aria-pressed={filters.level === value}
            onClick={() => update({ level: value })}
          >
            {label}
          </button>
        ))}
      </div>
      <label className="check">
        <input type="checkbox" checked={filters.quizOnly} onChange={(e) => update({ quizOnly: e.target.checked })} />
        <span className="check__box" aria-hidden="true">
          <Icon name="check" size={16} />
        </span>
        <span>Avec quiz officiel</span>
      </label>
    </div>
  );
}

function emptyMessage({ query, level, track, quizOnly }: FilterState): string {
  const q = query.trim();
  const what = q === '' ? 'Aucun cours ne correspond' : `Aucun cours ne correspond à «\u00a0${q}\u00a0»`;
  const hints = [
    q !== '' ? 'vérifier l’orthographe' : '',
    level !== 'tous' ? 'choisir un autre niveau' : '',
    track !== 'tous' ? 'choisir un autre parcours' : '',
    quizOnly ? 'retirer le filtre quiz' : '',
  ].filter(Boolean);
  return hints.length === 0 ? `${what}.` : `${what}. Essaie de ${hints.join(', ').replace(/, ([^,]*)$/, ' ou $1')}.`;
}

const CATALOG_SLUGS = COURSE_CATALOG.map((e) => e.slug);

export default function Catalogue() {
  // Card progress needs each course body: the catalogue loads them on demand (cached chunks offline).
  const views = useCourses(CATALOG_SLUGS);
  const done = useLearner((s) => s.lessonDone);
  const passed = useLearner((s) => s.coursePassed);
  const achievements = useLearner((s) => s.achievements);
  const [filters, setFilters] = useState<FilterState>(NO_FILTER);
  const update = (patch: Partial<FilterState>) => setFilters((f) => ({ ...f, ...patch }));

  const visible = useMemo(() => views.filter((v) => matches(v, filters)), [views, filters]);
  const groups = TRACKS.map((track) => ({ track, items: visible.filter((v) => v.track === track) })).filter(
    (g) => g.items.length > 0,
  );
  const reset = () => setFilters(NO_FILTER);

  return (
    <div className="page page--catalogue">
      <header className="page-head">
        <h1 className="display">Catalogue</h1>
        <p className="muted">Tous les cours de Claude Academy, rangés par parcours.</p>
      </header>
      <Filters filters={filters} update={update} />
      <p className="result-count" role="status">
        {plural(visible.length, 'cours affiché', 'cours affichés')}
      </p>
      {groups.length === 0 ? (
        <div className="empty">
          <Mascot mood="sad" size={88} />
          <p>{emptyMessage(filters)}</p>
          <Button variant="secondary" onClick={reset}>
            Réinitialiser les filtres
          </Button>
        </div>
      ) : (
        groups.map((g) => (
          <section key={g.track} className="track" aria-labelledby={`track-${g.track}`}>
            <div className="track__head">
              <TrackEmblem
                track={g.track}
                state={trackEmblemState(g.track, views, done, passed, achievements)}
                label={TRACK_LABELS[g.track]}
                size={48}
              />
              <h2 id={`track-${g.track}`} className="track__title">
                {TRACK_LABELS[g.track]}
                <span className="track__count">{g.items.length} cours</span>
              </h2>
            </div>
            <div className="course-grid">
              {g.items.map((v) => (
                <CourseCard key={v.slug} view={v} done={done} passed={v.slug in passed} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
