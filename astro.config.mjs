// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub Pages serves this repo at https://<owner>.github.io/wordsforai/
export default defineConfig({
  site: 'https://milesradford99.github.io',
  base: '/wordsforai',
  trailingSlash: 'always',
  integrations: [mdx()],
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
