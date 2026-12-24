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

      {/* === SEZIONE 4: CONTENUTO PRINCIPALE MOBILE-FIRST -> DESKTOP === */}
      <main className="flex flex-1 flex-col">
        {/* Fascia superiore compatta su mobile (pt-5 pb-12), più ampia da sm:/md: */}
        <div className="bg-blueprint-banner relative overflow-hidden bg-primary px-3 pt-5 pb-12 text-center text-white dark:bg-transparent sm:px-6 sm:pt-8 sm:pb-16 md:pt-10 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-1/2 h-56 w-56 translate-x-1/2 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-white sm:px-3.5 sm:text-xs">
              Panoramica Rapida in 4 Passaggi
            </span>
            <h1 className="mt-2.5 font-heading text-xl font-bold uppercase tracking-tight text-white sm:mt-3 sm:text-2xl lg:text-3xl">
              Prepara la tua richiesta per{' '}
              <span className="text-zinc-200 underline decoration-white/30 underline-offset-4">CktEdilizia</span>
            </h1>
            <p className="mt-1.5 text-xs text-white/80 sm:mt-2 sm:text-sm md:text-base">
              Rispondi a poche domande e allega eventuali foto: otterrai subito
              un messaggio chiaro pronto da inviare.
            </p>

            {/* Micro-badge di fiducia compatti (Mobile-First, wrappano su schermi stretti) */}
            <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-white/90 sm:mt-4 sm:gap-x-5 sm:text-xs">
              <li className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-zinc-300" />
                <span>10+ Anni Esperienza</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-300" />
                <span>Roma e Dintorni</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-zinc-300" />
                <span>Risposta in 24h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contenitore flottante: su mobile px-3 e -mt-8, su tablet/desktop più respiro fino a lg:max-w-4xl */}
        <div className="relative z-10 mx-auto -mt-8 w-full max-w-3xl flex-1 px-3 pb-6 sm:px-6 md:-mt-12 md:pb-10 lg:max-w-4xl">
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
