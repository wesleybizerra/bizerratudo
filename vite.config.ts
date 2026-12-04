import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Resolve pdf-lib CJS entry point at config time
// @pdf-lib/standard-fonts is left unaliased - let Vite resolve it naturally
let pdfLibCjsPath = 'pdf-lib'

try {
  const require = createRequire(import.meta.url)
  pdfLibCjsPath = require.resolve('pdf-lib/cjs/index.js')
} catch {
  // Fallback: let Vite resolve 'pdf-lib' normally (will use package.json exports)
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      'pdf-lib': pdfLibCjsPath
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