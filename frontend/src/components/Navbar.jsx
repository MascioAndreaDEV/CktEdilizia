// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE CENTRALIZZATA ===
import { Hammer, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// === SEZIONE 2: COMPONENTE NAVBAR COMPATTA PER SPA ===
// Rimuoviamo i link di navigazione multi-sezione per lasciare l'utente focalizzato sul Wizard,
// mantenendo sempre accessibile la chiamata telefonica diretta in primo piano.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-primary/95 text-white backdrop-blur-md">
      {/* === SEZIONE 3: BARRA PRINCIPALE (LOGO + CTA CHIAMATA DIRETTA) === */}
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        {/* Blocco Sinistro: Logo CktEdilizia + Badge Geografico "Roma e Dintorni" */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent shadow-sm">
            <Hammer className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold uppercase leading-none tracking-tight text-white md:text-xl">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
              <MapPin className="h-3 w-3 shrink-0" />
              {SITE_CONFIG.serviceArea}
            </span>
          </div>
        </div>

        {/* Blocco Destro: Pulsante Chiama Ora (min-h-[44px] per usabilità mobile) */}
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 active:scale-95 sm:px-4"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span className="sm:hidden">Chiama Ora</span>
          <span className="hidden sm:inline">{SITE_CONFIG.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
}
