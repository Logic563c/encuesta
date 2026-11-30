const ChoiceOption = ({ questionId, option }) => {
  const id = `question-${questionId}-${option.value}`;

  return (
    <div className="choice-option">
      <input type="radio" id={id} name={`question-${questionId}`} value={option.value} />
      <label htmlFor={id}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
