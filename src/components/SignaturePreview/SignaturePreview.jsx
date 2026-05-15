import { useMemo } from 'react';
import styles from './SignaturePreview.module.css';

export function SignaturePreview({ html }) {
  const previewHtml = useMemo(() => html, [html]);

  return (
    <div className={styles.previewCard}>
      <h2 className={styles.title}>Vista previa</h2>
      <div className={styles.previewInner} dangerouslySetInnerHTML={{ __html: previewHtml }} />
    </div>
  );
}