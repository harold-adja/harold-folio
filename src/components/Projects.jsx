import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import { PROJECTS, SITE } from '../data/site';
import SectionHead from './SectionHead';

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

function Shot({ project }) {
  const [failed, setFailed] = useState(!project.image);
  const host = new URL(project.url, `${SITE.url}/`).href.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <div className="scard__shot">
      <div className="scard__chrome" aria-hidden="true">
        <span /><span /><span />
        <em>{host}</em>
      </div>
      <div className="scard__frame">
        {!failed ? (
          <img
            src={project.image}
            alt={`Aperçu du site ${project.name}`}
            loading="lazy"
            decoding="async"
            width="1600"
            height="1000"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="scard__fallback" aria-hidden="true">
            <span>{project.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 3)}</span>
            <em>{host}</em>
          </div>
        )}
      </div>
    </div>
  );
}

// Cartes empilées : chaque projet reste collé en haut, le suivant monte
// et se pose dessus ; les cartes recouvertes reculent légèrement.
function useStack(containerRef) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = [...root.querySelectorAll('.stack__item')];
    const cards = items.map((it) => it.querySelector('.scard'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // arrivée de chaque carte (0 = hors écran en bas, 1 = posée sur la pile)
      const arrive = items.map((it, i) => {
        const r = it.getBoundingClientRect();
        const stuckTop = parseFloat(getComputedStyle(it).top) || 0;
        const travel = Math.max(1, vh - stuckTop);
        return i === 0 ? clamp((vh - r.top) / (vh * 0.6)) : clamp(1 - (r.top - stuckTop) / travel);
      });
      cards.forEach((card, i) => {
        let depth = 0;
        for (let k = i + 1; k < items.length; k++) depth += arrive[k];
        card.style.setProperty('--enter', arrive[i].toFixed(3));
        card.style.setProperty('--depth', reduce ? 0 : depth.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef]);
}

export default function Projects() {
  const { t } = usePrefs();
  const stackRef = useRef(null);
  useStack(stackRef);
  const total = String(PROJECTS.length).padStart(2, '0');

  return (
    <section id="projects" className="section section--paper" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead id="projects-title" label={t.projects.label} title={t.projects.title} intro={t.projects.intro} />

        <div className="stack" ref={stackRef}>
          {PROJECTS.map((p, i) => {
            const info = t.projects.items[p.id];
            return (
              <div key={p.id} className="stack__item" style={{ '--i': i }}>
                <article className="scard" style={{ '--tone': p.tone }} aria-labelledby={`p-${p.id}`}>
                  <div className="scard__info">
                    <div className="scard__meta">
                      <span className="mono">{String(i + 1).padStart(2, '0')} / {total}</span>
                      <span className="mono">{info.category}</span>
                    </div>
                    <div className="scard__text">
                      <h3 id={`p-${p.id}`}>{p.name}</h3>
                      <p>{info.description}</p>
                      {p.tags.length > 0 && (
                        <ul className="scard__tags">
                          {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                      )}
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn--light scard__btn">
                      {t.projects.view} <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="scard__media" tabIndex={-1} aria-hidden="true">
                    <Shot project={p} />
                  </a>
                  <span className="scard__shade" aria-hidden="true" />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
