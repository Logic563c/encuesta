const ChoiceOption = ({ questionId, option }) => {
  const id = `question-${questionId}-${option.value}`;

  const handleChange = (event) => {
    console.log('Respuesta:', questionId, event.target.value);
  };

  return (
    <div className="choice-option">
      <input
        type="radio"
        id={id}
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={id}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
