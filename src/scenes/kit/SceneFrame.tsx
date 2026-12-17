import { useId, type ReactNode } from 'react';
import { TimelineContext, type TimelineHandle } from './useTimeline';
import { palette, SCENE_HEIGHT, SCENE_WIDTH } from './theme';

export interface SceneFrameProps {
  /** Short accessible name, read by screen readers (SVG <title>). */
  readonly title: string;
  /** Full description of what happens, in order (SVG <desc>). */
  readonly desc: string;
  readonly timeline: TimelineHandle;
  readonly background?: string;
  readonly children: ReactNode;
}

/** Root <svg viewBox="0 0 360 240"> of every scene, with accessible title/desc and the clock context. */
export function SceneFrame({ title, desc, timeline, background = palette.grass, children }: SceneFrameProps): ReactNode {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  return (
    <svg
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      width="100%"
      style={{ display: 'block', height: 'auto', maxWidth: '100%', borderRadius: 16 }}
      data-reduced-motion={timeline.reduced ? 'true' : 'false'}
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{desc}</desc>
      <rect width={SCENE_WIDTH} height={SCENE_HEIGHT} fill={background} />
      <TimelineContext.Provider value={timeline}>{children}</TimelineContext.Provider>
    </svg>
  );
}
