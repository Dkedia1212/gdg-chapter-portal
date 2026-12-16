import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Forward /api/* calls to the Express server during development,
    // so the frontend can call fetch('/api/health') without CORS issues.
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
})
