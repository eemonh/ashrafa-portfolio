import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://ashrafa-jaman-portfolio.ashrafajaman.workers.dev',
  output: 'static',
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
    layout: 'constrained',
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
