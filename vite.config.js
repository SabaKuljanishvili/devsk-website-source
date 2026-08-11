import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    // allow the Cloudflare quick tunnel host used for shareable testing links
    allowedHosts: ['.trycloudflare.com'],
    // Route Strapi through the same origin so the site works even when the
    // browser can't reach the Strapi port directly (preview sandboxes, etc.).
    proxy: {
      '/strapi': {
        // 127.0.0.1, not localhost: on Windows, "localhost" can resolve to
        // ::1 while Strapi listens on IPv4 only — the proxy then 502s.
        target: 'http://127.0.0.1:1337',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/strapi/, ''),
      },
      '/uploads': {
        target: 'http://127.0.0.1:1337',
        changeOrigin: true,
      },
    },
  },
})
