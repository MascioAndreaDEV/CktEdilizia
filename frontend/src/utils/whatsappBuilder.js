// === SEZIONE 1: IMPORT CONFIGURAZIONE OPZIONI WIZARD ===
import { WIZARD_CLIENT_TYPES, WIZARD_SERVICES } from '../config/siteConfig';

// === SEZIONE 2: HELPER DI DECODIFICA ETICHETTE ===
// Converte gli ID salvati nello stato (es. 'cartongesso') nelle etichette leggibili per il cliente
function getLabelById(list, id, fallback = 'Non specificato') {
  const found = list.find((item) => item.id === id);
  return found ? found.label : fallback;
}

// === SEZIONE 3: BUILDER PURO DEL MESSAGGIO WHATSAPP ===
// Riceve i dati del form e l'array degli allegati, restituendo un testo formattato e leggibile
export function buildWizardMessage(formData, attachments = []) {
  const serviceLabel = getLabelById(WIZARD_SERVICES, formData.serviceId);
  const clientLabel = getLabelById(WIZARD_CLIENT_TYPES, formData.clientTypeId);

  // Gestione flessibile della dimensione: l'utente può indicare m² oppure numero di stanze
  const scopeLabel =
    formData.scopeMode === 'rooms'
      ? `${formData.scopeValue || 'Non specificato'} stanze / ambienti`
      : `${formData.scopeValue || 'Non specificato'} m² circa`;

  // Elenco delle condizioni selezionate (es. muffa, arredato), se presenti
  const conditionsText =
    formData.conditions && formData.conditions.length > 0
      ? formData.conditions.join(', ')
      : 'Nessuna segnalazione particolare';

  // Riepilogo nomi dei file selezionati localmente (promemoria per l'invio su WhatsApp)
  const attachmentsText =
    attachments.length > 0
      ? `${attachments.length} file selezionati (${attachments.map((file) => file.name).join(', ')}) — li allego subito qui in chat`
      : 'Nessun allegato inserito';

  // Costruzione del messaggio finale con righe pulite e leggibili
  const lines = [
    'Ciao CktEdilizia! Ecco i dettagli per una prima panoramica del lavoro:',
    '',
    `*Servizio:* ${serviceLabel}`,
    `*Tipologia cliente:* ${clientLabel}`,
    `*Zona immobile:* ${formData.zone || 'Roma / Non specificata'}`,
    `*Dimensione stimata:* ${scopeLabel}`,
    `*Stato ambienti:* ${conditionsText}`,
    `*Note aggiuntive:* ${formData.notes?.trim() || 'Nessuna nota'}`,
    `*Allegati:* ${attachmentsText}`,
    '',
    `*Nome:* ${formData.name || 'Non indicato'}`,
    `*Telefono:* ${formData.phone || 'Non indicato'}`,
  ];

  return lines.join('\n');
}
