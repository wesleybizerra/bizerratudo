import React from 'react'
import { useState } from 'react'

export const TableGenerator = () => {
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(3)
  const [hasHeader, setHasHeader] = useState(true)
  const [border, setBorder] = useState(true)
  const [striped, setStriped] = useState(false)
  const [hover, setHover] = useState(false)
  const [html, setHtml] = useState('')

  const generateTable = () => {
    let tableHtml = '<table class="table'
    if (border) tableHtml += ' table-bordered'
    if (striped) tableHtml += ' table-striped'
    if (hover) tableHtml += ' table-hover'
    tableHtml += '">\n'

    if (hasHeader) {
      tableHtml += '  <thead>\n    <tr>\n'
      for (let c = 0; c < cols; c++) {
        tableHtml += `      <th>Header ${c + 1}</th>\n`
      }
      tableHtml += '    </tr>\n  </thead>\n'
    }

    tableHtml += '  <tbody>\n'
    for (let r = 0; r < rows; r++) {
      tableHtml += '    <tr>\n'
      for (let c = 0; c < cols; c++) {
        tableHtml += `      <td>Row ${r + 1}, Col ${c + 1}</td>\n`
      }
      tableHtml += '    </tr>\n'
    }
    tableHtml += '  </tbody>\n</table>'

    setHtml(tableHtml)
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Gerador de Tabelas HTML</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Linhas</label>
            <input
              type="number"
              value={rows}
              onChange={(e) => setRows(Math.max(1, Math.min(50, Number(e.target.value))))}
              className="input w-full"
              min={1}
              max={50}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Colunas</label>
            <input
              type="number"
              value={cols}
              onChange={(e) => setCols(Math.max(1, Math.min(20, Number(e.target.value))))}
              className="input w-full"
              min={1}
              max={20}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hasHeader}
              onChange={(e) => setHasHeader(e.target.checked)}
              className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm">Cabeçalho</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={border}
              onChange={(e) => setBorder(e.target.checked)}
              className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm">Bordas</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={striped}
              onChange={(e) => setStriped(e.target.checked)}
              className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm">Linhas alternadas</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hover}
              onChange={(e) => setHover(e.target.checked)}
              className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm">Efeito hover</span>
          </label>
        </div>

        <button
          onClick={generateTable}
          className="btn-primary w-full"
        >
          Gerar Tabela
        </button>

        {html && (
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">HTML Gerado</label>
            <textarea
              value={html}
              readOnly
              className="input font-mono text-base h-48 w-full resize-y bg-gray-50 dark:bg-gray-900"
            />
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => navigator.clipboard.writeText(html)}
                className="btn-outline"
              >
                Copiar HTML
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([html], { type: 'text/html' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = 'table.html'
                  a.click()
                  URL.revokeObjectURL(url)
                }}
                className="btn-outline"
              >
                Baixar .html
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TableGenerator