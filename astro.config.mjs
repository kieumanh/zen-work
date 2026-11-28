import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zenwork.io.vn',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
});
