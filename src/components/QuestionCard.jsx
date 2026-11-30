const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => (
  <fieldset className="question-card" aria-describedby={`question-${question.id}-progress`}>
    <legend>{question.text}<span aria-hidden="true">{question.required ? " *" : ""}</span></legend>
    <p id={`question-${question.id}-progress`} className="hint">{formatProgress(number, total)}</p>
    {children}
  </fieldset>
);

export default QuestionCard;
