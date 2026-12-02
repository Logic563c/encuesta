const TextAnswer = ({ questionId }) => {
  const id = `question-${questionId}-answer`;

  const handleChange = (event) => {
    console.log('Respuesta:', questionId, event.target.value);
  };

  return (
    <div className="form-field">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea
        id={id}
        name={id}
        rows={2}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
