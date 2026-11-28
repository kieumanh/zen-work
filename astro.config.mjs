import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zenwork.io.vn',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', format: 'directory' },
  markdown: { syntaxHighlight: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
