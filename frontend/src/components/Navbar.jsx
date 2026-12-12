// === SEZIONE 1: IMPORT HOOK DI REACT, ICONE E CONFIGURAZIONE CENTRALIZZATA ===
import { useEffect, useState } from 'react';
import { Hammer, MapPin, Moon, Phone, Sun } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const THEME_STORAGE_KEY = 'ckt-theme';

// === SEZIONE 2: COMPONENTE NAVBAR MOBILE-FIRST -> DESKTOP ===
// Su smartphone (< md) mostra solo Logo a sinistra e Toggle Sole/Luna a destra,
// lasciando la chiamata alla MobileStickyBar in basso per evitare doppioni e affollamento.
// Da tablet/desktop (md:flex) aggiunge il pulsante diretto con il numero di telefono.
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
      {/* === SEZIONE 3: BARRA PRINCIPALE (LOGO + AZIONI ADATTIVE) === */}
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-3">
        {/* Blocco Sinistro: Logo CktEdilizia + Sottotitolo "Roma e Dintorni" */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent shadow-sm sm:h-10 sm:w-10">
            <Hammer className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-base font-bold uppercase leading-none tracking-tight text-white sm:text-lg md:text-xl">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
              <MapPin className="h-3 w-3 shrink-0" />
              <span>{SITE_CONFIG.serviceArea}</span>
            </span>
          </div>
        </div>

        {/* Blocco Destro: Toggle Sole/Luna sempre visibile + Chiama Ora da Tablet/Desktop (md:) */}
        <div className="flex items-center gap-2.5">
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
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-accent px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 active:scale-95 md:inline-flex"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
