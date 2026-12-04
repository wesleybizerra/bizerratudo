import React, { useState, useMemo } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

type Item = {
  text: string
  isDuplicate: boolean
}

export const Sorter = () => {
  const [text, setText] = useState('')
  const [lines, setLines] = useState<Item[]>([])
  const [duplicates, setDuplicates] = useState<string[]>([])
  const [order, setOrder] = useState<'asc' | 'desc'>('asc')
  const [copied, setCopied] = useState(false)

  const process = () => {
    const linesArray = text.split('\n').map(l => l.trim()).filter(l => l)
    const seen = new Map<string, number>()
    const duplicatesArray: string[] = []
    const processedLines: Item[] = []

    linesArray.forEach((line, index) => {
      const trimmed = line.toLowerCase()
      if (seen.has(trimmed)) {
        duplicatesArray.push(line)
        seen.set(trimmed, index + 1)
      } else {
        seen.set(trimmed, index + 1)
      }
      processedLines.push({ text: line, isDuplicate: false })
    })

    duplicatesArray.forEach(line => {
      const index = text.split('\n').findIndex(l => l.trim() === line)
      if (index !== -1) {
        const newLines = [...text.split('\n')]
        newLines[index] = `${line} (duplicado)`
        setText(newLines.join('\n'))
      }
    })

    setLines(processedLines)
    setDuplicates(duplicatesArray)
  }

  const toggleOrder = () => {
    setOrder(order === 'asc' ? 'desc' : 'asc')
  }

  const copyResult = () => {
    if (text === '') return
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const clearAll = () => {
    setText('')
    setLines([])
    setDuplicates([])
  }

  const sortedLines = useMemo(() => {
    if (text === '') return lines
    const sorted = [...lines].sort((a, b) => {
      const cmp = a.text.toLowerCase().localeCompare(b.text.toLowerCase())
      return order === 'asc' ? cmp : -cmp
    })
    return sorted
  }, [text, lines, order])

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Ordenador de Lista</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Organize listas de itens em ordem alfabética ou por tamanho, com opção para remover duplicatas.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Lista de Itens</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cole sua lista aqui..."
            rows={8}
            className="input font-mono text-sm resize-y min-h-[200px]"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={process}
              className="btn-primary"
              disabled={text.trim() === ''}
            >
              Processar
            </button>
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={text.trim() === ''}
            >
              {copied ? (
                <>
                  <Check className="mr-2" size={16} />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2" size={16} />
                  Copiar
                </>
              )}
            </button>
            <button
              onClick={toggleOrder}
              className="btn-outline"
            >
              {order === 'asc' ? 'A-Z' : 'Z-A'}
            </button>
            <button
              onClick={clearAll}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
          </div>
        </div>

        {text.trim() && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Resultado</h3>
            <div className="overflow-y-auto bg-gray-50 dark:bg-gray-800 rounded-lg p-4 max-h-64">
              {sortedLines.map((line, index) => (
                <div key={index} className={`py-1 px-2 border-b ${line.isDuplicate ? 'bg-red-100 dark:bg-red-900/30' : 'border-gray-200 dark:border-gray-300'}`}>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400 mr-4">
                      {index + 1}.{" "}
                    </span>
                    <span className={`font-medium ${line.isDuplicate ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-gray-600'}`}>
                      {line.text}
                    </span>
                    {line.isDuplicate && (
                      <span className="ml-2 text-xs text-red-500 dark:text-red-300">
                        (duplicado)
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={toggleOrder}
            className="btn-outline"
          >
            {order === 'asc' ? 'A-Z' : 'Z-A'}
          </button>
        </div>
      </div>
    </div>
  )
}
export default Sorter
