import React from 'react'

export const CssFormatter = () => {
  const [cssInput, setCssInput] = React.useState('')
  const [formattedCss, setFormattedCss] = React.useState('')
  const [indentSize, setIndentSize] = React.useState(2)

  const formatCss = () => {
    if (!cssInput) {
      setFormattedCss('')
      return
    }

    try {
      let css = cssInput
        .replace(/\s+/g, ' ')
        .replace(/([{};:])\s+/g, '$1')
        .replace(/\s+([{};:])/g, '$1')
        .replace(/;\}/g, '}')
        .replace(/\}\s*\{/g, '}\n{')

      let output = ''
      let indentLevel = 0
      let inBlock = false

      for (let i = 0; i < css.length; i++) {
        const char = css[i]

        if (char === '{') {
          output += ' {\n'
          indentLevel++
          inBlock = true
        } else if (char === '}') {
          indentLevel--
          output = output.trimEnd() + '\n' + ' '.repeat(indentLevel * indentSize) + '}\n'
          inBlock = false
        } else if (char === ';') {
          output += ';\n' + ' '.repeat(indentLevel * indentSize)
        } else {
          output += char
        }
      }

      setFormattedCss(output.trim())
    } catch (err) {
      setFormattedCss('Error formatting CSS: ' + err.message)
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Formatador CSS</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">CSS Original</label>
            <textarea
              value={cssInput}
              onChange={(e) => setCssInput(e.target.value)}
              className="input font-mono text-base h-64 w-full resize-y"
              placeholder="Cole seu CSS aqui..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">CSS Formatado</label>
            <textarea
              value={formattedCss}
              readOnly
              className="input font-mono text-base h-64 w-full resize-y bg-gray-50 dark:bg-gray-800"
              placeholder="Resultado formatado aparecerá aqui..."
            />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm">Indentação:</label>
            <select
              value={indentSize}
              onChange={(e) => setIndentSize(Number(e.target.value))}
              className="input w-24"
            >
              <option value={2}>2 espaços</option>
              <option value={4}>4 espaços</option>
              <option value={1}>1 espaço</option>
              <option value="\t">Tab</option>
            </select>
          </div>
          <button
            onClick={formatCss}
            className="btn-primary"
            disabled={!cssInput}
          >
            Formatar
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(formattedCss)
            }}
            className="btn-outline"
            disabled={!formattedCss}
          >
            Copiar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CssFormatter