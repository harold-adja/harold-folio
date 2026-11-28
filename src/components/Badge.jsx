import { useEffect, useRef, useState } from 'react';
import { usePrefs } from '../context/Preferences';
import { SITE } from '../data/site';
import { QR_PATH, QR_SIZE } from '../data/qr';

// Badge d'accès suspendu à un cordon (physique Verlet).
// On peut l'attraper, le tirer et le lâcher ; il se balance puis se stabilise.
// Un clic (sans tirer) le retourne : au dos, un QR code vers le portfolio.
// `heroRef` : la section dans laquelle le badge est dessiné ; `slotRef` : l'emplacement visé sur desktop.

const N = 12; // nombre de segments du cordon
const BARS = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2];

export default function Badge({ heroRef, slotRef }) {
  const { t } = usePrefs();
  const b = t.hero.badgeCard;
  const svgRef = useRef(null);
  const pivotRef = useRef(null);
  const cardRef = useRef(null);
  const innerRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const flippedRef = useRef(false);
  flippedRef.current = flipped;

  useEffect(() => {
    const hero = heroRef.current;
    const svg = svgRef.current;
    const pivot = pivotRef.current;
    const card = cardRef.current;
    const inner = innerRef.current;
    if (!hero || !svg || !card) return;
    const paths = [...svg.querySelectorAll('[data-strap]')];
    const clip = svg.querySelector('[data-clip]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let SEG = 20, anchor = { x: 0, y: -8 }, pts = [];
    let angle = 0, angVel = 0, drag = null, down = null;
    const tilt = { x: 0, y: 0 }, tiltT = { x: 0, y: 0 };

    const layout = () => {
      const hr = hero.getBoundingClientRect();
      const mobile = window.innerWidth <= 760;
      const slot = slotRef.current;
      if (mobile || !slot) {
        anchor = { x: hr.width / 2, y: -8 };
        SEG = 96 / N;
      } else {
        const sr = slot.getBoundingClientRect();
        anchor = { x: sr.left - hr.left + sr.width / 2, y: -8 };
        SEG = Math.max(110, sr.top - hr.top - 4) / N;
      }
    };
    const reset = (fromTop) => {
      layout();
      pts = [];
      for (let i = 0; i <= N; i++) {
        const x = anchor.x + (fromTop ? (i / N) * 160 : 0);
        const y = fromTop ? anchor.y - (N - i) * 4 - 240 : anchor.y + i * SEG;
        pts.push({ x, y, px: x, py: y });
      }
      angle = fromTop ? 0.5 : 0;
      angVel = 0;
    };
    reset(!reduce);

    const step = () => {
      const G = 0.55, DAMP = 0.985;
      for (let i = 1; i <= N; i++) {
        if (drag && i === N) continue;
        const p = pts[i];
        const vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy + G * (i === N ? 1.6 : 1);
      }
      if (drag) { const e = pts[N]; e.px = e.x; e.py = e.y; e.x = drag.x; e.y = drag.y; }
      pts[0].x = anchor.x; pts[0].y = anchor.y;
      for (let k = 0; k < 14; k++) {
        for (let i = 0; i < N; i++) {
          const a = pts[i], c = pts[i + 1];
          const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1;
          if (d < SEG) continue; // une sangle se plie, elle ne pousse pas
          const diff = (d - SEG) / d;
          const lockB = drag && i + 1 === N;
          const wa = i === 0 ? 0 : lockB ? 1 : 0.5;
          const wb = lockB ? 0 : i === 0 ? 1 : 0.5;
          a.x += dx * diff * wa; a.y += dy * diff * wa;
          c.x -= dx * diff * wb; c.y -= dy * diff * wb;
        }
        if (drag) { pts[N].x = drag.x; pts[N].y = drag.y; }
      }
      const a = pts[N - 2], e = pts[N];
      const target = -Math.atan2(e.x - a.x, e.y - a.y);
      angVel = (angVel + (target - angle) * 0.12) * 0.82;
      angle += angVel;
    };

    const render = () => {
      let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < N; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      const e = pts[N];
      d += ` L${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
      paths.forEach((p) => p.setAttribute('d', d));
      clip.setAttribute('transform', `translate(${e.x} ${e.y}) rotate(${(angle * 180) / Math.PI}) translate(-15 -8)`);
      pivot.style.transform = `translate(${e.x}px, ${e.y + 6}px) rotate(${angle}rad)`;
      tilt.x += (tiltT.x - tilt.x) * 0.12;
      tilt.y += (tiltT.y - tilt.y) * 0.12;
      const swing = Math.max(-25, Math.min(25, (e.x - e.px) * 2.2));
      const ry = (flippedRef.current ? 180 : 0) + tilt.y + swing;
      inner.style.transform = `rotateX(${tilt.x}deg) rotateY(${ry}deg)`;
      inner.style.setProperty('--shine', `${-40 + (tilt.y + swing) * 3}%`);
    };

    // boucle : seulement quand la section est visible
    let raf = 0, last = 0, acc = 0, visible = true;
    const loop = (now) => {
      acc += Math.min(50, now - (last || now)); last = now;
      while (acc >= 16) { step(); acc -= 16; }
      render();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    });
    io.observe(hero);

    const local = (ev) => {
      const hr = hero.getBoundingClientRect();
      return { x: ev.clientX - hr.left, y: ev.clientY - hr.top };
    };
    const onDown = (ev) => {
      card.setPointerCapture(ev.pointerId);
      const p = local(ev), e = pts[N];
      down = { x: ev.clientX, y: ev.clientY, moved: false };
      drag = { x: e.x, y: e.y, ox: p.x - e.x, oy: p.y - e.y };
      card.classList.add('is-dragging');
      inner.style.transition = 'none';
    };
    const onMove = (ev) => {
      if (!drag) {
        const r = card.getBoundingClientRect();
        tiltT.x = -((ev.clientY - r.top) / r.height - 0.5) * 18;
        tiltT.y = ((ev.clientX - r.left) / r.width - 0.5) * 22;
        return;
      }
      if (Math.hypot(ev.clientX - down.x, ev.clientY - down.y) > 6) down.moved = true;
      const p = local(ev);
      let x = p.x - drag.ox, y = p.y - drag.oy;
      const max = SEG * N * 1.9 + 120, dx = x - anchor.x, dy = y - anchor.y, d = Math.hypot(dx, dy);
      if (d > max) { x = anchor.x + (dx / d) * max; y = anchor.y + (dy / d) * max; }
      drag.x = x; drag.y = y;
      tiltT.x = 0; tiltT.y = 0;
    };
    const onUp = () => {
      if (!drag) return;
      drag = null;
      card.classList.remove('is-dragging');
      inner.style.transition = '';
      if (down && !down.moved) setFlipped((f) => !f);
      down = null;
    };
    const onLeave = () => { if (!drag) { tiltT.x = 0; tiltT.y = 0; } };
    card.addEventListener('pointerdown', onDown);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerup', onUp);
    card.addEventListener('pointercancel', onUp);
    card.addEventListener('pointerleave', onLeave);

    // garder le cordon accroché au bon endroit quand la fenêtre change de taille
    const onResize = () => {
      const oldX = anchor.x, oldSeg = SEG;
      layout();
      const dx = anchor.x - oldX;
      pts.forEach((p) => { p.x += dx; p.px += dx; });
      if (Math.abs(SEG - oldSeg) > 2) reset(false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(hero);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      card.removeEventListener('pointerdown', onDown);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerup', onUp);
      card.removeEventListener('pointercancel', onUp);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, [heroRef, slotRef]);

  const host = SITE.url.replace(/^https?:\/\//, '');
  const strapText = Array(4).fill(b.strap).join(' · ');

  return (
    <div className="badge-stage">
      <svg ref={svgRef} className="badge-strap" aria-hidden="true">
        <defs><path id="badge-strap-path" data-strap="" /></defs>
        <path data-strap="" className="badge-strap__shadow" />
        <path data-strap="" className="badge-strap__body" />
        <text className="badge-strap__text" dy="3.5">
          <textPath href="#badge-strap-path">{strapText}</textPath>
        </text>
        <rect data-clip="" width="30" height="22" rx="5" className="badge-strap__clip" />
      </svg>
      <div ref={pivotRef} className="badge-pivot">
        <div
          ref={cardRef}
          className="badge-card"
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={b.aria}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
          }}
        >
          <div ref={innerRef} className="badge-card__in">
            <div className="badge-face">
              <span className="badge-hole" />
              <div className="badge-top"><span>PASS · {new Date().getFullYear()}</span><span>● {b.status}</span></div>
              <div className="badge-photo">
                <img src="harold.webp" alt={t.hero.photoAlt} width="960" height="1200" draggable="false" />
                <span className="badge-tag">{b.role}</span>
              </div>
              <div className="badge-id">
                <strong>Harold Adja</strong>
                <small>{b.line}</small>
              </div>
              <div className="badge-foot">
                <span>{b.city}<br />{b.since}</span>
                <span className="badge-bars" aria-hidden="true">{BARS.map((_, i) => <i key={i} />)}</span>
              </div>
            </div>
            <div className="badge-face badge-face--back">
              <span className="badge-hole" />
              <div className="badge-back">
                <div className="badge-qr">
                  <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} shapeRendering="crispEdges" aria-hidden="true">
                    <path d={QR_PATH} fill="currentColor" />
                  </svg>
                </div>
                <strong>{b.backTitle}</strong>
                <span className="badge-url">{host}</span>
                <small>{b.backText}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
