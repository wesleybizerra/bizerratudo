import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    commonjsOptions: {
      include: [/@pdf-lib\/standard-fonts/, /pdf-lib/],
      transformMixedEsModules: true
    },
    rollupOptions: {
      // Externalize @pdf-lib/standard-fonts - pdf-lib CJS requires it but Rolldown can't resolve in CJS context
      external: ['@pdf-lib/standard-fonts']
    }
  },
  optimizeDeps: {
    // fraction.js needed for tailwindcss v4 PostCSS plugin
    include: ['@pdf-lib/standard-fonts', 'pdf-lib', 'fraction.js']
  }
})