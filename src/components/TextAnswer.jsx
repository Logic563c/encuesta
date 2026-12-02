const TextAnswer = ({ questionId, value, onChange }) => {
  const id = `question-${questionId}-answer`;

  return (
    <div className="form-field">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea
        id={id}
        name={id}
        rows={2}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default TextAnswer;
