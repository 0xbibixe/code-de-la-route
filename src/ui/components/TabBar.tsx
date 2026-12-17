import { NavLink } from 'react-router-dom';
import { EXAM, QUESTS, REVIEW } from '../player/routes';
import { TabIcon, type TabIconName } from './path/TabIcons';
import { BrandMark } from './TopBar';

interface Tab {
  to: string;
  label: string;
  icon: TabIconName;
  end?: boolean;
}

const TABS: readonly Tab[] = [
  { to: '/', label: 'Apprendre', icon: 'learn', end: true },
  { to: QUESTS, label: 'Quêtes', icon: 'quests' },
  { to: EXAM, label: 'Examen', icon: 'exam' },
  { to: REVIEW, label: 'Révision', icon: 'review' },
  { to: '/profil', label: 'Profil', icon: 'profile' },
];

/** Bottom tab bar on mobile (5 rounded coloured icons); the same nav becomes a side rail from 1024px (CSS only). */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Navigation principale">
      <div className="tabbar__brand">
        <BrandMark />
      </div>
      <ul className="tabbar__list">
        {TABS.map((t) => (
          <li key={t.to}>
            <NavLink to={t.to} end={t.end} className={`tabbar__link tabbar__link--${t.icon}`}>
              <span className="tabbar__icon">
                <TabIcon name={t.icon} />
              </span>
              <span className="tabbar__label">{t.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
