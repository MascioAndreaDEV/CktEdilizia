// === SEZIONE 1: IMPORT DEI COMPONENTI SPA E ICONE ===
import { Award, Clock, MapPin } from 'lucide-react';
import Navbar from './components/Navbar';
import QuoteWizard from './components/wizard/QuoteWizard';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

// === SEZIONE 2: COMPONENTE PRINCIPALE APP (SPA MINIMALISTA MOBILE-FIRST) ===
export default function App() {
  return (
    /* flex-col + min-h-screen mantiene il Footer ancorato in basso;
       pb-24 su mobile evita che la MobileStickyBar copra i pulsanti del wizard */
    <div className="bg-page-texture flex min-h-screen flex-col bg-page pb-24 text-ink font-body transition-colors duration-300 md:pb-0">
      {/* === SEZIONE 3: HEADER COMPATTO === */}
      <Navbar />

      {/* === SEZIONE 4: CONTENUTO PRINCIPALE CON TOP-BANNER NAVY E CARD FLOTTANTE === */}
      <main className="flex flex-1 flex-col">
        {/* Fascia superiore Blu Navy con griglia blueprint e fusione continua in Dark Mode */}
        <div className="bg-blueprint-banner relative overflow-hidden bg-primary px-4 pt-7 pb-16 text-center text-white dark:bg-transparent sm:pt-10 sm:pb-20 md:px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-1/2 h-56 w-56 translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-accent">
              Panoramica Rapida in 4 Passaggi
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
              Prepara la tua richiesta per{' '}
              <span className="text-accent">CktEdilizia</span>
            </h1>
            <p className="mt-2 text-sm text-white/80 sm:text-base">
              Rispondi a poche domande e allega eventuali foto: otterrai subito
              un messaggio chiaro pronto da inviare.
            </p>

            {/* Micro-badge di fiducia compatti (Mobile-First, wrappano su schermi stretti) */}
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/90">
              <li className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-accent" />
                <span>10+ Anni Esperienza</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>Roma e Dintorni</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" />
                <span>Risposta in 24h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contenitore flottante: -mt-10/-mt-12 sovrappone la card al bordo Navy con alone oro dietro */}
        <div className="relative z-10 mx-auto -mt-10 w-full max-w-3xl flex-1 px-4 pb-8 md:-mt-12 md:px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-6 -z-10 h-64 rounded-full bg-accent/10 blur-3xl"
          />
          <QuoteWizard />
        </div>
      </main>

      {/* === SEZIONE 5: FOOTER ESSENZIALE === */}
      <Footer />

      {/* === SEZIONE 6: BARRA INFERIORE FISSA SU SMARTPHONE === */}
      <MobileStickyBar />
    </div>
  );
}
