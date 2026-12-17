import { useMotionValueEvent } from 'framer-motion';
import { useCallback, useLayoutEffect, useRef, type ReactNode } from 'react';
import type { Pose } from './path';
import { actorOpacityAt, actorPoseAt, lampOnAt, lampsUsedBy } from './timeline';
import { useTimelineContext } from './useTimeline';

export interface ActorProps {
  /** Id used by drive/blink/fade steps. */
  readonly id: string;
  /** Pose before the first drive step. */
  readonly initial: Pose;
  /** Opacity before the first fade step (default 1). */
  readonly initialOpacity?: number;
  readonly children: ReactNode;
}

/**
 * Moves its children along the timeline: sets `transform` and `opacity` straight on the SVG node
 * each frame (no React render) and lights lamps (`data-lamp` elements) of the actor.
 */
export function Actor({ id, initial, initialOpacity = 1, children }: ActorProps): ReactNode {
  const { timeline, clock } = useTimelineContext();
  const ref = useRef<SVGGElement>(null);

  const apply = useCallback(
    (t: number): void => {
      const node = ref.current;
      if (!node) return;
      const p = actorPoseAt(timeline, id, t, initial);
      node.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)})`);
      node.setAttribute('opacity', String(actorOpacityAt(timeline, id, t, initialOpacity)));
      for (const lampName of lampsUsedBy(timeline, id)) {
        const on = lampOnAt(timeline, id, lampName, t);
        node.querySelectorAll<SVGElement>(`[data-lamp="${lampName}"]`).forEach((el) => {
          el.style.opacity = on ? '1' : '0';
        });
      }
    },
    [timeline, id, initial, initialOpacity],
  );

  useLayoutEffect(() => {
    apply(clock.get());
  }, [apply, clock]);
  useMotionValueEvent(clock, 'change', apply);

  return <g ref={ref}>{children}</g>;
}
