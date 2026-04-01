/// <reference types="vitest" />
/// <reference types="vite/client" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


// https://vite.dev/config/
// @ts-ignore
export default defineConfig({
  test: {
    globals: true,
    testTimeout: 30000,
    environment: 'jsdom',
    setupFiles: ['src/setupTests.ts'],
  },
  plugins: [react()],
  server: {
    open: true,
    port: 3000,
    strictPort: true,
    hmr: {
      clientPort: 3000,
    },
  },
  build: {
    outDir: 'build',
  },
})