/* eslint-disable no-console */
#!/usr/bin/env node
import { existsSync } from 'fs'
import { resolve } from 'path'

console.log('Verifying dist folder...')

const distPath = resolve('dist')
const indexPath = resolve('dist/index.html')

if (!existsSync(distPath)) {
  console.error('✗ dist folder not found')
  process.exit(1)
}

if (!existsSync(indexPath)) {
  console.error('✗ dist/index.html not found')
  process.exit(1)
}

console.log('✓ Dist folder verified')
console.log('✓ index.html found')