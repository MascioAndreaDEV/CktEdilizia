// === SEZIONE 1: IMPORT ICONE E CONFIGURAZIONE CENTRALIZZATA ===
import {
  Award,
  CheckCircle2,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsappUrl } from '../config/siteConfig';

// === SEZIONE 2: PUNTI DI FORZA RAPIDI (GARANZIE CANTIERE) ===
const HERO_HIGHLIGHTS = [
  'Copertura accurata di pavimenti e arredi: lasciamo ogni ambiente pulito',
  'Tempi rapidi e concordati (ideale anche per B&B, uffici e cambi inquilino)',
  'Materiali professionali certificati antimuffa, traspiranti e lastre KNAUF/Gyproc',
];

// === SEZIONE 3: STATISTICHE DI FIDUCIA (TRUST BADGES) ===
const HERO_STATS = [
  { value: '10+ Anni', label: 'Esperienza Reale in Cantiere' },
  { value: 'Roma', label: 'Operativi in Città e Provincia' },
  { value: '24 Ore', label: 'Risposta per Valutazioni' },
];

// === SEZIONE 4: COMPONENTE HERO MOBILE-FIRST ===
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      {/* === SEZIONE 5: DECORAZIONE LUMINOSA DI SFONDO (ORO SOTTILE) === */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      {/* === SEZIONE 6: CONTENITORE GRIGLIA MOBILE-FIRST (1 COLONNA -> 12 COLONNE SU DESKTOP) === */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* === SEZIONE 7: COLONNA SINISTRA - PROPOSTA DI VALORE E CTA PRIMARIE === */}
        <div className="flex flex-col items-start lg:col-span-7">
          {/* Badge Esperienza + Area Geografica Roma e Dintorni */}
          <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-on-accent shadow-sm">
            <Award className="h-4 w-4 shrink-0" />
            <span>{SITE_CONFIG.experienceBadge}</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {SITE_CONFIG.serviceArea}
            </span>
          </div>

          {/* Titolo Principale H1 in Space Grotesk (font-heading) */}
          <h1 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Tinteggiatura Interno ed Esterno &amp;{' '}
            <span className="text-accent">Opere in Cartongesso</span> a Roma
          </h1>

          {/* Sottotitolo descrittivo mirato ai 4 segmenti del cliente */}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Precisione artigianale per{' '}
            <strong className="font-semibold text-white">
              appartamenti privati, B&amp;B e case vacanze, studi tecnici e
              locali commerciali
            </strong>
            . Eseguiamo rasature perfette, tinteggiature interne/esterne e
            strutture in cartongesso su misura in tutta Roma e dintorni.
          </p>

          {/* Lista Punti di Forza Cantiere */}
          <ul className="mt-5 flex flex-col gap-2.5 text-sm text-white/90">
            {HERO_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* === SEZIONE 8: PULSANTI D'AZIONE (CHIAMATA DIRETTA PRIORITARIA) === */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {/* CTA #1: Chiamata Telefonica Diretta (Scelta Prioritaria del Cliente) */}
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-on-accent shadow-lg transition hover:brightness-105 active:scale-95"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span>Chiama Ora: {SITE_CONFIG.phoneDisplay}</span>
            </a>

            {/* CTA #2: Ancora al Modulo Preventivo con Foto e Metratura */}
            <a
              href="#preventivo"
              className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/20 active:scale-95"
            >
              <FileText className="h-4 w-4 shrink-0 text-accent" />
              <span>Calcola Preventivo con Foto</span>
            </a>
          </div>
        </div>

        {/* === SEZIONE 9: COLONNA DESTRA - CARD RIEPILOGO AFFIDABILITÀ & CONTATTO RAPIDO === */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/15 bg-secondary/70 p-6 shadow-2xl backdrop-blur-sm md:p-7">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                    Perché Scegliere CktEdilizia
                  </h2>
                  <p className="text-xs text-white/70">
                    Contatto diretto con l&apos;artigiano, senza intermediari
                  </p>
                </div>
              </div>
              <Sparkles className="h-5 w-5 text-accent" />
            </div>

            {/* Griglia Statistiche */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl border border-white/10 bg-primary/80 p-3"
                >
                  <div className="font-heading text-lg font-bold text-accent sm:text-xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] leading-tight text-white/75">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Box Invio Foto Rapido o Chiamata */}
            <div className="mt-5 rounded-2xl border border-accent/30 bg-accent/10 p-4">
              <p className="text-xs leading-relaxed text-white/90">
                <strong className="font-semibold text-accent">
                  Hai una parete da riverniciare o vuoi creare una stanza in
                  cartongesso?
                </strong>{' '}
                Chiamaci subito per fissare un sopralluogo gratuito a Roma o
                mandaci una foto su WhatsApp.
              </p>

              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-primary px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-white transition hover:border-accent hover:text-accent"
              >
                <MessageCircle className="h-4 w-4 text-accent" />
                <span>Invia Foto o Messaggio su WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

