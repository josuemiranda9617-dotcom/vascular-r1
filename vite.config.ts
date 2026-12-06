import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  appType: 'mpa',
  base: process.env.VASCULAR_BASE ?? './',
  plugins: [
    react(),
    VitePWA({
      injectRegister: false,
      registerType: 'prompt',
      manifest: {
        name: 'VASCULAR R1',
        short_name: 'VASCULAR R1',
        description: 'Formación en Cirugía Vascular Periférica y Terapia Endovascular',
        lang: 'es-SV',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#0b111b',
        theme_color: '#0b111b',
        icons: [
          { src: './icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: './icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: './icons/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,woff2,png,webp}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        navigateFallback: 'index.html',
      },
    }),
  ],
})
