import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

/* Ein klassisches Skript statt ES-Modulen: So öffnet sich dist/index.html
   auch per Doppelklick, ohne Webserver. */
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  // Lebenslauf und Foto erscheinen von selbst, sobald die Dateien im Ordner public liegen.
  define: {
    __CV__: fs.existsSync('public/Lebenslauf.pdf'),
    __PHOTO__: fs.existsSync('public/img/foto.jpg'),
  },
  plugins: [react(), tailwind()],
  build: isSsrBuild ? { copyPublicDir: false } : {
    manifest: true,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 700,
    modulePreload: false,
    rollupOptions: { input: 'src/entry-client.tsx', output: { format: 'iife', name: 'portfolio' } },
  },
}));