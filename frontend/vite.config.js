import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'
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
  // Unit and component tests (npm test). Browser tests live in e2e/ and run
  // with Playwright instead, so keep them out of here.
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{js,jsx}'],
    setupFiles: './src/test/setup.js',
    unstubGlobals: true,
  },
})
