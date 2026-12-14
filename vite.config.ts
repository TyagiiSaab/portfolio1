import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served from a custom domain (root). Use '/portfolio1/' instead when
// deploying to https://<user>.github.io/portfolio1/ without a custom domain.
export default defineConfig({
  base: '/',
  plugins: [react()],

  server: {
    host: true,
    allowedHosts: [".trycloudflare.com", ".loca.lt"],
  },
})
