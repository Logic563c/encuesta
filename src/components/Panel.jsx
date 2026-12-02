import { useId } from 'react';

const Panel = ({ title, children }) => {
  const id = useId();

  return (
    <section id={id} className="panel" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
};

export default Panel;
