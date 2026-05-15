import styles from './Buttons.module.css';

function Buttons({ html, onCopy }) {
  const handleDownload = () => {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'firma.html';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.buttonArea}>
      <button type="button" className={styles.primaryButton} onClick={onCopy}>
        Copiar HTML
      </button>
      <button type="button" className={styles.secondaryButton} onClick={handleDownload}>
        Descargar HTML
      </button>
    </div>
  );
}

export default Buttons;
