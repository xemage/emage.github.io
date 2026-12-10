// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the CI workflows so the same code works on
// GitHub Pages (https://xemage.github.io/) and GitLab Pages (sub-path) alike.
const site = process.env.SITE_URL ?? 'https://xemage.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
