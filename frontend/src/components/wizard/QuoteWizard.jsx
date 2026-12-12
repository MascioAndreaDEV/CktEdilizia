// === SEZIONE 1: IMPORT HOOK DI REACT, ICONE E COMPONENTI STEP ===
import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
} from 'lucide-react';
import { getWhatsappUrl } from '../../config/siteConfig';
import { buildWizardMessage } from '../../utils/whatsappBuilder';
import StepServiceProfile from './StepServiceProfile';
import StepLocationScope from './StepLocationScope';
import StepAttachmentsNotes from './StepAttachmentsNotes';
import StepContactSummary from './StepContactSummary';

// === SEZIONE 2: METADATI DEI 4 PASSAGGI DEL WIZARD ===
const WIZARD_STEPS = [
  { id: 1, shortLabel: 'Servizio' },
  { id: 2, shortLabel: 'Immobile' },
  { id: 3, shortLabel: 'Allegati' },
  { id: 4, shortLabel: 'Riepilogo' },
];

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

// === SEZIONE 3: COMPONENTE CONTENITORE QUOTE WIZARD ===
export default function QuoteWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [attachments, setAttachments] = useState([]);
  const [error, setError] = useState('');

  // === SEZIONE 4: HANDLER DI AGGIORNAMENTO CAMPI E VALIDAZIONE PER STEP ===
  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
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
      if (!formData.name.trim() || !formData.phone.trim()) {
        return 'Inserisci nome e numero di telefono per completare la richiesta.';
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
  };

  const handleBack = () => {
    setError('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Valida Nome e Telefono allo Step 4 e apre WhatsApp con il messaggio precompilato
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
  };

  const progressPercentage = (currentStep / WIZARD_STEPS.length) * 100;

  return (
    <section
      aria-label="Wizard richiesta panoramica lavoro"
      className="rounded-2xl border border-line bg-card p-5 shadow-xl transition-colors duration-300 sm:p-8"
    >
      {/* === SEZIONE 5: BARRA DI AVANZAMENTO E INDICATORI STEP === */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
          <span>
            Passaggio {currentStep} di {WIZARD_STEPS.length}
          </span>
          <span className="font-heading text-accent">
            {WIZARD_STEPS[currentStep - 1].shortLabel}
          </span>
        </div>

        {/* Barra di progresso continua sincronizzata con l'animazione dello step */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-card-soft">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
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

      {/* === SEZIONE 8: PULSANTI DI NAVIGAZIONE INDIETRO / AVANTI / INVIA (MOBILE-FIRST) === */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-card-soft px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-ink transition hover:border-accent active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Indietro
          </button>
        ) : (
          <div />
        )}

        {currentStep < WIZARD_STEPS.length ? (
          <button
            type="button"
            onClick={handleNext}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent shadow-md transition hover:brightness-105 active:scale-95 sm:text-sm"
          >
            Avanti
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSendWhatsapp}
            className="animate-cta-glow flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wide text-on-accent transition hover:brightness-105 active:scale-95 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            Invia su WhatsApp
          </button>
        )}
      </div>
    </section>
  );
}
