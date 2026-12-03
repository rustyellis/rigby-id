import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site URL is the live domain. The sitemap integration uses this to
// generate absolute URLs in sitemap.xml.
export default defineConfig({
  site: 'https://rigby.id',
  integrations: [sitemap()],
});
