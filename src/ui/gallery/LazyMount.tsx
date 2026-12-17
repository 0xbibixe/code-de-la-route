import { useEffect, useRef, useState, type ReactNode } from 'react';

interface LazyMountProps {
  children: ReactNode;
  /** Shown (same box) until the placeholder scrolls near the viewport. */
  fallback?: ReactNode;
  /** How early to mount, as an IntersectionObserver rootMargin. */
  margin?: string;
  className?: string;
}

/** Mounts its children once they come near the viewport (immediately when IntersectionObserver is missing). */
export function LazyMount({ children, fallback = null, margin = '240px', className }: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (seen || !el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: margin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen, margin]);

  return (
    <div ref={ref} className={className}>
      {seen ? children : fallback}
    </div>
  );
}
