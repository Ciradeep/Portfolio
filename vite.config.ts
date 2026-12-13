import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Portfolio/' : '/',
  build: {
    // three.js lives in its own lazily-loaded HeroScene chunk (~250 kB gzip), fetched after first paint.
    chunkSizeWarningLimit: 1000,
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
})
