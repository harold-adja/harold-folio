import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Palette, Check } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import { ACCENTS } from '../data/site';

const LINKS = ['home', 'about', 'services', 'projects', 'contact'];

function AccentPicker() {
  const { t, lang, accent, setAccent } = usePrefs();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="accent" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        aria-label={t.accent.button}
        aria-expanded={open}
        title={t.accent.button}
        onClick={() => setOpen((o) => !o)}
      >
        <Palette size={17} strokeWidth={1.8} />
        <span className="accent__dot" aria-hidden="true" />
      </button>
      {open && (
        <div className="accent__pop" role="dialog" aria-label={t.accent.title}>
          <p className="mono">{t.accent.title}</p>
          <div className="accent__list">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                className="accent__swatch"
                style={{ '--sw': a.hex }}
                aria-label={a.label[lang]}
                aria-pressed={accent === a.id}
                title={a.label[lang]}
                onClick={() => setAccent(a.id)}
              >
                {accent === a.id && <Check size={14} strokeWidth={3} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LangSwitch() {
  const { lang, setLang } = usePrefs();
  return (
    <div className="lang" role="group" aria-label="Language">
      {['fr', 'en'].map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { t } = usePrefs();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${menu ? 'menu-open' : ''}`}>
      <div className="header__bar">
        <a href="#home" className="logo" onClick={() => setMenu(false)}>
          HAROLD ADJA<sup>©</sup>
        </a>

        <nav className="nav" aria-label="Principal">
          {LINKS.map((k, i) => (
            <a key={k} href={`#${k}`}>
              {t.nav[k]}
              {i < LINKS.length - 1 && <span aria-hidden="true">/</span>}
            </a>
          ))}
        </nav>

        <div className="header__tools">
          <LangSwitch />
          <AccentPicker />
          <a href="#contact" className="btn btn--light btn--sm header__cta">
            {t.nav.cta} <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="burger"
            aria-label={menu ? t.nav.close : t.nav.menu}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((m) => !m)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!menu} inert={menu ? undefined : ''}>
        <nav aria-label="Mobile">
          {LINKS.map((k, i) => (
            <a key={k} href={`#${k}`} style={{ '--i': i }} onClick={() => setMenu(false)}>
              <span className="mono">0{i + 1}</span>
              {t.nav[k]}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--accent" onClick={() => setMenu(false)}>
          {t.nav.cta} <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
