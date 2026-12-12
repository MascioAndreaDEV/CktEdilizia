// === SEZIONE 1: IMPORT DEI PLUGIN PER BUILD SINGLE-FILE ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// === SEZIONE 2: CONFIGURAZIONE VITE PER ANTEPRIMA CLIENTE (FILE UNICO) ===
// Impacchetta tutto JS e CSS inline dentro un singolo index.html autonomo,
// apribile direttamente dal cliente sul browser senza server web.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    outDir: 'dist-preview',
    emptyOutDir: true,
  },
});
