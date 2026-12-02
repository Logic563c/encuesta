const TextAnswer = ({ questionId, value, onAnswer }) => {
  const id = `question-${questionId}-answer`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="form-field">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea
        id={id}
        name={id}
        rows={2}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
