import { ArrowUpRight, Code2, MousePointerClick, ShoppingBag, RefreshCcw, Layers } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import SectionHead from './SectionHead';
import Timeline, { useTimeline } from './Timeline';

const ICONS = [Code2, MousePointerClick, ShoppingBag, RefreshCcw, Layers];

export default function Services() {
  const { t } = usePrefs();
  const ref = useTimeline();
  const items = t.services.items.map(([title, text], i) => ({ Icon: ICONS[i], title, text }));
  return (
    <section
      id="services"
      ref={ref}
      className="section section--light section--line tl-pin"
      style={{ '--steps': items.length }}
      aria-labelledby="services-title"
    >
      <div className="tl-stage">
        <div className="container">
          <SectionHead id="services-title" label={t.services.label} title={t.services.title} intro={t.services.intro} />
          <Timeline items={items} />
          <a href="#contact" className="btn btn--dark tl__cta">
            {t.services.ask} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
