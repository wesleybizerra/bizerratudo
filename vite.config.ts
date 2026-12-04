import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      'pdf-lib': resolve(__dirname, 'node_modules/pdf-lib/cjs/index.js'),
      '@pdf-lib/standard-fonts': resolve(__dirname, 'node_modules/@pdf-lib/standard-fonts/lib/index.js')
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