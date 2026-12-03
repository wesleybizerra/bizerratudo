import { ALL_TOOLS, CALCULATORS, QUIZZES, EDUCATION_TOOLS } from '../tools/registry'

// Get all tool IDs from registry
const allToolIds = new Set<string>()
const allTools = []

// Add all tools from registry
ALL_TOOLS.forEach(tool => {
  allToolIds.add(tool.id)
  allTools.push(tool)
})

// Add calculator tools
CALCULATORS.forEach(tool => {
  allToolIds.add(tool.id)
  allTools.push(tool)
})

// Add quiz tools
QUIZZES.forEach(tool => {
  allToolIds.add(tool.id)
  allTools.push(tool)
})

// Add education tools
EDUCATION_TOOLS.forEach(tool => {
  allToolIds.add(tool.id)
  allTools.push(tool)
})

// Get IDs from ToolPage
const toolPageIds = new Set([
  'pdf-join', 'pdf-split', 'pdf-extract', 'pdf-rotate', 'pdf-delete', 'pdf-images',
  'text-count', 'text-uppercase', 'text-lowercase', 'text-duplicate-spaces', 'text-duplicate-lines',
  'text-compare', 'text-alphabetical', 'text-lorem', 'text-word-substitute',
  'json-format', 'json-validate', 'html-format', 'css-format', 'js-format',
  'base64-encode', 'base64-decode', 'uuid-generate', 'hash-generate', 'url-encode', 'url-decode',
  'qr-code', 'password-generate', 'barcode-generate', 'color-palette', 'gradient-generate',
  'whatsapp-link', 'random-name', 'random-number', 'signature-generate', 'username-generate',
  'calendar-generate', 'favicon-generate', 'table-generate',
  'cron', 'timer', 'name-sort', 'number-sort', 'temp-convert', 'length-convert', 'weight-convert',
  'storage-convert', 'speed-convert', 'time-convert', 'volume-convert', 'currency-convert', 'sorter',
  'image-compress', 'image-resize', 'image-jpg-png', 'image-png-jpg', 'image-webp',
  'calculator-percentage'
])

// Find missing tools
const missingTools = []
const implementedTools = []

allToolIds.forEach(id => {
  if (toolPageIds.has(id)) {
    implementedTools.push(id)
  } else {
    missingTools.push(id)
  }
})

console.log('Total tools in registry:', allTools.length)
console.log('Tools implemented in ToolPage:', implementedTools.length)
console.log('Missing tools:', missingTools.length)

console.log('\\nImplemented tools:')
implementedTools.forEach(id => {
  const tool = allTools.find(t => t.id === id)
  if (tool) {
    console.log(`${tool.id}: ${tool.title} (${tool.category})`)
  }
})

console.log('\\nMissing tools:')
missingTools.forEach(id => {
  const tool = allTools.find(t => t.id === id)
  if (tool) {
    console.log(`${tool.id}: ${tool.title} (${tool.category})`)
  }
})