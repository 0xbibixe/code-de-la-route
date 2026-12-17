/** Original treasure chest, two-tone, drawn on a 48px grid. State (locked / ready / open) is set by CSS classes on the parent. */
export function ChestArt({ size = 56 }: { size?: number }) {
  return (
    <svg className="chest-art" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <ellipse className="chest-art__glow" cx="24" cy="22" rx="20" ry="14" />
      <rect className="chest-art__body" x="6" y="22" width="36" height="20" rx="5" />
      <rect className="chest-art__band" x="6" y="30" width="36" height="4" />
      <g className="chest-art__lid">
        <path d="M6 25v-5a10 10 0 0 1 10-10h16a10 10 0 0 1 10 10v5z" />
        <rect className="chest-art__band" x="6" y="19" width="36" height="4" />
      </g>
      <rect className="chest-art__latch" x="20" y="23" width="8" height="10" rx="2.5" />
      <circle className="chest-art__key" cx="24" cy="27" r="1.6" />
      <path className="chest-art__spark" d="M38 6l1.2 3 3 1.2-3 1.2L38 14.4l-1.2-3-3-1.2 3-1.2z" />
    </svg>
  );
}
