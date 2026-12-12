// === SEZIONE 1: IMPORT ICONE E OPZIONI CONFIGURATE ===
import {
  Building2,
  CheckCircle2,
  Home,
  Layers,
  PaintRoller,
  Sparkles,
  Store,
  User,
} from 'lucide-react';
import { WIZARD_CLIENT_TYPES, WIZARD_SERVICES } from '../../config/siteConfig';

// Mappa icone dedicate per ogni tipologia di servizio
const SERVICE_ICONS = {
  'tinteggiatura-interna': PaintRoller,
  'tinteggiatura-esterna': Building2,
  cartongesso: Layers,
  completo: Sparkles,
};

// Mappa icone per tipologia di cliente (render uniforme senza catene if/else)
const CLIENT_ICONS = {
  privato: User,
  bb: Home,
  tecnico: Building2,
  commerciale: Store,
};

// === SEZIONE 2: STEP 1 - SCELTA SERVIZIO E PROFILO CLIENTE ===
export default function StepServiceProfile({ formData, onChange }) {
  return (
    <div className="flex flex-col gap-6">
      {/* === SEZIONE 3: SELEZIONE TIPO DI LAVORO === */}
      <div>
        <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
          1. Di che lavoro hai bisogno?
        </h2>
        <p className="mt-1 text-xs text-ink-muted sm:text-sm">
          Scegli l&apos;intervento principale su Roma e dintorni.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WIZARD_SERVICES.map((service) => {
            const isSelected = formData.serviceId === service.id;
            const ServiceIcon = SERVICE_ICONS[service.id] || PaintRoller;
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange('serviceId', service.id)}
                className={`flex min-h-[76px] flex-col items-start justify-between rounded-xl border p-4 text-left transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.99] ${
                  isSelected
                    ? 'border-accent bg-primary text-white shadow-md ring-1 ring-accent dark:bg-accent/15'
                    : 'border-line bg-card-soft text-ink hover:border-accent'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-heading text-sm font-bold">
                    <ServiceIcon className="h-4 w-4 shrink-0 text-accent" />
                    {service.label}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="animate-check-pop h-4 w-4 shrink-0 text-accent" />
                  )}
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isSelected ? 'text-white/85' : 'text-ink-muted'
                  }`}
                >
                  {service.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* === SEZIONE 4: SELEZIONE PROFILO CLIENTE === */}
      <div>
        <h3 className="font-heading text-base font-bold text-ink sm:text-lg">
          2. Chi richiede l&apos;intervento?
        </h3>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {WIZARD_CLIENT_TYPES.map((client) => {
            const isSelected = formData.clientTypeId === client.id;
            const Icon = CLIENT_ICONS[client.id] || User;
            return (
              <button
                key={client.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange('clientTypeId', client.id)}
                className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.99] sm:text-sm ${
                  isSelected
                    ? 'border-accent bg-accent text-on-accent shadow-sm'
                    : 'border-line bg-input text-ink hover:border-accent/60'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" />
                  {client.label}
                </span>
                {isSelected && (
                  <CheckCircle2 className="animate-check-pop h-4 w-4 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
