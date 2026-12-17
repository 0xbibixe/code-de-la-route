import type { ReactNode } from 'react';

interface GallerySectionProps {
  id: string;
  title: string;
  hint: string;
  children: ReactNode;
}

/** A gallery chapter: sticky heading under the app bar, short intro, then its content. */
export function GallerySection({ id, title, hint, children }: GallerySectionProps) {
  const headingId = `gal-${id}`;
  return (
    <section className="gallery__section" aria-labelledby={headingId} id={id}>
      <header className="gallery__sticky">
        <h2 id={headingId} className="gallery__h2">
          {title}
        </h2>
      </header>
      <p className="gallery__hint">{hint}</p>
      {children}
    </section>
  );
}
