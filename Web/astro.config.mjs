// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://efrenqr.github.io',
  base: (/** @type {any} */ (globalThis)).process?.env?.ASTRO_BASE ?? '/CiberEduca',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
