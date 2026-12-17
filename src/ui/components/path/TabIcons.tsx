import type { ReactElement } from 'react';

/** Rounded, two-tone tab icons on a 32px grid. Colours come from CSS (--tab-a / --tab-b) so each tab keeps its own hue in both themes. */
export type TabIconName = 'learn' | 'quests' | 'exam' | 'review' | 'profile';

const ART: Record<TabIconName, ReactElement> = {
  learn: (
    <>
      <path className="ti-b" d="M6 15.5 16 6l10 9.5V25a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" />
      <path className="ti-a" d="M3.6 16.2 14.6 5.4a2.4 2.4 0 0 1 2.8 0l11 10.8a1.6 1.6 0 0 1-2.2 2.3L16 9.6l-9.2 8.9a1.6 1.6 0 0 1-2.2-2.3z" />
      <rect className="ti-c" x="13" y="17" width="6" height="11" rx="2" />
    </>
  ),
  quests: (
    <>
      <path className="ti-b" d="M16 3.5 26 7v8.2c0 6-4 10.4-10 13.3C10 25.600 6 21.200 6 15.200V7z" />
      <path className="ti-a" d="M16 3.5V28.500C10 25.600 6 21.200 6 15.200V7z" />
      <path className="ti-c" d="m16 9.500 1.900 3.900 4.300.6-3.100 3 .7 4.300-3.800-2-3.800 2 .7-4.300-3.100-3 4.300-.6z" />
    </>
  ),
  exam: (
    <>
      <path className="ti-a" d="M8 5h16v7a8 8 0 0 1-16 0z" />
      <path className="ti-b" d="M8 8H4.500c0 4 1.800 6 4.600 6.400M24 8h3.500c0 4-1.800 6-4.600 6.400" fill="none" strokeWidth="2.600" strokeLinecap="round" />
      <rect className="ti-b" x="14.500" y="19" width="3" height="5" />
      <rect className="ti-c" x="9.500" y="24" width="13" height="4" rx="2" />
    </>
  ),
  review: (
    <>
      <path className="ti-a" d="M16 5a11 11 0 0 1 10.200 6.900l-3.700 1.500A7 7 0 0 0 16 9z" />
      <path className="ti-b" d="M26.200 11.900 27 5.600l-6.200 2.300z" />
      <path className="ti-c" d="M16 27a11 11 0 0 1-10.200-6.900l3.700-1.500A7 7 0 0 0 16 23z" />
      <path className="ti-b" d="M5.800 20.100 5 26.400l6.200-2.300z" />
    </>
  ),
  profile: (
    <>
      <circle className="ti-a" cx="16" cy="11" r="6.200" />
      <path className="ti-b" d="M4.500 28c.8-6 5.400-9.200 11.500-9.200S26.700 22 27.500 28z" />
      <path className="ti-c" d="M12.500 20.200c1 .4 2.100.6 3.500.6s2.500-.2 3.500-.6l-1.200 2.800h-4.600z" />
    </>
  ),
};

export function TabIcon({ name, size = 30 }: { name: TabIconName; size?: number }) {
  return (
    <svg className={`tabicon tabicon--${name}`} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  );
}
