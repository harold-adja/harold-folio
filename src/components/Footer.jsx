import { ArrowUp } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import { SITE } from '../data/site';

export default function Footer() {
  const { t } = usePrefs();
  const year = new Date().getFullYear();
  const socials = [
    SITE.linkedin && ['LinkedIn', SITE.linkedin],
    ['GitHub', SITE.github],
    SITE.whatsapp && ['WhatsApp', `https://wa.me/${SITE.whatsapp}`],
    ['Email', `mailto:${SITE.email}`],
  ].filter(Boolean);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__big" aria-hidden="true">HAROLD ADJA<sup>©</sup></div>
        <div className="footer__grid">
          <div>
            <strong className="footer__brand">HAROLD ADJA</strong>
            <p>{t.footer.role}</p>
            <p className="mono">{SITE.city}</p>
          </div>
          <nav aria-label={t.footer.nav}>
            <p className="mono">{t.footer.nav}</p>
            {['home', 'about', 'services', 'projects', 'contact'].map((k) => (
              <a key={k} href={`#${k}`}>{t.nav[k]}</a>
            ))}
          </nav>
          <div>
            <p className="mono">{t.footer.social}</p>
            {socials.map(([label, href]) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {year} Harold Adja. {t.footer.rights}</span>
          <a href="#home" className="footer__top">
            {t.footer.top} <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
