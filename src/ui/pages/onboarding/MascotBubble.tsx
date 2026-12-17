import type { ReactNode } from 'react';
import { Mascot, type MascotMood } from '../../components/Mascot';

interface Props {
  mood?: MascotMood;
  size?: number;
  /** `top`: mascot beside the bubble (question screens); `stack`: bubble above a large mascot. */
  layout?: 'top' | 'stack';
  children: ReactNode;
}

/** The mascot says something: the bubble is a polite live region so screen readers hear each new line. */
export function MascotBubble({ mood = 'happy', size = 88, layout = 'top', children }: Props) {
  return (
    <div className={`onb-say onb-say--${layout}`}>
      <Mascot mood={mood} size={size} />
      <p className="onb-bubble" role="status">
        {children}
      </p>
    </div>
  );
}
