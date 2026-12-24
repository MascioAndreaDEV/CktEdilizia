// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE RECAPITI ===
import { Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsappUrl } from '../config/siteConfig';

// === SEZIONE 2: COMPONENTE STICKY BAR INFERIORE PER SMARTPHONE ===
// Visibile SOLO su dispositivi mobili (md:hidden) e fissata in basso (fixed bottom-0).
// Risponde alla priorità #1 del cliente: permettere a chi naviga da smartphone
// di avviare una chiamata telefonica diretta o aprire WhatsApp con il pollice in qualsiasi momento.
export default function MobileStickyBar() {
  return (
    <div
      role="region"
      aria-label="Contatto rapido mobile"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-secondary/95 px-3 py-2.5 shadow-2xl backdrop-blur-md md:hidden"
    >
      {/* === SEZIONE 3: GRIGLIA A 2 COLONNE TOUCH-FRIENDLY (MIN-H-[48PX]) === */}
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        {/* Bottone 1 (Priorità Cliente): Chiamata Telefonica Diretta ad alto contrasto (Bianco su Antracite) */}
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-primary shadow-md transition active:scale-95"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span>Chiama Ora</span>
        </a>

        {/* Bottone 2: Contatto Rapido WhatsApp */}
        <a
          href={getWhatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-primary px-3 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-white shadow-md transition active:scale-95"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-white" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

