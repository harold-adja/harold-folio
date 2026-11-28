import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import Badge from './Badge';

export default function Hero() {
  const { t } = usePrefs();
  const [a, b, c] = t.hero.titleParts;
  const heroRef = useRef(null);
  const slotRef = useRef(null);

  return (
    <section id="home" ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__hello hero__in" style={{ '--d': '0ms' }}>
              <span className="pulse" /> {t.hero.badge}
            </p>
            <h1 id="hero-title" className="hero__title hero__in" style={{ '--d': '100ms' }}>
              {a}<em>{b}</em>{c}
            </h1>
            <p className="hero__desc hero__in" style={{ '--d': '200ms' }}>{t.hero.description}</p>
            <div className="hero__actions hero__in" style={{ '--d': '300ms' }}>
              <a href="#projects" className="btn btn--light">
                {t.hero.primary} <ArrowDown size={16} />
              </a>
              <a href="#contact" className="btn btn--ghost">
                {t.hero.secondary} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div ref={slotRef} className="hero__slot">
            <span className="hero__hint"><b aria-hidden="true" /> {t.hero.badgeHint}</span>
          </div>
        </div>

        <div className="hero__foot">
          <a href="#about" className="hero__scroll">
            <ArrowDown size={14} /> {t.hero.scroll}
          </a>
        </div>
      </div>

      <Badge heroRef={heroRef} slotRef={slotRef} />
    </section>
  );
}
