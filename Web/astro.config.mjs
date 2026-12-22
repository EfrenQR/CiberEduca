// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Base configurable para despliegue en GitHub Pages (ej. '/CiberEduca' o '/')
  base: (/** @type {any} */ (globalThis)).process?.env?.ASTRO_BASE ?? '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
