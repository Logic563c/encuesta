const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const id = `question-${questionId}-${option.value}`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="choice-option">
      <input
        type="radio"
        id={id}
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      <label htmlFor={id}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
