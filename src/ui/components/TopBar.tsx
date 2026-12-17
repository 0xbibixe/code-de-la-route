import { Link } from 'react-router-dom';
import { HEARTS_MAX } from '../../engine';
import { useLearner } from '../../store';
import { useDisplayHearts, useDisplayStreak } from '../hooks/learner';
import { plural } from '../lib/labels';
import { useRise } from '../motion/hooks';
import { Icon } from './Icon';
import { Mascot } from './Mascot';
import { StreakFlame } from './StreakFlame';

export function BrandMark() {
  return (
    <Link to="/" className="brand" aria-label="Pocket Academy, accueil">
      <Mascot size={28} />
      <span className="brand__name">Pocket Academy</span>
    </Link>
  );
}

/** Sticky HUD: streak (display value via currentStreak), soft hearts, total XP. */
export function TopBar() {
  const streak = useDisplayStreak();
  const hearts = useDisplayHearts();
  const xp = useLearner((s) => s.xp);
  const xpRises = useRise('hud-xp', xp);
  return (
    <header className="topbar">
      <div className="topbar__brand">
        <BrandMark />
      </div>
      <ul className="hud" aria-label="Ta progression">
        <li className="hud__item hud__item--streak" aria-label={`Série : ${plural(streak, 'jour', 'jours')}`}>
          <StreakFlame streak={streak} size={20} withCount />
        </li>
        <li className="hud__item hud__item--hearts" aria-label={`Cœurs : ${hearts} sur ${HEARTS_MAX}`}>
          <Icon name="heart" size={20} />
          <span aria-hidden="true">{hearts}</span>
        </li>
        <li className="hud__item hud__item--xp" aria-label={`${xp} XP au total`}>
          <Icon name="bolt" size={20} />
          <span key={xpRises} aria-hidden="true" className={xpRises > 0 ? 'hud__value pa-anim-pulse' : 'hud__value'}>
            {xp}
          </span>
        </li>
      </ul>
    </header>
  );
}
