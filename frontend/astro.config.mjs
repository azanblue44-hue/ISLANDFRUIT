// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const ALLOWED_HOSTS = [
  '.preview.emergentagent.com',
  '.preview.emergentcf.cloud',
  'localhost',
];

export default defineConfig({
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': '/src',
      },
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
