import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://writtenpermit.com';
const LAST_MOD = '2026-12-25T00:00:00.000Z';

export default defineConfig({
  site: siteUrl,
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/data/') && !page.endsWith('/404/'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          es: 'es-US',
        },
      },
      serialize(item) {
        const path = new URL(item.url).pathname;
        let priority = 0.7;
        let changefreq = 'monthly';

        if (path === '/' || path === '/es/') {
          priority = 1.0;
          changefreq = 'weekly';
        } else if (
          path.startsWith('/states/') ||
          path.startsWith('/es/estados/') ||
          path === '/dashboard/' ||
          path === '/es/panel/' ||
          path === '/road-lab/' ||
          path === '/es/laboratorio/' ||
          path === '/road-signs/' ||
          path === '/es/senales/'
        ) {
          priority = 0.9;
          changefreq = 'weekly';
        }

        return {
          ...item,
          lastmod: LAST_MOD,
          changefreq,
          priority,
        };
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
