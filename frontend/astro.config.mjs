// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const ALLOWED_HOSTS = [
  '.preview.emergentagent.com',
  '.preview.emergentcf.cloud',
  'localhost',
];

export default defineConfig({
  site: 'https://islandfruitguide.com',
  output: 'static',
  integrations: [react(), sitemap({
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: new Date(),
  })],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    // React 19 + Astro dev: avoid the "jsxDEV is not a function" client error
    // by forcing the automatic (prod) JSX runtime during the dev transform.
    esbuild: {
      jsxDev: false,
      jsx: 'automatic',
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      strictPort: true,
      allowedHosts: ALLOWED_HOSTS,
      hmr: { clientPort: 443, protocol: 'wss' },
    },
    preview: {
      host: '0.0.0.0',
      port: 3000,
      strictPort: true,
      allowedHosts: ALLOWED_HOSTS,
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  devToolbar: { enabled: false },
});
