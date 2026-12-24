import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // "@/components/..." → src/components/...
      // jsconfig.json repeats this so editors can follow the imports.
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
})
