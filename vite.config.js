import net from 'node:net'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const STRAPI_HOST = '127.0.0.1'
const STRAPI_PORT = 1337

// Quick TCP probe: is Strapi listening on its port?
function isStrapiUp() {
  return new Promise((resolve) => {
    const socket = net.connect({ host: STRAPI_HOST, port: STRAPI_PORT })
    const done = (up) => {
      socket.removeAllListeners()
      socket.destroy()
      resolve(up)
    }
    socket.setTimeout(400, () => done(false))
    socket.once('connect', () => done(true))
    socket.once('error', () => done(false))
  })
}

// When Strapi is not running locally, Vite's proxy would answer 502 and log
// ECONNREFUSED. Answer with an empty Strapi-shaped payload instead, so the
// client falls back to the bundled case studies without console errors.
// When Strapi is up, requests go to the proxy as before.
function strapiOfflineFallback() {
  let cache = { at: 0, up: true }
  return {
    name: 'strapi-offline-fallback',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || ''
        const isApi = url.startsWith('/strapi') || url.startsWith('/api')
        const isUpload = url.startsWith('/uploads')
        if (!isApi && !isUpload) return next()

        const now = Date.now()
        if (now - cache.at > 1000) {
          cache = { at: now, up: await isStrapiUp() }
        }
        if (cache.up) return next()

        if (isUpload) {
          res.statusCode = 204
          res.end()
          return
        }
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ data: [] }))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), strapiOfflineFallback()],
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
        target: `http://${STRAPI_HOST}:${STRAPI_PORT}`,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/strapi/, ''),
      },
      '/api': {
        target: `http://${STRAPI_HOST}:${STRAPI_PORT}`,
        changeOrigin: true,
      },
      '/uploads': {
        target: `http://${STRAPI_HOST}:${STRAPI_PORT}`,
        changeOrigin: true,
      },
    },
  },
})
