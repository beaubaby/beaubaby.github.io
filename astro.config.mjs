import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { BASE, SITE_ORIGIN } from './site.config.mjs';
import { rehypePost } from './src/lib/rehype-post.mjs';

// PS_FIXTURE=1 builds test content from tests/fixtures into dist-fixture, under a base path.
const fixture = process.env.PS_FIXTURE === '1';
const base = fixture ? '/base-check' : BASE;

export default defineConfig({
  site: SITE_ORIGIN,
  base: base || undefined,
  trailingSlash: 'always',
  publicDir: fixture ? './tests/fixtures/public' : './public',
  outDir: fixture ? './dist-fixture' : './dist',
  // The CSS is small, so sending it inside the page saves phones a round trip before the first paint.
  build: { inlineStylesheets: 'always' },
  // The main typeface travels inside that CSS too, so a first visit never shows a stand-in font.
  vite: { build: { assetsInlineLimit: (file) => (/figtree-latin-wght-normal/.test(file) ? true : undefined) } },
  integrations: [sitemap()],
  markdown: {
    processor: unified({ rehypePlugins: [[rehypePost, { base }]] }),
    shikiConfig: { theme: 'github-light-high-contrast' },
  },
});
