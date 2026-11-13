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

