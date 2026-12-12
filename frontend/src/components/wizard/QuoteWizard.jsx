// === SEZIONE 1: IMPORT HOOK DI REACT, ICONE E COMPONENTI STEP ===
import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { getWhatsappUrl } from '../../config/siteConfig';
import { buildWizardMessage } from '../../utils/whatsappBuilder';
import StepServiceProfile from './StepServiceProfile';
import StepLocationScope from './StepLocationScope';
import StepAttachmentsNotes from './StepAttachmentsNotes';
import StepContactSummary from './StepContactSummary';

// === SEZIONE 2: METADATI DEI 4 PASSAGGI DEL WIZARD & CHIAVE STORAGE ===
const WIZARD_STEPS = [
  { id: 1, shortLabel: 'Servizio' },
  { id: 2, shortLabel: 'Immobile' },
  { id: 3, shortLabel: 'Allegati' },
  { id: 4, shortLabel: 'Riepilogo' },
];

const DRAFT_STORAGE_KEY = 'ckt-wizard-draft';

// Stato iniziale centralizzato per facilitare reset o estensioni future
const INITIAL_FORM_DATA = {
  serviceId: '',
  clientTypeId: '',
  zone: '',
  scopeMode: 'sqm', // 'sqm' (metri quadri) oppure 'rooms' (numero stanze)
  scopeValue: '',
  conditions: [],
  notes: '',
  name: '',
  phone: '',
};

// Legge la bozza salvata in localStorage in modo sicuro (fallback su valori vuoti)
function loadSavedDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Verifica un numero di telefono italiano (cellulare 3xx o fisso 0xx), ignorando spazi e +39
function isValidItalianPhone(rawPhone) {
  const cleaned = rawPhone.replace(/[\s\-().]/g, '').replace(/^(\+39|0039)/, '');
  return /^(3\d{8,9}|0\d{5,10})$/.test(cleaned);
}

// Scrolla fluidamente verso l'inizio della pagina ad ogni cambio di passaggio
function scrollToPageTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// === SEZIONE 3: COMPONENTE CONTENITORE QUOTE WIZARD ===
export default function QuoteWizard() {
  const [currentStep, setCurrentStep] = useState(() => {
    const saved = loadSavedDraft();
    const step = saved?.currentStep;
    return step >= 1 && step <= WIZARD_STEPS.length ? step : 1;
  });

  const [formData, setFormData] = useState(() => {
    const saved = loadSavedDraft();
    return saved?.formData
      ? { ...INITIAL_FORM_DATA, ...saved.formData }
      : INITIAL_FORM_DATA;
  });

  const [attachments, setAttachments] = useState([]);
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Persistenza automatica della bozza in localStorage ad ogni modifica
  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ currentStep, formData }),
      );
    } catch {
      // Ignora eventuali errori di quota o navigazione privata
    }
  }, [currentStep, formData]);

  // Verifica se l'utente ha iniziato a compilare qualcosa per mostrare il tasto Reset
  const hasDraftData =
    currentStep > 1 ||
    Boolean(formData.serviceId) ||
    Boolean(formData.clientTypeId);

  // === SEZIONE 4: HANDLER DI AGGIORNAMENTO CAMPI, RESET E VALIDAZIONE ===
  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  // Azzera lo stato, pulisce le anteprime in memoria e rimuove la bozza salvata
  const handleResetWizard = () => {
    attachments.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    });
    setAttachments([]);
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(1);
    setError('');
    setIsSubmitted(false);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignora errori storage
    }
    scrollToPageTop();
  };

  // Controlla che i campi obbligatori dello step corrente siano compilati prima di avanzare
  const validateCurrentStep = () => {
    if (currentStep === 1) {
      if (!formData.serviceId) {
        return 'Seleziona il tipo di lavoro principale per continuare.';
      }
      if (!formData.clientTypeId) {
        return 'Seleziona chi richiede il lavoro (Privato, B&B, Studio o Negozio).';
      }
    }

    if (currentStep === 2) {
      if (!formData.zone.trim()) {
        return 'Indica la zona o il quartiere di Roma (es. Prati, EUR, Centro).';
      }
      if (!formData.scopeValue.trim()) {
        return 'Inserisci una stima della metratura (m²) o del numero di stanze.';
      }
    }

    if (currentStep === 4) {
      if (!formData.name.trim()) {
        return 'Inserisci il tuo nome per completare la richiesta.';
      }
      if (!formData.phone.trim()) {
        return 'Inserisci il numero di telefono per completare la richiesta.';
      }
      if (!isValidItalianPhone(formData.phone)) {
        return 'Inserisci un numero italiano valido (es. 333 123 4567 o 06 1234567).';
      }
    }

    return '';
  };

  const handleNext = () => {
    const validationError = validateCurrentStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setCurrentStep((prev) => Math.min(prev + 1, WIZARD_STEPS.length));
    scrollToPageTop();
  };

  const handleBack = () => {
    setError('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    scrollToPageTop();
  };

  // Valida Nome e Telefono allo Step 4, apre WhatsApp e mostra la schermata di conferma
  const handleSendWhatsapp = () => {
    const validationError = validateCurrentStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    const message = buildWizardMessage(formData, attachments);
    const whatsappUrl = getWhatsappUrl(message);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
    scrollToPageTop();
  };

  // === SEZIONE 4B: SCHERMATA FINALE DI CONFERMA POST-INVIO ===
  if (isSubmitted) {
    const whatsappUrl = getWhatsappUrl(
      buildWizardMessage(formData, attachments),
    );
    return (
      <section
        aria-label="Conferma richiesta inviata"
        className="animate-wizard-step wizard-glass-card rounded-2xl border border-line border-t-2 border-t-accent/60 p-6 text-center shadow-2xl transition-colors duration-300 sm:p-10"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/20 text-accent">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <h2 className="mt-4 font-heading text-2xl font-bold text-ink">
          Messaggio pronto per WhatsApp!
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Grazie <strong>{formData.name}</strong>. Abbiamo preparato la tua
          richiesta per la zona <strong>{formData.zone}</strong>. Se la chat non
          si è aperta automaticamente, usa il pulsante qui sotto.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="animate-cta-glow flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent transition hover:brightness-105 active:scale-95 sm:w-auto sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            Riapri WhatsApp
          </a>

          <button
            type="button"
            onClick={handleResetWizard}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-card-soft px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-ink transition hover:border-accent active:scale-95 sm:w-auto sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            Nuova Richiesta
          </button>
        </div>
      </section>
    );
  }

  const progressPercentage = (currentStep / WIZARD_STEPS.length) * 100;

  return (
    <section
      aria-label="Wizard richiesta panoramica lavoro"
      className="wizard-glass-card rounded-2xl border border-line border-t-2 border-t-accent/60 p-4 shadow-2xl transition-colors duration-300 sm:p-6 lg:p-8"
    >
      {/* === SEZIONE 5: BARRA DI AVANZAMENTO, INDICATORI STEP E TASTO RESET === */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <span>
            Passaggio {currentStep} di {WIZARD_STEPS.length}
          </span>

          <div className="flex items-center gap-3">
            {hasDraftData && (
              <button
                type="button"
                onClick={handleResetWizard}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-ink-muted transition hover:bg-card-soft hover:text-accent"
                title="Azzera tutti i campi e ricomincia"
              >
                <RotateCcw className="h-3 w-3" />
                Ricomincia
              </button>
            )}
            <span className="font-heading text-accent">
              {WIZARD_STEPS[currentStep - 1].shortLabel}
            </span>
          </div>
        </div>

        {/* Barra di progresso continua sincronizzata con effetto shimmer oro */}
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-card-soft">
          <div
            className="progress-shimmer h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Pillole numerate degli step */}
        <ol className="mt-4 grid grid-cols-4 gap-2">
          {WIZARD_STEPS.map((step) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            return (
              <li
                key={step.id}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'bg-accent font-bold text-on-accent shadow-xs'
                    : isCompleted
                      ? 'bg-accent/20 font-semibold text-ink'
                      : 'bg-card-soft text-ink-muted'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <span>{step.id}.</span>
                )}
                <span className="hidden sm:inline">{step.shortLabel}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* === SEZIONE 6: CONTENUTO DINAMICO DELLO STEP CORRENTE === */}
      {/* key={currentStep} attiva l'animazione d'ingresso ad ogni cambio di passaggio */}
      <div key={currentStep} className="min-h-[260px] animate-wizard-step">
        {currentStep === 1 && (
          <StepServiceProfile
            formData={formData}
            onChange={handleFieldChange}
          />
        )}

        {currentStep === 2 && (
          <StepLocationScope
            formData={formData}
            onChange={handleFieldChange}
            onAdvance={handleNext}
          />
        )}

        {currentStep === 3 && (
          <StepAttachmentsNotes
            formData={formData}
            attachments={attachments}
            onFieldChange={handleFieldChange}
            onAttachmentsChange={setAttachments}
          />
        )}

        {currentStep === 4 && (
          <StepContactSummary
            formData={formData}
            attachments={attachments}
            onFieldChange={handleFieldChange}
            onSubmit={handleSendWhatsapp}
          />
        )}
      </div>

      {/* === SEZIONE 7: MESSAGGIO DI ERRORE VALIDAZIONE INLINE === */}
      {error && (
        <div
          key={error}
          role="alert"
          className="animate-wizard-shake mt-5 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 sm:text-sm dark:border-red-500/40 dark:bg-red-950/60 dark:text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* === SEZIONE 8: PULSANTI DI NAVIGAZIONE MOBILE-FIRST (FLEX-1 SU SMARTPHONE) -> DESKTOP === */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="group flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card-soft px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-ink transition hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95 sm:flex-initial"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Indietro
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {currentStep < WIZARD_STEPS.length ? (
          <button
            type="button"
            onClick={handleNext}
            className="group flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-95 sm:flex-initial sm:text-sm"
          >
            Avanti
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSendWhatsapp}
            className="animate-cta-glow flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-95 sm:flex-initial sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            Invia su WhatsApp
          </button>
        )}
      </div>
    </section>
  );
}
