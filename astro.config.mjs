import { defineConfig } from 'astro/config';
import { readFile, rmdir, unlink, writeFile } from 'node:fs/promises';

export default defineConfig({
  site: 'https://zenwork.io.vn',
  output: 'static',
  integrations: [{
    name: 'english-not-found',
    hooks: {
      async 'astro:build:done'({ dir }) {
        // Pages looks for an actual 404.html file near the requested path.
        const folder = new URL('en/404.html/', dir);
        const index = new URL('index.html', folder);
        const html = await readFile(index);
        await unlink(index);
        await rmdir(folder);
        await writeFile(new URL('en/404.html', dir), html);
      },
    },
  }],
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', format: 'directory' },
  markdown: { syntaxHighlight: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
