import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cloudflare Pages friendly build config
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
})
