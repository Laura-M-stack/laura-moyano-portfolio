import React from 'react';
import { profile } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n';

export const Contact: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const c = t.contact;
  // El formulario del sitio de servicios (llega por mail) funciona aunque la persona no tenga un programa de
  // correo configurado, que es lo que pasa con un mailto en muchas compus. El mensaje dice que viene del portfolio.
  const formulario = `${profile.links.contactForm[language]}?consulta=${encodeURIComponent(c.emailBody)}&utm_source=portfolio#contacto`;
  const email = `${profile.links.email}?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(c.emailBody)}`;

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <p className="section-label">
        <span className="section-num">07</span>
        {t.navbar.contact}
      </p>
      <h2 className="contact-title" id="contact-title">
        {c.titleStart} <em>{c.titleEmphasis}</em>
      </h2>
      <p className="contact-intro">{c.intro}</p>

      <a href={formulario} className="contact-email" target="_blank" rel="noreferrer">
        {c.formCta}
        <span aria-hidden="true">→</span>
      </a>
      <p className="contact-alt">
        {c.orEmail} <a href={email}>{c.emailSubtitle}</a>
      </p>

      <ul className="contact-links">
        <li>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </section>
  );
};
