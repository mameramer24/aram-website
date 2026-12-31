import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://aram.lat',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    tailwind({
      applyBaseStyles: true,
    }),
    sitemap({
      i18n: {
        defaultLocale: 'ar',
        locales: {
          ar: 'ar',
          en: 'en',
        },
      },
      // Include only public routes, irrespective of the configured admin slug.
      filter: (page) => /^\/(?:en\/)?(?:(?:about|contact|data-deletion|privacy|terms|services(?:\/[a-z0-9-]+)?)\/)?$/.test(new URL(page).pathname),
    }),
  ],
});

