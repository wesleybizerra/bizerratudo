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
      // Do not externalize @pdf-lib/standard-fonts - it must be bundled for browser compatibility
    }
  },
  optimizeDeps: {
    // fraction.js needed for tailwindcss v4 PostCSS plugin
    // @pdf-lib/standard-fonts must be included to resolve pdf-lib sub-dependency in Rolldown
    include: ['@pdf-lib/standard-fonts', 'pdf-lib', 'fraction.js']
  },
  build: {
    rollupOptions: {
      // Ensure @pdf-lib/standard-fonts is bundled, not externalized
    }
  }
})