import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const require = createRequire(import.meta.url)

// Resolve paths at config time using Node's module resolution
const pdfLibCjsPath = require.resolve('pdf-lib/cjs/index.js')
const standardFontsLibPath = require.resolve('@pdf-lib/standard-fonts/lib/index.js')

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      'pdf-lib': pdfLibCjsPath,
      '@pdf-lib/standard-fonts': standardFontsLibPath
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
      external: []
    }
  },
  optimizeDeps: {
    include: ['@pdf-lib/standard-fonts', 'pdf-lib']
  }
})