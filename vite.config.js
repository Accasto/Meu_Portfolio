import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import compression from 'compression'

const fontPreload = () => ({
  name: 'font-preload',
  transformIndexHtml: {
    order: 'post',
    handler(_html, ctx) {
      const font = Object.keys(ctx.bundle ?? {}).find((f) => /inter-latin-wght-normal.*\.woff2$/.test(f))
      if (!font) return []
      return [
        {
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: `./${font}` },
          injectTo: 'head-prepend',
        },
      ]
    },
  },
})

const previewServer = () => ({
  name: 'preview-compress-cache',
  configurePreviewServer(server) {
    server.middlewares.use(compression())
    server.middlewares.use((req, res, next) => {
      if (req.url?.startsWith('/assets/')) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      }
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), fontPreload(), previewServer()],
  base: './',
  esbuild: { legalComments: 'none' },
  build: {
    target: 'es2022',
    sourcemap: true,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
})
