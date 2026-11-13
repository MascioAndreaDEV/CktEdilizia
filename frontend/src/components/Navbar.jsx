// === SEZIONE 1: IMPORT HOOK DI REACT, ICONE E CONFIGURAZIONE ===
import { useState } from 'react';
import { Hammer, MapPin, Menu, Phone, X, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// === SEZIONE 2: VOCI DI NAVIGAZIONE (ANCORE INTERNE ALLA PAGINA) ===
const NAV_LINKS = [
  { label: 'Servizi', href: '#servizi' },
  { label: 'Per Chi Lavoriamo', href: '#target' },
  { label: 'Lavori Svolti', href: '#lavori' },
  { label: 'Recensioni', href: '#recensioni' },
  { label: 'Preventivo 24h', href: '#preventivo' },
];

// === SEZIONE 3: COMPONENTE NAVBAR MOBILE-FIRST ===
export default function Navbar() {
  // Stato booleano per aprire/chiudere il menu a tendina su smartphone
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Funzione helper per chiudere il menu mobile quando l'utente clicca su un link
  const handleCloseMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-primary/95 text-white backdrop-blur-md">
      {/* === SEZIONE 4: BARRA PRINCIPALE (LOGO + NAV DESKTOP + PULSANTE HAMBURGER) === */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        {/* Blocco Sinistro: Logo CktEdilizia + Badge Geografico "Roma e Dintorni" */}
        <a
          href="#"
          className="flex items-center gap-2.5 focus:outline-none"
          onClick={handleCloseMenu}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-on-accent shadow-sm">
            <Hammer className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold uppercase leading-none tracking-tight text-white md:text-xl">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
              <MapPin className="h-3 w-3" />
              {SITE_CONFIG.serviceArea}
            </span>
          </div>
        </a>

        {/* Blocco Centrale (Visibile da Tablet/Desktop in su con lg:flex) */}
        <nav
          aria-label="Navigazione principale"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Blocco Destro Desktop: CTA Primaria "Chiama Ora" (Visibile da md:flex) */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#preventivo"
            className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-white transition hover:bg-white/15"
          >
            <FileText className="h-4 w-4 text-accent" />
            Preventivo
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 active:scale-95"
          >
            <Phone className="h-4 w-4" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        {/* Blocco Destro Mobile: Azione Rapida Preventivo + Bottone Hamburger (min-h-[44px]) */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#preventivo"
            onClick={handleCloseMenu}
            className="flex min-h-[44px] items-center gap-1 rounded-xl border border-accent/40 bg-accent/15 px-3 py-2 font-heading text-xs font-bold uppercase tracking-wide text-accent"
          >
            <FileText className="h-3.5 w-3.5" />
            Preventivo
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition active:scale-95"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-accent" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* === SEZIONE 5: MENU A TENDINA MOBILE (COLLASSABILE) === */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-white/10 bg-primary px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleCloseMenu}
                  className="flex min-h-[44px] items-center rounded-xl px-3 font-heading text-sm font-semibold uppercase tracking-wide text-white/90 transition hover:bg-white/10 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

