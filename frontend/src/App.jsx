// === SEZIONE 1: IMPORT DEI COMPONENTI, CONFIGURAZIONE E ICONE ===
import { Award, PaintRoller, Hammer, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsappUrl } from './config/siteConfig';
import Navbar from './components/Navbar';
import MobileStickyBar from './components/MobileStickyBar';

// === SEZIONE 2: COMPONENTE PRINCIPALE APP (LAYOUT MOBILE-FIRST) ===
export default function App() {
  return (
    /* pb-24 su mobile lascia lo spazio necessario alla MobileStickyBar fissa in basso,
       evitando che copra gli ultimi contenuti della pagina; md:pb-0 lo azzera da tablet in su */
    <div className="min-h-screen bg-bg pb-24 text-text font-body md:pb-0">
      {/* === SEZIONE 3: HEADER DI NAVIGAZIONE STICKY === */}
      <Navbar />

      {/* === SEZIONE 4: ANTEPRIMA DEL DESIGN SYSTEM DEFINITIVO (BLACK & GOLD ELEGANCE) === */}
      {/* Mobile-First: px-4 py-8 e colonna singola su smartphone, espanso con md: su tablet/desktop */}
      <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-8 md:py-14">
        {/* Card Hero di Verifica Palette & Tipografia Definitive */}
        <section className="rounded-3xl bg-primary p-6 text-white shadow-xl md:p-10">
          {/* Badge 10+ Anni di Esperienza & Area Geografica */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-on-accent">
            <Award className="h-4 w-4" />
            <span>
              {SITE_CONFIG.experienceBadge} • {SITE_CONFIG.serviceArea}
            </span>
          </div>

          {/* Titolo principale con Space Grotesk (font-heading) */}
          <h1 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight md:text-5xl">
            {SITE_CONFIG.brandName}: {SITE_CONFIG.tagline}
          </h1>

          {/* Paragrafo descrittivo con DM Sans (font-body) */}
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
            Interventi precisi, cantieri puliti e tempi certi a Roma e provincia
            per privati, B&amp;B, studi tecnici e uffici commerciali.
          </p>

          {/* Pulsanti Touch-Friendly Mobile-First (min-h-[48px], impilati su mobile con flex-col) */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-on-accent shadow-md transition active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Chiama Ora ({SITE_CONFIG.phoneDisplay})
            </a>

            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              Scrivici su WhatsApp
            </a>
          </div>
        </section>

        {/* Card Superficie (bg-surface) per verificare il contrasto secondario della palette */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-primary/10 bg-surface p-5">
            <div className="mb-2 flex items-center gap-2 font-heading text-lg font-bold uppercase text-primary">
              <Hammer className="h-5 w-5 text-accent" />
              <span>Opere in Cartongesso</span>
            </div>
            <p className="text-sm text-muted">
              Controsoffitti, pareti divisorie isolanti, velette luminose LED e
              nicchie su misura realizzate a regola d&apos;arte.
            </p>
          </div>

          <div className="rounded-2xl border border-primary/10 bg-surface p-5">
            <div className="mb-2 flex items-center gap-2 font-heading text-lg font-bold uppercase text-primary">
              <PaintRoller className="h-5 w-5 text-accent" />
              <span>Tinteggiatura Interno &amp; Esterno</span>
            </div>
            <p className="text-sm text-muted">
              Stuccatura, rasatura, trattamenti antimuffa, pittura lavabile e
              ripristino facciate per appartamenti e locali commerciali.
            </p>
          </div>
        </section>
      </main>

      {/* === SEZIONE 5: BARRA INFERIORE FISSA SU SMARTPHONE (CHIAMATA + WHATSAPP) === */}
      <MobileStickyBar />
    </div>
  );
}
