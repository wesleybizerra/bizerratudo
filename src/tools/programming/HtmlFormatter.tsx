import React from 'react'

export const HtmlFormatter = () => {
  const [htmlInput, setHtmlInput] = React.useState('')
  const [formattedHtml, setFormattedHtml] = React.useState('')
  const [indentSize, setIndentSize] = React.useState(2)

  const formatHtml = () => {
    if (!htmlInput) {
      setFormattedHtml('')
      return
    }

    try {
      const div = document.createElement('div')
      div.innerHTML = htmlInput

      const formatNode = (node, level) => {
        let result = ''
        const indent = ' '.repeat(level * indentSize)

        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent?.trim()
          if (text) {
            result += indent + text + '\n'
          }
          return result
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
          const tagName = node.tagName.toLowerCase() as string
          const attrs = Array.from(node.attributes)
            .map((attr: Attr) => `${attr.name}="${attr.value}"`)
            .join(' ')

          if (node.children.length === 0) {
            result += indent + `<${tagName}${attrs ? ' ' + attrs : ''} />\n`
          } else {
            result += indent + `<${tagName}${attrs ? ' ' + attrs : ''}>\n`
            for (const child of node.children) {
              result += formatNode(child, level + 1)
            }
            result += indent + `</${tagName}>\n`
          }
          return result
        }

        return result
      }

      let output = ''
      for (const child of div.children) {
        output += formatNode(child, 0)
      }

      setFormattedHtml(output.trim())
    } catch (err) {
      setFormattedHtml('Error formatting HTML: ' + err.message)
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Formatador HTML</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">HTML Original</label>
            <textarea
              value={htmlInput}
              onChange={(e) => setHtmlInput(e.target.value)}
              className="input font-mono text-base h-64 w-full resize-y"
              placeholder="Cole seu HTML aqui..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">HTML Formatado</label>
            <textarea
              value={formattedHtml}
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
            onClick={formatHtml}
            className="btn-primary"
            disabled={!htmlInput}
          >
            Formatar
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(formattedHtml)
            }}
            className="btn-outline"
            disabled={!formattedHtml}
          >
            Copiar
          </button>
        </div>
      </div>
    </div>
  )
}

export default HtmlFormatter