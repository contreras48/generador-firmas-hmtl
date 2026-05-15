import styles from './HtmlOutput.module.css';

export function HtmlOutput({ html }) {
  return (
    <div className={styles.outputCard}>
      <h3 className={styles.title}>HTML generado</h3>
      <textarea className={styles.textarea} readOnly value={html} />
    </div>
  );
}
