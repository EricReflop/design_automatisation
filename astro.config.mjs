// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://mareesonore.fr',
  integrations: [react()],
  trailingSlash: 'ignore',
});
