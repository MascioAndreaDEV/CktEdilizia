// === SEZIONE 1: IMPORT HOOK DI REACT, ICONE E BUILDER MESSAGGIO ===
import { useState } from 'react';
import {
  Check,
  Copy,
  Info,
  MessageSquareText,
  Phone,
  User,
} from 'lucide-react';
import { buildWizardMessage } from '../../utils/whatsappBuilder';

// === SEZIONE 2: STEP 4 - CONTATTI E ANTEPRIMA LIVE DEL MESSAGGIO ===
export default function StepContactSummary({
  formData,
  attachments,
  onFieldChange,
  onSubmit,
}) {
  const [copied, setCopied] = useState(false);

  // Consente l'invio rapido premendo Invio nei campi Nome o Telefono
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && onSubmit) {
      event.preventDefault();
      onSubmit();
    }
  };

  // Generiamo in tempo reale il testo completo che verrà inviato su WhatsApp
  const previewMessage = buildWizardMessage(formData, attachments);

  // Copia il messaggio negli appunti con feedback visivo temporaneo (2 secondi)
  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* === SEZIONE 3: DATI DI CONTATTO OBBLIGATORI === */}
      <div>
        <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
          1. I tuoi recapiti per ricontattarti
        </h2>
        <p className="mt-1 text-xs text-ink-muted sm:text-sm">
          Inserisci nome e telefono per completare il messaggio di richiesta.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wizard-name"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              Nome e Cognome *
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="wizard-name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={(event) => onFieldChange('name', event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Es. Marco Rossi"
                className="min-h-[44px] w-full rounded-xl border border-line bg-input py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="wizard-phone"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              Numero di Telefono *
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="wizard-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(event) => onFieldChange('phone', event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Es. 333 123 4567"
                className="min-h-[44px] w-full rounded-xl border border-line bg-input py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>
          </div>
        </div>
      </div>

      {/* === SEZIONE 4: PROMEMORIA ALLEGATI PER WHATSAPP (SE PRESENTI) === */}
      {attachments.length > 0 && (
        <div className="flex items-start gap-2.5 rounded-xl border border-accent/50 bg-accent/15 px-3.5 py-3 text-xs text-ink">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <p className="leading-relaxed">
            Hai selezionato <strong>{attachments.length} file</strong>: quando
            si aprirà la chat WhatsApp con il testo già pronto, ricordati di
            allegarli con la graffetta per farci vedere subito le foto.
          </p>
        </div>
      )}

      {/* === SEZIONE 5: ANTEPRIMA LIVE DEL MESSAGGIO GENERATO === */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-ink">
            <MessageSquareText className="h-4 w-4 text-accent" />
            Anteprima messaggio pronto
          </span>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-line bg-card-soft px-3 py-1 text-xs font-semibold text-ink transition hover:border-accent"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-500" />
                Copiato
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copia testo
              </>
            )}
          </button>
        </div>

        <pre className="max-h-60 overflow-y-auto whitespace-pre-wrap rounded-xl border border-line bg-card-soft p-4 font-body text-xs leading-relaxed text-ink sm:text-sm">
          {previewMessage}
        </pre>
      </div>
    </div>
  );
}
