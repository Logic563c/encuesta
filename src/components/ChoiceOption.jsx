const ChoiceOption = ({ questionId, option, checked, onChange }) => {
  const id = `question-${questionId}-${option.value}`;

  return (
    <div className="choice-option">
      <input
        type="radio"
        id={id}
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={onChange}
      />
      <label htmlFor={id}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
