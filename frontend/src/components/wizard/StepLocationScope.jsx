// === SEZIONE 1: IMPORT ICONE E OPZIONI CONFIGURATE ===
import { Check, MapPin, Ruler } from 'lucide-react';
import { WIZARD_CONDITIONS, WIZARD_ROME_ZONES } from '../../config/siteConfig';

// === SEZIONE 2: STEP 2 - ZONA DI ROMA, METRATURA/STANZE E STATO AMBIENTI ===
export default function StepLocationScope({ formData, onChange, onAdvance }) {
  // Consente di passare allo step successivo premendo Invio negli input testuali/numerici
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && onAdvance) {
      event.preventDefault();
      onAdvance();
    }
  };
  // Aggiunge o rimuove una condizione dall'array formData.conditions (multi-selezione)
  const handleToggleCondition = (conditionLabel) => {
    const current = formData.conditions || [];
    const exists = current.includes(conditionLabel);
    const updated = exists
      ? current.filter((item) => item !== conditionLabel)
      : [...current, conditionLabel];
    onChange('conditions', updated);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* === SEZIONE 3: ZONA / QUARTIERE DELL'IMMOBILE (ROMA E DINTORNI) === */}
      <div>
        <label
          htmlFor="wizard-zone"
          className="block font-heading text-lg font-bold text-ink sm:text-xl"
        >
          1. Dove si trova l&apos;immobile?
        </label>
        <p className="mt-1 text-xs text-ink-muted sm:text-sm">
          Scrivi il quartiere o scegli una macro-zona rapida di Roma e dintorni.
        </p>

        <div className="relative mt-3">
          <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id="wizard-zone"
            type="text"
            value={formData.zone}
            onChange={(event) => onChange('zone', event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Es. Monteverde, San Giovanni, Frascati..."
            className="min-h-[44px] w-full rounded-xl border border-line bg-input py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>

        {/* Suggerimenti rapidi cliccabili */}
        <div className="mt-2.5 flex flex-wrap gap-2">
          {WIZARD_ROME_ZONES.map((zoneName) => {
            const isActive = formData.zone === zoneName;
            return (
              <button
                key={zoneName}
                type="button"
                onClick={() => onChange('zone', zoneName)}
                className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  isActive
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-line bg-card-soft text-ink hover:border-accent'
                }`}
              >
                {zoneName}
              </button>
            );
          })}
        </div>
      </div>

      {/* === SEZIONE 4: DIMENSIONE STIMATA (METRATURA M² O NUMERO STANZE) === */}
      <div>
        <span className="block font-heading text-base font-bold text-ink sm:text-lg">
          2. Quanto è grande l&apos;area da lavorare?
        </span>

        {/* Selettore modalità m² vs Stanze */}
        <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-card-soft p-1">
          <button
            type="button"
            onClick={() => onChange('scopeMode', 'sqm')}
            className={`min-h-[44px] rounded-lg px-3 py-2 font-heading text-xs font-bold uppercase tracking-wide transition ${
              formData.scopeMode === 'sqm'
                ? 'bg-accent text-on-accent shadow-sm'
                : 'text-ink hover:bg-card/60'
            }`}
          >
            Metri Quadri (m²)
          </button>
          <button
            type="button"
            onClick={() => onChange('scopeMode', 'rooms')}
            className={`min-h-[44px] rounded-lg px-3 py-2 font-heading text-xs font-bold uppercase tracking-wide transition ${
              formData.scopeMode === 'rooms'
                ? 'bg-accent text-on-accent shadow-sm'
                : 'text-ink hover:bg-card/60'
            }`}
          >
            Numero Stanze
          </button>
        </div>

        <div className="relative mt-3">
          <Ruler className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id="wizard-scope-value"
            type="number"
            min="1"
            inputMode="numeric"
            value={formData.scopeValue}
            onChange={(event) => onChange('scopeValue', event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              formData.scopeMode === 'sqm'
                ? 'Es. 85 (m² approssimativi)'
                : 'Es. 3 (stanze / ambienti)'
            }
            className="min-h-[44px] w-full rounded-xl border border-line bg-input py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>
      </div>

      {/* === SEZIONE 5: STATO DEGLI AMBIENTI (OPZIONALE, MULTI-SELEZIONE) === */}
      <div>
        <span className="block font-heading text-base font-bold text-ink sm:text-lg">
          3. Condizioni particolari?{' '}
          <span className="font-body text-xs font-normal text-ink-muted">
            (opzionale)
          </span>
        </span>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {WIZARD_CONDITIONS.map((condition) => {
            const isChecked = (formData.conditions || []).includes(condition);
            return (
              <button
                key={condition}
                type="button"
                aria-pressed={isChecked}
                onClick={() => handleToggleCondition(condition)}
                className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm ${
                  isChecked
                    ? 'border-accent bg-accent/20 font-semibold text-ink'
                    : 'border-line bg-input text-ink hover:border-accent/50'
                }`}
              >
                <span>{condition}</span>
                {isChecked && (
                  <Check className="animate-check-pop h-4 w-4 shrink-0 text-accent" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
