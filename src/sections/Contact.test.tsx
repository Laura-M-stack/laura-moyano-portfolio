import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Contact } from './Contact';
import { LanguageProvider } from '../context/LanguageContext';

describe('Contact section', () => {
  it('renders email, LinkedIn and GitHub links with a non-empty href', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThanOrEqual(3);

    links.forEach((link: HTMLElement) => {
      const href = link.getAttribute('href');
      expect(href).toBeTruthy();
      expect(href).not.toBe('#');
    });
  });

  it('links to the contact form and to email, both saying it comes from the portfolio, and has no phone number', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );

    const form = screen.getByRole('link', { name: /message|mensaje/i });
    const url = new URL(form.getAttribute('href') ?? '');
    expect(url.hostname).toBe('laura-moyano-web.pages.dev');
    expect(url.hash).toBe('#contacto');
    expect(url.searchParams.get('consulta')).toMatch(/portfolio/i);

    const mail = screen.getByRole('link', { name: /correo|email/i });
    const href = mail.getAttribute('href') ?? '';
    expect(href.startsWith('mailto:')).toBe(true);
    const params = new URLSearchParams(href.split('?')[1] ?? '');
    expect(params.get('body')).toMatch(/portfolio/i);
    expect(screen.queryByRole('link', { name: /whatsapp/i })).toBeNull();
    screen.getAllByRole('link').forEach((a: HTMLElement) => expect(a.getAttribute('href')).not.toMatch(/wa\.me/));
    // La dirección no se muestra como texto: solo el enlace con «escríbeme por correo».
    expect(document.body.textContent).not.toMatch(/@/);
  });
});
