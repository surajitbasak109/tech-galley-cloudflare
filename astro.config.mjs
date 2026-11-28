// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const outDir = './dist/';

export default defineConfig({
  // Replace this reserved hostname and the matching robots.txt URL before deployment.
  site: 'https://techgalley.example',
  outDir,
  integrations: [
    sitemap({
      filter(page) {
        const { pathname } = new URL(page);
        if (!pathname.startsWith('/tag/')) return true;

        // Use the published tag page's indexing decision as the source of truth.
        const directory = pathname.split('/').filter(Boolean).join('/');
        const file = new URL(`${outDir}${directory}/index.html`, import.meta.url);
        return !readFileSync(file, 'utf8').includes('name="robots" content="noindex, follow"');
      },
    }),
  ],
});
