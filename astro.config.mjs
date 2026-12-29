// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` must be the live URL. The sitemap integration uses it to write absolute links.
// Change this when you start a new client site. See docs/new-client.md.
export default defineConfig({
  site: 'https://example.com',
  output: 'static',
  integrations: [sitemap()],
});
