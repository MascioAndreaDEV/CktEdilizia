// === SEZIONE 1: IMPORT HOOK DI REACT E ICONE ===
import { useState } from 'react';
import {
  AlertCircle,
  Camera,
  FileText,
  ImagePlus,
  Trash2,
} from 'lucide-react';

// === SEZIONE 2: COSTANTI DI VALIDAZIONE ALLEGATI E NOTE ===
const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_NOTES_LENGTH = 500;

// Formatta i byte in KB o MB leggibili per l'utente
function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// === SEZIONE 3: STEP 3 - UPLOAD ALLEGATI E NOTE AGGIUNTIVE ===
export default function StepAttachmentsNotes({
  formData,
  attachments,
  onFieldChange,
  onAttachmentsChange,
}) {
  const [uploadWarning, setUploadWarning] = useState('');

  // === SEZIONE 4: GESTIONE SELEZIONE FILE E CREAZIONE ANTEPRIME ===
  const handleFilesSelected = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    // Reset del valore dell'input per permettere di riselezionare lo stesso file se rimosso
    event.target.value = '';

    if (selectedFiles.length === 0) return;

    const remainingSlots = MAX_FILES - attachments.length;
    if (remainingSlots <= 0) {
      setUploadWarning(`Puoi allegare al massimo ${MAX_FILES} file.`);
      return;
    }

    const nextAttachments = [];
    let warningMsg = '';

    for (const file of selectedFiles.slice(0, remainingSlots)) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        warningMsg = `"${file.name}" supera i 10 MB e non è stato aggiunto.`;
        continue;
      }

      const isImage = file.type.startsWith('image/');
      nextAttachments.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        file,
        name: file.name,
        sizeLabel: formatFileSize(file.size),
        isImage,
        // URL temporaneo in memoria per mostrare subito la miniatura
        previewUrl: isImage ? URL.createObjectURL(file) : null,
      });
    }

    if (selectedFiles.length > remainingSlots) {
      warningMsg = `Limite di ${MAX_FILES} allegati raggiunto: alcuni file extra sono stati esclusi.`;
    }

    setUploadWarning(warningMsg);
    if (nextAttachments.length > 0) {
      onAttachmentsChange([...attachments, ...nextAttachments]);
    }
  };

  // === SEZIONE 5: RIMOZIONE SINGOLO ALLEGATO CON PULIZIA MEMORIA ===
  const handleRemoveAttachment = (attachmentId) => {
    const target = attachments.find((item) => item.id === attachmentId);
    if (target?.previewUrl) {
      URL.revokeObjectURL(target.previewUrl);
    }
    setUploadWarning('');
    onAttachmentsChange(attachments.filter((item) => item.id !== attachmentId));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* === SEZIONE 6: AREA UPLOAD FOTO / PLANIMETRIA === */}
      <div>
        <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
          1. Vuoi allegare foto o planimetria?{' '}
          <span className="font-body text-xs font-normal text-ink-muted">
            (facoltativo)
          </span>
        </h2>
        <p className="mt-1 text-xs text-ink-muted sm:text-sm">
          Una foto della parete, del danno o una piantina ci aiuta a capire
          subito il lavoro. Max {MAX_FILES} file (JPG, PNG, PDF).
        </p>

        <label
          htmlFor="wizard-attachments"
          className="mt-3 flex min-h-[120px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-card-soft p-5 text-center transition hover:border-accent"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-on-accent shadow-xs">
            <Camera className="h-5 w-5" />
          </div>
          <span className="font-heading text-sm font-bold text-ink">
            Tocca per scattare una foto o scegliere file
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <ImagePlus className="h-3.5 w-3.5" />
            {attachments.length}/{MAX_FILES} allegati inseriti
          </span>
          <input
            id="wizard-attachments"
            type="file"
            multiple
            accept="image/*,.pdf"
            onChange={handleFilesSelected}
            className="sr-only"
          />
        </label>

        {/* Eventuale avviso su peso o numero massimo file */}
        {uploadWarning && (
          <div
            role="alert"
            className="mt-2.5 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/60 dark:text-amber-200"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>{uploadWarning}</span>
          </div>
        )}

        {/* === SEZIONE 7: GRIGLIA ANTEPRIME ALLEGATI SELEZIONATI === */}
        {attachments.length > 0 && (
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {attachments.map((item) => (
              <li
                key={item.id}
                className="animate-attachment-in flex items-center justify-between gap-3 rounded-xl border border-line bg-input p-2.5 shadow-xs"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {item.isImage && item.previewUrl ? (
                    <img
                      src={item.previewUrl}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-card-soft text-accent">
                      <FileText className="h-5 w-5" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {item.sizeLabel}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveAttachment(item.id)}
                  aria-label={`Rimuovi ${item.name}`}
                  className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg text-ink-muted transition hover:bg-red-500/15 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* === SEZIONE 8: CAMPO NOTE AGGIUNTIVE === */}
      <div>
        <label
          htmlFor="wizard-notes"
          className="block font-heading text-base font-bold text-ink sm:text-lg"
        >
          2. Note o dettagli utili{' '}
          <span className="font-body text-xs font-normal text-ink-muted">
            (facoltativo)
          </span>
        </label>
        <textarea
          id="wizard-notes"
          rows={3}
          maxLength={MAX_NOTES_LENGTH}
          value={formData.notes}
          onChange={(event) => onFieldChange('notes', event.target.value)}
          placeholder="Es. Soffitti alti 3,20m, vorrei una pittura lavabile chiara o una veletta LED in salotto..."
          className="mt-2 w-full rounded-xl border border-line bg-input p-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
        <div className="mt-1 flex justify-end">
          <span
            className={`text-[11px] font-medium ${
              formData.notes.length > MAX_NOTES_LENGTH * 0.85
                ? 'text-accent'
                : 'text-ink-muted'
            }`}
          >
            {formData.notes.length}/{MAX_NOTES_LENGTH} caratteri
          </span>
        </div>
      </div>
    </div>
  );
}
