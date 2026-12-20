// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// TODO: set `site` to the production URL once the domain is chosen.
// It unlocks canonical URLs, absolute OG image URLs and the @astrojs/sitemap integration.
export default defineConfig({
  integrations: [mdx()],
});
