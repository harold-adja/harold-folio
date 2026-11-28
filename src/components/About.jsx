import { usePrefs } from '../context/Preferences';
import SectionHead from './SectionHead';

export default function About() {
  const { t } = usePrefs();
  return (
    <section id="about" className="section section--light" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" label={t.about.label} title={t.about.title} />
        <div className="about">
          <div className="about__text" data-reveal>
            <p className="about__lead">{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <ul className="about__list">
            {t.about.points.map(([title, text], i) => (
              <li key={title} data-reveal style={{ '--d': `${i * 60}ms` }}>
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
