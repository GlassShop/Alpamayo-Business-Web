import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio estático. `site` se ajusta al dominio real cuando exista (sección 16 del plan).
export default defineConfig({
  site: 'https://vidrieriaalpamayo.pe',
  output: 'static',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
