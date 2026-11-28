export default function SectionHead({ label, title, intro, id }) {
  return (
    <div className="shead" data-reveal>
      <span className="shead__label">{label}</span>
      <div className="shead__main">
        <h2 id={id} className="shead__title">{title}</h2>
        {intro && <p className="shead__intro">{intro}</p>}
      </div>
    </div>
  );
}
