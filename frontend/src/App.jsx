// === SEZIONE 1: IMPORT DEI COMPONENTI SPA ===
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

// === SEZIONE 2: COMPONENTE PRINCIPALE APP (SPA MINIMALISTA MOBILE-FIRST) ===
export default function App() {
  return (
    /* flex-col + min-h-screen permette al <main> (flex-1) di occupare tutto lo spazio disponibile,
       mantenendo il Footer sempre ancorato in basso; pb-24 su mobile evita sovrapposizioni con MobileStickyBar */
    <div className="flex min-h-screen flex-col bg-surface/40 pb-24 text-text font-body md:pb-0">
      {/* === SEZIONE 3: HEADER COMPATTO === */}
      <Navbar />

      {/* === SEZIONE 4: AREA CENTRALE DEDICATA AL WIZARD GUIDATO === */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-6 md:px-6 md:py-10">
        {/* Intestazione sintetica della SPA */}
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-primary px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-accent">
            Panoramica Rapida in 4 Passaggi
          </span>
          <h1 className="mt-3 font-heading text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
            Prepara la tua richiesta per{' '}
            <span className="text-accent">CktEdilizia</span>
          </h1>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Rispondi a poche domande e allega eventuali foto: otterrai subito un
            messaggio chiaro pronto da inviare.
          </p>
        </div>

        {/* Segnaposto temporaneo del Wizard (verrà sostituito nel Checkpoint 3) */}
        <div className="rounded-2xl border border-primary/10 bg-bg p-6 text-center shadow-sm">
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
            Contenitore Wizard — In arrivo al Checkpoint 3
          </p>
        </div>
      </main>

      {/* === SEZIONE 5: FOOTER ESSENZIALE === */}
      <Footer />

      {/* === SEZIONE 6: BARRA INFERIORE FISSA SU SMARTPHONE === */}
      <MobileStickyBar />
    </div>
  );
}
