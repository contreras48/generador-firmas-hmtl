import { useMemo } from 'react';
import styles from './SignaturePreview.module.css';

function extractBodyContent(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return bodyMatch ? bodyMatch[1] : html;
}

function SignaturePreview({ html }) {
  const previewHtml = useMemo(() => extractBodyContent(html), [html]);

  return (
    <div className={styles.previewCard}>
      <h2 className={styles.title}>Vista previa</h2>
      <div className={styles.previewInner} dangerouslySetInnerHTML={{ __html: previewHtml }} />
    </div>
  );
}

export default SignaturePreview;
