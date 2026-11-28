import { useEffect, useRef } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));

// Frise animée au scroll : le trait se remplit, chaque étape s'allume quand il l'atteint.
// Desktop : la section reste épinglée pendant le remplissage. Mobile : frise verticale.
export function useTimeline() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const steps = [...root.querySelectorAll('.tl__step')];
    const n = steps.length;
    const fill = root.querySelector('.tl__fill');
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const stage = root.querySelector('.tl-stage');
      const pinned = stage && getComputedStyle(stage).position === 'sticky';
      let p;
      if (reduce) p = 1;
      else if (pinned) {
        const r = root.getBoundingClientRect();
        p = clamp((-r.top - vh * 0.05) / Math.max(1, r.height - vh * 1.25));
      } else {
        const track = root.querySelector('.tl__track').getBoundingClientRect();
        p = clamp((vh * 0.62 - track.top) / Math.max(1, track.height));
      }
      fill.style.transform = window.innerWidth > 760 ? `scaleX(${p})` : `scaleY(${p})`;
      steps.forEach((s, i) => {
        const at = n > 1 ? i / (n - 1) : 0;
        s.classList.toggle('is-on', p >= at - 0.001);
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

export default function Timeline({ items }) {
  return (
    <div className="tl__track" style={{ '--n': items.length }}>
      <div className="tl__line" aria-hidden="true"><span className="tl__fill" /></div>
      <ol className="tl__steps">
        {items.map(({ Icon, title, text }) => (
          <li key={title} className="tl__step">
            <span className="tl__dot" aria-hidden="true" />
            <span className="tl__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.6} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
