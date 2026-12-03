import React from 'react'

export const JsFormatter = () => {
  const [jsInput, setJsInput] = React.useState('')
  const [formattedJs, setFormattedJs] = React.useState('')
  const [indentSize, setIndentSize] = React.useState(2)

  const formatJs = () => {
    if (!jsInput) {
      setFormattedJs('')
      return
    }

    try {
      const format = (code, indent) => {
        let result = ''
        let currentIndent = indent
        let inString = false
        let stringChar = ''
        let inRegex = false
        let escaped = false
        let i = 0

        while (i < code.length) {
          const char = code[i]
          const nextChar = code[i + 1]

          if (inString) {
            result += char
            if (escaped) {
              escaped = false
            } else if (char === '\\') {
              escaped = true
            } else if (char === stringChar) {
              inString = false
            }
          } else if (inRegex) {
            result += char
            if (escaped) {
              escaped = false
            } else if (char === '\\') {
              escaped = true
            } else if (char === '/') {
              inRegex = false
            }
          } else {
            if ((char === '"' || char === "'" || char === '`') && !inRegex) {
              inString = true
              stringChar = char
              result += char
            } else if (char === '/' && nextChar !== '/' && nextChar !== '*') {
              inRegex = true
              result += char
            } else if (char === '{') {
              result += ' {\n' + ' '.repeat(currentIndent + indent)
              currentIndent += indent
            } else if (char === '}') {
              currentIndent -= indent
              result = result.trimEnd() + '\n' + ' '.repeat(currentIndent) + '}'
              if (i + 1 < code.length && code[i + 1] !== ';') {
                result += '\n' + ' '.repeat(currentIndent)
              }
            } else if (char === ';') {
              result += ';\n' + ' '.repeat(currentIndent)
            } else if (char === ':') {
              result += ': '
            } else if (char === ',') {
              result += ', '
            } else if (char === '\n') {
              result += '\n' + ' '.repeat(currentIndent)
            } else {
              result += char
            }
          }
          i++
        }

        return result
      }

      const formatted = format(jsInput, indentSize)
      setFormattedJs(formatted.trim())
    } catch (err) {
      setFormattedJs('Error formatting JavaScript: ' + err.message)
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Formatador JavaScript</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">JavaScript Original</label>
            <textarea
              value={jsInput}
              onChange={(e) => setJsInput(e.target.value)}
              className="input font-mono text-base h-64 w-full resize-y"
              placeholder="Cole seu JavaScript aqui..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">JavaScript Formatado</label>
            <textarea
              value={formattedJs}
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
            onClick={formatJs}
            className="btn-primary"
            disabled={!jsInput}
          >
            Formatar
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(formattedJs)
            }}
            className="btn-outline"
            disabled={!formattedJs}
          >
            Copiar
          </button>
        </div>
      </div>
    </div>
  )
}

export default JsFormatter