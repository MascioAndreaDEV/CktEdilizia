// === SEZIONE 1: IMPORT ICONE E OPZIONI CONFIGURATE ===
import { Building2, CheckCircle2, Home, Paintbrush, Store, User } from 'lucide-react';
import { WIZARD_CLIENT_TYPES, WIZARD_SERVICES } from '../../config/siteConfig';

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
        <h2 className="font-heading text-lg font-bold text-primary sm:text-xl">
          1. Di che lavoro hai bisogno?
        </h2>
        <p className="mt-1 text-xs text-muted sm:text-sm">
          Scegli l&apos;intervento principale su Roma e dintorni.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WIZARD_SERVICES.map((service) => {
            const isSelected = formData.serviceId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange('serviceId', service.id)}
                className={`flex min-h-[76px] flex-col items-start justify-between rounded-xl border p-4 text-left transition active:scale-[0.99] ${
                  isSelected
                    ? 'border-primary bg-primary text-white shadow-md'
                    : 'border-primary/15 bg-surface/40 text-primary hover:border-accent hover:bg-surface/70'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-heading text-sm font-bold">
                    <Paintbrush
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-accent' : 'text-primary'
                      }`}
                    />
                    {service.label}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  )}
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isSelected ? 'text-white/80' : 'text-muted'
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
        <h3 className="font-heading text-base font-bold text-primary sm:text-lg">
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
                className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition active:scale-[0.99] sm:text-sm ${
                  isSelected
                    ? 'border-accent bg-accent text-on-accent shadow-sm'
                    : 'border-primary/15 bg-white text-primary hover:border-primary/40 hover:bg-surface/40'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" />
                  {client.label}
                </span>
                {isSelected && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
