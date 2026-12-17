import { useState } from 'react';
import styles from './media.module.css';

/** Official sign codes look like A13b, B14, AB4, M9z: letters and digits only (also blocks path tricks). */
export const SIGN_CODE = /^[A-Za-z0-9]+$/;

export const signUrl = (code: string): string => `${import.meta.env.BASE_URL}signs/${code}.svg`;

export function MediaPlaceholder({ label, detail }: { label: string; detail: string }) {
  return (
    <div className={styles.placeholder} role="img" aria-label={label} data-testid="media-placeholder">
      <span className={styles.placeholderIcon} aria-hidden="true">?</span>
      <span className={styles.placeholderText}>{detail}</span>
    </div>
  );
}

/** A catalogue sign loaded from /signs/<code>.svg. A missing file shows a visible placeholder. */
export function SignImage({ code, alt }: { code: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!SIGN_CODE.test(code) || failed) {
    return <MediaPlaceholder label={alt} detail={`Panneau ${code} indisponible`} />;
  }
  return (
    <img
      className={styles.sign}
      src={signUrl(code)}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
