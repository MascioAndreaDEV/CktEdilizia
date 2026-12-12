// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE CENTRALIZZATA ===
import { Hammer, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// Calcoliamo l'anno corrente a livello di modulo per evitare chiamate impure durante il render
const CURRENT_YEAR = new Date().getFullYear();

// === SEZIONE 2: FOOTER ESSENZIALE PER SPA ===
// Coerente con Navbar e Top-Banner (Blu Navy in Light Mode, vetro Navy profondo in Dark Mode).
export default function Footer() {
  return (
    <footer className="border-t border-line bg-primary text-white transition-colors duration-300 dark:bg-[#0B1324]/75 dark:backdrop-blur-md">
      {/* === SEZIONE 3: CONTENITORE COMPATTO MOBILE-FIRST === */}
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center md:px-6">
        {/* Identità Brand & Zona */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-on-accent">
            <Hammer className="h-4 w-4" />
          </div>
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-tight text-white">
              {SITE_CONFIG.brandName} — {SITE_CONFIG.experienceBadge}
            </p>
            <p className="inline-flex items-center gap-1 text-xs text-white/70">
              <MapPin className="h-3 w-3 text-accent" />
              {SITE_CONFIG.tagline} • {SITE_CONFIG.serviceArea}
            </p>
          </div>
        </div>

        {/* Recapito Rapido & Copyright */}
        <div className="flex flex-col items-start gap-1 text-xs text-white/65 sm:items-end">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-accent transition hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            {SITE_CONFIG.phoneDisplay}
          </a>
          <span>
            © {CURRENT_YEAR} {SITE_CONFIG.brandName}. Tutti i diritti riservati.
          </span>
        </div>
      </div>
    </footer>
  );
}
