import { useEffect, useState } from 'react';
import { Form } from './components/Form/Form.jsx';
import { SignaturePreview } from './components/SignaturePreview/SignaturePreview.jsx';
import { HtmlOutput } from './components/HtmlOutput/HtmlOutput.jsx';
import { Buttons } from './components/Buttons/Buttons.jsx';
import { generateSignatureHtml } from './utils/generateSignatureHtml.js';
import { IconMoon } from './components/icons/IconMoon.jsx';
import { IconSun } from './components/icons/IconSun.jsx'

import styles from './App.module.css';

const initialData = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  website: '',
  address: '',
  logoUrl: '',
  linkedin: '',
  facebook: '',
  instagram: '',
};

export function App() {
  const [formData, setFormData] = useState(initialData);
  const [copyMessage, setCopyMessage] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
  }, [darkMode]);

  const html = generateSignatureHtml(formData);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(html);
      setCopyMessage('HTML copiado al portapapeles');
      window.setTimeout(() => setCopyMessage(''), 2500);
    } catch (error) {
      setCopyMessage('No se pudo copiar. Intenta de nuevo.');
      window.setTimeout(() => setCopyMessage(''), 2500);
    }
  };

  const handleReset = () => {
    setFormData(initialData);
  };

  return (
    <div className={`${styles.appShell} ${darkMode ? styles.darkMode : ''}`}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Generador de firma HTML corporativa</p>
          <h1 className={styles.title}>Firma de correo profesional</h1>
        </div>
        <button
          type="button"
          className={styles.themeButton}
          onClick={() => setDarkMode((value) => !value)}
        >
          {darkMode ? <IconSun width="20px" height="20px" currentColor="#FFF"/> : <IconMoon width="20px" height="20px" currentColor="#000"/>}
        </button>
      </header>

      <main className={styles.gridContainer}>
        <section className={styles.leftCard}>
          <Form data={formData} onChange={setFormData} onReset={handleReset} />
        </section>

        <section className={styles.rightCard}>
          <SignaturePreview html={html} />
          <Buttons html={html} onCopy={handleCopy} />
          {copyMessage && <div className={styles.toast}>{copyMessage}</div>}
          <HtmlOutput html={html} />
        </section>
      </main>
    </div>
  );
}

