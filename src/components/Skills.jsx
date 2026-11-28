import { FileCode2, Palette, Braces, Atom, LayoutGrid, Smartphone } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import { SKILLS } from '../data/site';
import SectionHead from './SectionHead';
import Timeline, { useTimeline } from './Timeline';

const ICONS = [FileCode2, Palette, Braces, Atom, LayoutGrid, Smartphone];

export default function Skills() {
  const { t } = usePrefs();
  const ref = useTimeline();
  const loop = [...SKILLS, ...SKILLS];
  const items = SKILLS.map((s, i) => ({ Icon: ICONS[i] || Braces, title: s, text: t.skills.notes[s] }));
  return (
    <section
      id="skills"
      ref={ref}
      className="section section--dark tl-pin tl--dark"
      style={{ '--steps': items.length }}
      aria-labelledby="skills-title"
    >
      <div className="tl-stage">
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {loop.map((s, i) => <span key={i}>{s}<b>✦</b></span>)}
          </div>
        </div>
        <div className="container">
          <SectionHead id="skills-title" label={t.skills.label} title={t.skills.title} intro={t.skills.intro} />
          <Timeline items={items} />
        </div>
      </div>
    </section>
  );
}
