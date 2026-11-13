// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE RECAPITI ===
import { MapPin, MessageSquareQuote, Phone, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// === SEZIONE 2: DATI DELLE 3 TESTIMONIANZE CLIENTI RECENTI (ROMA E DINTORNI) ===
// Struttura snella da 3 recensioni verificate (come indicato dal cliente nel questionario),
// pronta per essere aggiornata con i testi definitivi dei suoi ultimi cantieri.
const CLIENT_TESTIMONIALS = [
  {
    id: 'recensione-1',
    clientName: 'Marco R.',
    clientRole: 'Proprietario Appartamento',
    romeZone: 'Roma • Zona Prati',
    serviceTag: 'Cartongesso & Velette LED',
    quote:
      'Abbiamo chiamato CktEdilizia per realizzare un ribassamento in cartongesso con faretti e strisce LED in salone più la tinteggiatura completa. Lavoro pulitissimo, mobili protetti alla perfezione e tempi rispettati al giorno.',
  },
  {
    id: 'recensione-2',
    clientName: 'Elena V.',
    clientRole: 'Gestore B&B / Casa Vacanze',
    romeZone: 'Roma • San Giovanni',
    serviceTag: 'Tinteggiatura Rapida B&B',
    quote:
      'Avevo solo tre giorni liberi tra un check-out e i nuovi ospiti per risistemare due camere e risolvere un problema di umidità. Puntuali, veloci e pareti tornate come nuove senza odori forti.',
  },
  {
    id: 'recensione-3',
    clientName: 'Arch. Davide L.',
    clientRole: 'Studio Tecnico & Progettazione',
    romeZone: 'Roma • EUR / Montagnola',
    serviceTag: 'Pareti Divisorie & Rasatura',
    quote:
      'Collaboro con loro per diversi cantieri residenziali e uffici a Roma. Eseguono tramezzi in cartongesso isolati acusticamente e rasature a regola d’arte, seguendo i disegni tecnici senza imprevisti.',
  },
];

// === SEZIONE 3: COMPONENTE TESTIMONIANZE MOBILE-FIRST ===
export default function TestimonialsSection() {
  return (
    <section
      id="recensioni"
      className="scroll-mt-20 py-12 md:py-16"
      aria-labelledby="recensioni-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* === SEZIONE 4: INTESTAZIONE SEZIONE RECENSIONI === */}
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <MessageSquareQuote className="h-3.5 w-3.5 text-accent" />
            <span>La Parola ai Clienti di Roma</span>
          </div>

          <h2
            id="recensioni-heading"
            className="font-heading text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl md:text-4xl"
          >
            Chi Ci Ha Scelto per Casa, B&amp;B o Ufficio
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            La nostra migliore pubblicità è il passaparola di chi ha visto la
            cura con cui proteggiamo gli ambienti e rifiniamo ogni parete.
          </p>
        </div>

        {/* === SEZIONE 5: GRIGLIA DELLE 3 TESTIMONIANZE (1 COLONNA SU MOBILE -> 3 SU DESKTOP) === */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLIENT_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-primary/10 bg-surface p-6 shadow-sm"
            >
              <div>
                {/* Riga superiore: 5 Stelle Oro + Badge Tipo Lavoro */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-accent"
                    aria-label="Valutazione 5 stelle su 5"
                  >
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>

                  <span className="rounded-full bg-primary px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wide text-accent">
                    {item.serviceTag}
                  </span>
                </div>

                {/* Testo della testimonianza */}
                <blockquote className="text-sm italic leading-relaxed text-text">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Footer della card: Nome Cliente, Ruolo e Quartiere di Roma */}
              <div className="mt-6 flex items-center justify-between border-t border-primary/10 pt-4">
                <div>
                  <div className="font-heading text-sm font-bold uppercase text-primary">
                    {item.clientName}
                  </div>
                  <div className="text-xs text-muted">{item.clientRole}</div>
                </div>

                <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-primary">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {item.romeZone}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* === SEZIONE 6: BANNER INFERIORE DI CONVERSIONE TELEFONICA === */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary/15 bg-primary p-5 text-white sm:flex-row sm:items-center md:p-6">
          <div>
            <h3 className="font-heading text-base font-bold uppercase text-white sm:text-lg">
              Vuoi lo stesso risultato per il tuo immobile a Roma?
            </h3>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              Parla direttamente con noi per una prima valutazione telefonica o
              un sopralluogo gratuito.
            </p>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 active:scale-95 sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            <span>Chiama {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

