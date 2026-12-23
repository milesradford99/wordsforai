// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkCjkFriendly from 'remark-cjk-friendly';
import entryLayout from './src/entry-layout.mjs';

// GitHub Pages serves this repo at https://<owner>.github.io/wordsforai/
export default defineConfig({
  site: 'https://milesradford99.github.io',
  base: '/wordsforai',
  trailingSlash: 'always',
  // CommonMark will not close **bold** when the closing ** follows CJK punctuation
  // and is followed by a letter, e.g. **优雅降级（graceful degradation）**本来…
  // so raw asterisks leaked onto Chinese pages. This plugin relaxes that rule for CJK.
  // Sätteri, Astro's default processor, has no such option, so .md and .mdx use unified.
  markdown: { processor: unified({ remarkPlugins: [remarkCjkFriendly, entryLayout] }) },
  integrations: [mdx()],
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
