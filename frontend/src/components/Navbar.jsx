// === SEZIONE 1: IMPORT HOOK DI REACT, ICONE E CONFIGURAZIONE CENTRALIZZATA ===
import { useEffect, useState } from 'react';
import { Hammer, MapPin, Moon, Phone, Sun } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const THEME_STORAGE_KEY = 'ckt-theme';

// === SEZIONE 2: COMPONENTE NAVBAR COMPATTA PER SPA ===
// Include il logo, il badge Roma, il toggle Sole/Luna (Dark Mode di default) e la CTA Chiama Ora.
export default function Navbar() {
  // Inizializziamo in Dark Mode a meno che l'utente non abbia salvato 'light' in precedenza
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) !== 'light';
    } catch {
      return true;
    }
  });

  // Sincronizziamo la classe .dark su <html> e persistiamo la preferenza in localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignora errori storage in contesti privati restrittivi
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-primary/95 text-white backdrop-blur-md">
      {/* === SEZIONE 3: BARRA PRINCIPALE (LOGO + TOGGLE TEMA + CTA CHIAMATA) === */}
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

        {/* Blocco Destro: Toggle Sole/Luna + Pulsante Chiama Ora (min-h-[44px]) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Passa a tema chiaro' : 'Passa a tema scuro'}
            title={isDark ? 'Tema chiaro' : 'Tema scuro'}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 text-accent transition hover:bg-white/15 active:scale-95"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={SITE_CONFIG.phoneHref}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 active:scale-95 sm:px-4"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">Chiama Ora</span>
            <span className="hidden sm:inline">{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
