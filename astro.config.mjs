// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // PODMIEŃ na docelowy adres, gdy strona pójdzie na serwer.
  site: 'https://example.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
