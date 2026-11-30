const Panel = ({ id, title, children }) => (
  <section id={id} className="panel" aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`}>{title}</h2>
    {children}
  </section>
);

export default Panel;
