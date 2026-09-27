import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio1/',
  plugins: [react()],

  server: {
    allowedHosts: ['backgrounds-surprise-deaf-placed.trycloudflare.com'],
  },
})
