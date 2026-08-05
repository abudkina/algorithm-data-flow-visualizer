import { defineConfig } from 'vite';

export default defineConfig({
  // Относительные пути — корректно и для GitHub Pages (/имя-репо/), и для локального preview
  base: './',
  worker: {
    format: 'es',
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    outDir: 'dist',
  },
  server: {
    port: 5173,
    open: false,
  },
});
