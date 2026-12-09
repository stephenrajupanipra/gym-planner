import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './', // relative paths: works on Netlify and on GitHub Pages sub-paths
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Gym Planner',
        short_name: 'Gym',
        description: 'Exercise library and weekly workout planner',
        theme_color: '#84A282',
        background_color: '#FEFAF3',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,woff}'],
        navigateFallback: 'index.html',
        runtimeCaching: [
          { urlPattern: /free-exercise-db\/main\/dist\/exercises\.json$/, handler: 'StaleWhileRevalidate',
            options: { cacheName: 'ex-data', cacheableResponse: { statuses: [0, 200] } } },
          { urlPattern: /free-exercise-db\/main\/exercises\/.+\.(jpg|png)$/, handler: 'CacheFirst',
            options: { cacheName: 'ex-images', expiration: { maxEntries: 400 }, cacheableResponse: { statuses: [0, 200] } } }
        ]
      }
    })
  ]
})
