// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE RECAPITI ===
import {
  CheckCircle2,
  Hammer,
  PaintRoller,
  Phone,
  FileText,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// === SEZIONE 2: DATI STRUTTURATI DEI 2 SERVIZI PRINCIPALI (SCELTI DAL CLIENTE) ===
const CORE_SERVICES = [
  {
    id: 'tinteggiatura',
    badge: 'Interni & Facciate Esterne',
    title: 'Tinteggiatura Interno ed Esterno',
    icon: PaintRoller,
    description:
      'Preparazione meticolosa dei supporti, stuccatura e finiture durature per appartamenti, B&B, uffici e facciate esterne a Roma e dintorni.',
    features: [
      'Tinteggiatura interni con idropitture lavabili, superlavabili e traspiranti',
      'Trattamenti risananti antimuffa, anticondensa e fissativi isolanti',
      'Rasatura completa a gesso o civile di pareti rovinate e stuccatura crepe',
      'Ripristino e pittura esterni: balconi, facciate, scale e cancellate',
    ],
    ctaLabel: 'Chiama per Tinteggiatura',
  },
  {
    id: 'cartongesso',
    badge: 'Strutture & Design su Misura',
    title: 'Opere in Cartongesso',
    icon: Hammer,
    description:
      'Soluzioni architettoniche pulite e veloci per ridistribuire gli spazi, migliorare l’isolamento acustico/termico e integrare illuminazione LED.',
    features: [
      'Pareti divisorie per creare nuove stanze, studi o cabine armadio',
      'Controsoffitti piani, ribassati e velette luminose per faretti e strisce LED',
      'Contropareti con isolamento termo-acustico in lana di roccia e doppia lastra',
      'Librerie in cartongesso, nicchie a filo muro, vani tecnici e copri-impianti',
    ],
    ctaLabel: 'Chiama per Cartongesso',
  },
];

// === SEZIONE 3: COMPONENTE SEZIONE SERVIZI MOBILE-FIRST ===
export default function ServicesSection() {
  return (
    <section
      id="servizi"
      className="scroll-mt-20 py-12 md:py-16"
      aria-labelledby="servizi-heading"
    >
      {/* === SEZIONE 4: INTESTAZIONE SEZIONE === */}
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>Specializzazione Verticale • Roma e Dintorni</span>
          </div>

          <h2
            id="servizi-heading"
            className="font-heading text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl md:text-4xl"
          >
            I Nostri 2 Pilastri di Cantiere
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Ci concentriamo su ciò che sappiamo fare alla perfezione da oltre 10
            anni: pareti impeccabili e strutture in cartongesso eseguite a
            regola d&apos;arte.
          </p>
        </div>

        {/* === SEZIONE 5: GRIGLIA DELLE 2 CARD SERVIZI (1 COLONNA SU MOBILE -> 2 SU DESKTOP) === */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CORE_SERVICES.map((service) => {
            const IconComponent = service.icon;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-primary/10 bg-surface p-6 shadow-sm transition hover:shadow-md md:p-8"
              >
                {/* Parte superiore della card: Icona, Badge, Titolo, Descrizione e Lista */}
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-accent shadow-sm">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-primary/15 bg-white px-3 py-1 font-heading text-xs font-bold uppercase tracking-wide text-primary">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold uppercase text-primary sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  {/* Lista lavorazioni specifiche */}
                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-primary/10 pt-5 text-sm text-text">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Parte inferiore della card: Azioni Touch-Friendly (Chiamata Diretta + Preventivo) */}
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-sm transition hover:brightness-105 active:scale-95"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{service.ctaLabel}</span>
                  </a>

                  <a
                    href="#preventivo"
                    className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-primary/20 bg-white px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-white"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-accent" />
                    <span>Chiedi Stima m²</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

