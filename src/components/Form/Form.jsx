import { isValidEmail, isValidUrl, isValidPhone } from '../../utils/validators.js'

import styles from './Form.module.css';

function Form({ data, onChange, onReset }) {

  const handleChange = (event) => {
    const { name, value } = event.target;
    onChange({
      ...data,
      [name]: value,
    });
  };

  const validations = {
    email: isValidEmail(data.email),
    phone: isValidPhone(data.phone),
    website: isValidUrl(data.website),
    logoUrl: isValidUrl(data.logoUrl),
    linkedin: isValidUrl(data.linkedin),
    facebook: isValidUrl(data.facebook),
    instagram: isValidUrl(data.instagram),
  };

  return (
    <div className={styles.formWrapper}>
      <h2 className={styles.title}>Tus datos</h2>
      <p className={styles.description}>Completa los campos para generar tu firma corporativa.</p>

      <form className={styles.form}>
        <label className={styles.label}>
          Nombre completo
          <input
            className={styles.input}
            type="text"
            name="fullName"
            value={data.fullName}
            onChange={handleChange}
            placeholder="Ej. Ana Gómez"
          />
        </label>

        <label className={styles.label}>
          Cargo
          <input
            className={styles.input}
            type="text"
            name="title"
            value={data.title}
            onChange={handleChange}
            placeholder="Ej. Gerente de Marketing"
          />
        </label>

        <label className={styles.label}>
          Correo electrónico
          <input
            className={styles.input}
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="ejemplo@empresa.com"
          />
          {!validations.email && <span className={styles.error}>Ingresa un correo válido</span>}
        </label>

        <label className={styles.label}>
          Teléfono
          <input
            className={styles.input}
            type="tel"
            name="phone"
            value={data.phone}
            onChange={handleChange}
            placeholder="+56 9 1234 5678"
          />
          {!validations.phone && <span className={styles.error}>Ingresa un número de telefono válido</span>}
        </label>

        <label className={styles.label}>
          Sitio web
          <input
            className={styles.input}
            type="url"
            name="website"
            value={data.website}
            onChange={handleChange}
            placeholder="https://www.empresa.com"
          />
          {!validations.website && <span className={styles.error}>Ingresa una url válida</span>}
        </label>

        <label className={styles.label}>
          URL del logo
          <input
            className={styles.input}
            type="url"
            name="logoUrl"
            value={data.logoUrl}
            onChange={handleChange}
            placeholder="https://www.empresa.com/logo.png"
          />
          {!validations.logoUrl && <span className={styles.error}>Ingresa una url válida</span>}
        </label>

        <label className={styles.label}>
          LinkedIn
          <input
            className={styles.input}
            type="url"
            name="linkedin"
            value={data.linkedin}
            onChange={handleChange}
            placeholder="https://www.linkedin.com/in/usuario"
          />
          {!validations.linkedin && <span className={styles.error}>Ingresa una url válida</span>}
        </label>

        <label className={styles.label}>
          Facebook
          <input
            className={styles.input}
            type="url"
            name="facebook"
            value={data.facebook}
            onChange={handleChange}
            placeholder="https://www.facebook.com/usuario"
          />
          {!validations.facebook && <span className={styles.error}>Ingresa una url válida</span>}
        </label>

        <label className={styles.label}>
          Instagram
          <input
            className={styles.input}
            type="url"
            name="instagram"
            value={data.instagram}
            onChange={handleChange}
            placeholder="https://www.instagram.com/usuario"
          />
          {!validations.instagram && <span className={styles.error}>Ingresa una url válida</span>}
        </label>

        <button type="button" className={styles.resetButton} onClick={onReset}>
          Restablecer formulario
        </button>
      </form>
    </div>
  );
}

export default Form;
