// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE CENTRALIZZATA ===
import { Hammer, Lock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsappUrl } from '../config/siteConfig';

// === SEZIONE 2: COMPONENTE FOOTER (SFONDO NERO PURO #000000 - BLACK & GOLD ELEGANCE) ===
export default function Footer({ onOpenAdminModal }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-secondary text-white">
      {/* === SEZIONE 3: GRIGLIA INFORMATIVA A 3 COLONNE (1 COLONNA SU MOBILE) === */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        {/* Colonna 1: Identità Brand & Esperienza */}
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-on-accent">
              <Hammer className="h-5 w-5" />
            </div>
            <div>
              <span className="font-heading text-lg font-bold uppercase tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
              <p className="text-xs font-medium text-accent">
                {SITE_CONFIG.experienceBadge}
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Specialisti in tinteggiatura interno ed esterno e opere in
            cartongesso per privati, B&amp;B, studi tecnici e attività
            commerciali in tutta Roma e provincia.
          </p>
        </div>

        {/* Colonna 2: Navigazione Rapida & Servizi */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
            Navigazione Rapida
          </h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-white/80">
            <li>
              <a href="#servizi" className="transition hover:text-accent">
                Tinteggiatura Interno ed Esterno
              </a>
            </li>
            <li>
              <a href="#servizi" className="transition hover:text-accent">
                Opere in Cartongesso su Misura
              </a>
            </li>
            <li>
              <a href="#target" className="transition hover:text-accent">
                Soluzioni per Privati, B&amp;B e Studi Tecnici
              </a>
            </li>
            <li>
              <a href="#lavori" className="transition hover:text-accent">
                Galleria Lavori Svolti
              </a>
            </li>
            <li>
              <a href="#preventivo" className="transition hover:text-accent">
                Richiedi Preventivo con Foto
              </a>
            </li>
          </ul>
        </div>

        {/* Colonna 3: Contatti Diretti Roma */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
            Contatti &amp; Sopralluoghi
          </h3>

          <ul className="mt-3 flex flex-col gap-3 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              <span>Operativi a {SITE_CONFIG.serviceArea}</span>
            </li>
            <li>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 font-heading font-bold text-white transition hover:text-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>Chiama: {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white/85 transition hover:text-accent"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
                <span>WhatsApp Diretto Cantiere</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* === SEZIONE 4: BARRA COPYRIGHT & ACCESSO AREA ARTIGIANO (UPLOAD FOTO AUTONOMO) === */}
      <div className="border-t border-white/10 bg-black/40 px-4 py-4 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-white/60 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.brandName} — Tutti i diritti riservati.
          </p>

          {/* Pulsante discreto per permettere al cliente di caricare nuove foto in autonomia (Fase 4) */}
          <button
            type="button"
            onClick={() => {
              if (onOpenAdminModal) {
                onOpenAdminModal();
              } else {
                window.location.hash = '#lavori';
              }
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-wide text-white/75 transition hover:border-accent/50 hover:text-accent"
          >
            <Lock className="h-3 w-3 text-accent" />
            <span>Area Artigiano • Carica Foto Lavori</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

