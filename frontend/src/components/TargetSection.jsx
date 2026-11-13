// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE RECAPITI ===
import {
  BedDouble,
  Briefcase,
  Compass,
  Home,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// === SEZIONE 2: I 4 SEGMENTI DI CLIENTELA TARGET (DAL QUESTIONARIO CLIENTE) ===
const TARGET_SEGMENTS = [
  {
    id: 'privati',
    title: 'Privati & Proprietari di Casa',
    subtitle: 'Appartamenti e Ville a Roma',
    icon: Home,
    description:
      'Vuoi rinfrescare le pareti di casa, eliminare tracce di umidità o ricavare una stanza in più con il cartongesso? Lavoriamo proteggendo mobili e parquet, lasciando tutto pulito.',
    highlight: 'Protezione arredi e zero stress',
  },
  {
    id: 'bnb',
    title: 'B&B, Case Vacanze & Investitori',
    subtitle: 'Interventi Rapidi tra Check-out e Check-in',
    icon: BedDouble,
    description:
      'A Roma un immobile turistico fermo significa mancato incasso. Eseguiamo ritocchi, tinteggiature complete e pareti divisorie in tempi strettissimi per mantenere le tue recensioni a 5 stelle.',
    highlight: 'Consegna rapida garantita',
  },
  {
    id: 'studi-tecnici',
    title: 'Studi Tecnici, Architetti & Agenzie',
    subtitle: 'Partner Esecutivo Affidabile',
    icon: Compass,
    description:
      'Collaboriamo con architetti, geometri e agenzie immobiliari per realizzare controsoffitti di design, velette LED a disegno tecnico e valorizzazione immobili prima della vendita o locazione.',
    highlight: 'Massima fedeltà al progetto',
  },
  {
    id: 'negozi-uffici',
    title: 'Negozi & Uffici Commerciali',
    subtitle: 'Spazi di Lavoro e Attività al Pubblico',
    icon: Briefcase,
    description:
      'Riqualifichiamo uffici, studi professionali e negozi con pareti in cartongesso fonoassorbenti e tinteggiature coordinate all’identità del tuo locale, concordando orari flessibili.',
    highlight: 'Orari concordati per non fermarti',
  },
];

// === SEZIONE 3: COMPONENTE SEZIONE TARGET CLIENTI MOBILE-FIRST ===
export default function TargetSection() {
  return (
    <section
      id="target"
      className="scroll-mt-20 bg-primary py-12 text-white md:py-16"
      aria-labelledby="target-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* === SEZIONE 4: INTESTAZIONE CON CTA TELEFONICA DIRETTA === */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-accent px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-on-accent">
              Soluzioni Dedicate per Ogni Esigenza
            </span>
            <h2
              id="target-heading"
              className="mt-3 font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl md:text-4xl"
            >
              Con Chi Lavoriamo a Roma e Provincia
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              Ogni cantiere ha ritmi ed esigenze diverse: adattiamo
              l&apos;organizzazione del lavoro in base al tuo immobile.
            </p>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent/15 px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-accent transition hover:bg-accent hover:text-on-accent"
          >
            <Phone className="h-4 w-4" />
            <span>Parla con l&apos;Artigiano</span>
          </a>
        </div>

        {/* === SEZIONE 5: GRIGLIA DELLE 4 CARD TARGET (1 COL -> 2 COL -> 4 COL) === */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TARGET_SEGMENTS.map((segment) => {
            const IconComponent = segment.icon;

            return (
              <article
                key={segment.id}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-secondary/55 p-5 shadow-lg transition hover:border-accent/50"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-on-accent">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <h3 className="font-heading text-lg font-bold uppercase leading-snug text-white">
                    {segment.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-accent">
                    {segment.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {segment.description}
                  </p>
                </div>

                {/* Pillola punto di forza in basso */}
                <div className="mt-5 border-t border-white/10 pt-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wide text-accent">
                    ✓ {segment.highlight}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

