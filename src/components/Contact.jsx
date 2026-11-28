import { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Linkedin, Github, Send } from 'lucide-react';
import { usePrefs } from '../context/Preferences';
import { SITE } from '../data/site';

// Envoi par FormSubmit (formsubmit.co) : les messages arrivent directement dans la boîte mail.
// Au tout premier envoi, FormSubmit envoie un mail d'activation à SITE.email : cliquer sur le lien une fois.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${SITE.email}`;

export default function Contact() {
  const { t } = usePrefs();
  const f = t.contact.form;
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    try {
      if (data._honey) throw new Error('spam');
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          _subject: `Portfolio : nouveau message de ${data.name}`,
          _replyto: data.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === 'false' || json.success === false) throw new Error(String(res.status));
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const wa = SITE.whatsapp
    ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.contact.whatsappMsg)}`
    : null;

  return (
    <section id="contact" className="section section--dark contact" aria-labelledby="contact-title">
      <div className="container">
        <span className="shead__label" data-reveal>{t.contact.label}</span>
        <h2 id="contact-title" className="contact__title" data-reveal>
          {t.contact.title[0]}<em>{t.contact.title[1]}</em>
        </h2>

        <div className="contact__grid">
          <div className="contact__side" data-reveal>
            <p className="contact__text">{t.contact.text}</p>
            <p className="mono contact__direct">{t.contact.direct}</p>
            <ul className="contact__links">
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Mail size={18} /> <span>{SITE.email}</span> <ArrowUpRight size={16} />
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={18} /> <span>{t.contact.whatsapp}</span> <ArrowUpRight size={16} />
                  </a>
                </li>
              )}
              {SITE.linkedin && (
                <li>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={18} /> <span>LinkedIn</span> <ArrowUpRight size={16} />
                  </a>
                </li>
              )}
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                  <Github size={18} /> <span>GitHub</span> <ArrowUpRight size={16} />
                </a>
              </li>
            </ul>
          </div>

          <form
            className="form"
            name="contact"
            method="POST"
            onSubmit={onSubmit}
            data-reveal
          >
            <p hidden>
              <label>Ne pas remplir <input name="_honey" tabIndex={-1} autoComplete="off" /></label>
            </p>
            <div className="form__row">
              <label className="field">
                <span>{f.name}</span>
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label className="field">
                <span>{f.email}</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
            </div>
            <fieldset className="field">
              <legend>{f.type}</legend>
              <div className="chips">
                {f.types.map((type, i) => (
                  <label key={type} className="chip">
                    <input type="radio" name="type" value={type} defaultChecked={i === 0} />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="field">
              <span>{f.message}</span>
              <textarea name="message" rows="5" required />
            </label>
            <button type="submit" className="btn btn--accent btn--block" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.send} <Send size={16} />
            </button>
            <p className={`form__status is-${status}`} role="status" aria-live="polite">
              {status === 'success' && f.success}
              {status === 'error' && f.error}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
