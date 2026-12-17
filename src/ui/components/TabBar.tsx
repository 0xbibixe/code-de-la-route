import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from './Icon';
import { BrandMark } from './TopBar';

interface Tab {
  to: string;
  label: string;
  icon: IconName;
  end?: boolean;
}

const TABS: readonly Tab[] = [
  { to: '/', label: 'Apprendre', icon: 'path', end: true },
  { to: '/catalogue', label: 'Catalogue', icon: 'catalogue' },
  { to: '/revision', label: 'Révision', icon: 'review' },
  { to: '/profil', label: 'Profil', icon: 'profile' },
];

/** Bottom tab bar on mobile; the same nav becomes a side rail from 1024px (CSS only). */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Navigation principale">
      <div className="tabbar__brand">
        <BrandMark />
      </div>
      <ul className="tabbar__list">
        {TABS.map((t) => (
          <li key={t.to}>
            <NavLink to={t.to} end={t.end} className="tabbar__link">
              <span className="tabbar__icon">
                <Icon name={t.icon} size={24} />
              </span>
              <span className="tabbar__label">{t.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
