const TextAnswer = ({ questionId }) => {
  const id = `question-${questionId}-answer`;

  return (
    <div className="form-field">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea id={id} name={id} rows={2} />
    </div>
  );
};

export default TextAnswer;
