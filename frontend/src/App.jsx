// === SEZIONE 1: IMPORT DEI COMPONENTI E DELLE ICONE ===
import { PaintRoller, Hammer } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MobileStickyBar from './components/MobileStickyBar';

// === SEZIONE 2: COMPONENTE PRINCIPALE APP (LAYOUT MOBILE-FIRST) ===
export default function App() {
  return (
    /* pb-24 su mobile lascia lo spazio necessario alla MobileStickyBar fissa in basso,
       evitando che copra gli ultimi contenuti della pagina; md:pb-0 lo azzera da tablet in su */
    <div className="min-h-screen bg-bg pb-24 text-text font-body md:pb-0">
      {/* === SEZIONE 3: HEADER DI NAVIGAZIONE STICKY === */}
      <Navbar />

      {/* === SEZIONE 4: HERO SECTION MOBILE-FIRST (ROMA E DINTORNI + CTA CHIAMATA) === */}
      <Hero />

      {/* === SEZIONE 5: CONTENUTO PRINCIPALE IN FASE DI COSTRUZIONE === */}
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-14">
        {/* Card Superficie (bg-surface) temporanee in attesa di ServicesSection.jsx */}
        <section id="servizi" className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
