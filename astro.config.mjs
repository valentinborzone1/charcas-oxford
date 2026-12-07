// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import netlify from '@astrojs/netlify';

// The Netlify adapter is only needed when building for the real site.
// While working on the computer (astro dev) it is left out.
const isBuild = process.argv.includes('build');

export default defineConfig({
  adapter: isBuild ? netlify() : undefined,
  integrations: [react(), markdoc(), keystatic()],
});