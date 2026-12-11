  // === SEZIONE 1: CONFIGURAZIONE CENTRALIZZATA AZIENDA & RECAPITI (SINGLE SOURCE OF TRUTH) ===
// Centralizziamo qui il numero di telefono/WhatsApp (con placeholder facilmente sostituibile),
// l'area geografica operativa e i dati principali di CktEdilizia.
// Quando il cliente fornirà il numero definitivo, basterà modificarlo qui per aggiornare
// automaticamente Navbar, Hero, Sticky Bar Mobile, Footer e invio notifiche WhatsApp.

export const SITE_CONFIG = {
  // === SEZIONE 2: IDENTITÀ BRAND E AREA GEOGRAFICA ===
  brandName: 'CktEdilizia',
  tagline: 'Tinteggiatura Interno/Esterno & Opere in Cartongesso',
  experienceBadge: '10+ Anni di Esperienza sul Campo',
  serviceArea: 'Roma e Dintorni',

  // === SEZIONE 3: RECAPITI TELEFONICI E WHATSAPP (PLACEHOLDER) ===
  // phoneDisplay: formato leggibile mostrato nei bottoni e nei testi UI
  // phoneHref: formato standard RFC3966 per far partire la chiamata dal telefono (tel:...)
  // whatsappNumber: solo cifre con prefisso internazionale (senza +) per i link wa.me/
  phoneDisplay: '+39 333 000 0000',
  phoneHref: 'tel:+393330000000',
  whatsappNumber: '393330000000',

  // === SEZIONE 4: MESSAGGIO PRECOMPILATO WHATSAPP RAPIDO ===
  defaultWhatsappMessage:
    'Ciao CktEdilizia! Vorrei richiedere informazioni per un lavoro di tinteggiatura/cartongesso a Roma.',
};

// === SEZIONE 5: HELPER PER GENERARE LINK WHATSAPP ===
// Funzione riutilizzabile che codifica qualsiasi testo in un URL sicuro per WhatsApp (wa.me)
export function getWhatsappUrl(customMessage = SITE_CONFIG.defaultWhatsappMessage) {
  const encodedText = encodeURIComponent(customMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedText}`;
}

// === SEZIONE 6: OPZIONI CONFIGURABILI DEL WIZARD PREVENTIVI ===
// Centralizziamo qui tutte le scelte guidate del wizard per mantenere i componenti UI puliti
export const WIZARD_SERVICES = [
  {
    id: 'tinteggiatura-interna',
    label: 'Tinteggiatura Interna',
    description: 'Pareti, soffitti, rasature e pitture traspiranti o antimuffa.',
  },
  {
    id: 'tinteggiatura-esterna',
    label: 'Tinteggiatura Esterna',
    description: 'Facciate, balconi, cornicioni e trattamenti protettivi.',
  },
  {
    id: 'cartongesso',
    label: 'Opere in Cartongesso',
    description: 'Controsoffitti, pareti divisorie, velette LED e nicchie.',
  },
  {
    id: 'completo',
    label: 'Tinteggiatura + Cartongesso',
    description: 'Intervento completo chiavi in mano per rinnovare gli ambienti.',
  },
];

export const WIZARD_CLIENT_TYPES = [
  { id: 'privato', label: 'Privato / Appartamento' },
  { id: 'bb', label: 'B&B / Casa Vacanze' },
  { id: 'tecnico', label: 'Studio Tecnico / Agenzia' },
  { id: 'commerciale', label: 'Negozio / Ufficio' },
];

export const WIZARD_ROME_ZONES = [
  'Centro Storico',
  'Prati / Trionfale',
  'EUR / Laurentina',
  'Roma Nord',
  'Roma Est / Tiburtina',
  'Castelli Romani / Dintorni',
];

export const WIZARD_CONDITIONS = [
  'Presenza di muffa o umidità',
  'Crepe o intonaco da rasare',
  'Ambienti già vuoti / liberi',
  'Ambienti arredati (da coprire)',
];

