// === SEZIONE 1: IMPORT DEI COMPONENTI ===
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import TargetSection from './components/TargetSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

// === SEZIONE 2: COMPONENTE PRINCIPALE APP (LAYOUT MOBILE-FIRST) ===
export default function App() {
  return (
    /* pb-24 su mobile lascia lo spazio necessario alla MobileStickyBar fissa in basso,
       evitando che copra gli ultimi contenuti della pagina; md:pb-0 lo azzera da tablet in su */
    <div className="min-h-screen bg-bg pb-24 text-text font-body md:pb-0">
      {/* === SEZIONE 3: HEADER DI NAVIGAZIONE STICKY === */}
      <Navbar />

      {/* === SEZIONE 4: CONTENUTO PRINCIPALE DELLA PAGINA === */}
      <main>
        {/* Hero Section: Proposta di valore + CTA Chiamata Diretta */}
        <Hero />

        {/* Sezione Servizi: Tinteggiatura Interno/Esterno & Opere in Cartongesso */}
        <ServicesSection />

        {/* Sezione Target: Privati, B&B, Studi Tecnici/Agenzie, Negozi/Uffici */}
        <TargetSection />

        {/* Sezione Testimonianze: 3 Recensioni Clienti Recenti su Roma */}
        <TestimonialsSection />
      </main>

      {/* === SEZIONE 5: FOOTER AZIENDALE CON ACCESSO AREA ARTIGIANO === */}
      <Footer />

      {/* === SEZIONE 6: BARRA INFERIORE FISSA SU SMARTPHONE (CHIAMATA + WHATSAPP) === */}
      <MobileStickyBar />
    </div>
  );
}
