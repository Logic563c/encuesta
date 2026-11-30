const RegisterForm = () => (
  <form className="register-form">
    <div className="form-field">
      <label htmlFor="register-name">Nombre</label>
      <input type="text" id="register-name" name="name" autoComplete="name" />
    </div>
    <div className="form-field">
      <label htmlFor="register-email">Correo</label>
      <input type="email" id="register-email" name="email" autoComplete="email" aria-describedby="email-hint" />
      <p id="email-hint" className="hint">Usa tu correo institucional.</p>
    </div>
    <div className="form-field">
      <label htmlFor="register-career">Carrera</label>
      <input type="text" id="register-career" name="career" />
    </div>
    <div className="form-actions">
      <button type="button">Comenzar encuesta</button>
    </div>
  </form>
);

export default RegisterForm;
