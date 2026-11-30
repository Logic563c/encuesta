const AdminQuestionForm = () => (
  <form className="admin-form">
    <div className="form-field">
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input type="text" id="admin-text" name="text" />
    </div>
    <div className="form-field">
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type" name="type">
        <option value="single">Selección única</option>
        <option value="text">Texto</option>
      </select>
    </div>
    <div className="form-field admin-options">
      <label htmlFor="admin-options">Opciones (una por línea)</label>
      <textarea id="admin-options" name="options" rows={2} />
    </div>
    <div className="form-actions">
      <input type="checkbox" id="admin-required" name="required" />
      <label htmlFor="admin-required">Obligatoria</label>
      <button type="button">Agregar pregunta</button>
    </div>
  </form>
);

export default AdminQuestionForm;
