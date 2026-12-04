import React, { useState, useMemo } from 'react'
import { Copy, X } from 'lucide-react'

type LineItem = {
  text: string
  isDuplicate: boolean
}

export const DuplicateRemover = () => {
  const [text, setText] = useState('')
  const [lines, setLines] = useState<string[]>([])
  const [duplicates, setDuplicates] = useState<number[]>([])

  const processText = () => {
    const linesArray = text.split('\n')
    setLines(linesArray)

    const seen = new Map<string, number>()
    const duplicatesArray: number[] = []
    setDuplicates(duplicatesArray)
    linesArray.map((line, index) => {
      const trimmed = line.trim()
      const isDuplicate = seen.has(trimmed)
      if (!isDuplicate) {
        seen.set(trimmed, index + 1)
      } else {
        duplicatesArray.push(index + 1)
      }
      return {
        text: trimmed,
        isDuplicate: isDuplicate,
      }
    })
  }

  const copyLines = () => {
    if (lines.length === 0) return
    const linesText = lines.join('\n')
    navigator.clipboard.writeText(linesText)
  }

  const removeDuplicates = () => {
    if (duplicates.length === 0) return
    const filteredLines = lines.filter((_, index) => !duplicates.includes(index + 1))
    setLines(filteredLines)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Removedor de Linhas Duplicadas</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Cole seu texto abaixo e o sistema removerá automaticamente as linhas duplicadas.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Texto Original</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cole seu texto aqui..."
            rows={10}
            className="input font-mono text-base resize-y min-h-[200px]"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={() => setText('')}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
            <button
              onClick={copyLines}
              className="btn-primary"
              disabled={lines.length === 0}
            >
              <Copy className="mr-2" size={16} />
              Copiar Linhas
            </button>
            <button
              onClick={removeDuplicates}
              className="btn-outline"
              disabled={duplicates.length === 0}
            >
              <X className="mr-2" size={16} />
              Remover Duplicatas
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2">
            <h3 className="text-lg font-semibold mb-2">Texto Processado</h3>
            <textarea
              value={lines.join('\n')}
              readOnly
              rows={10}
              className="input font-mono text-base resize-y min-h-[200px] bg-gray-50 dark:bg-gray-700"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h3 className="text-lg font-semibold mb-2">Linhas Duplicadas ({duplicates.length})</h3>
            {duplicates.length > 0 ? (
              <ul className="space-y-1">
                {duplicates.map((num) => (
                  <li key={num}>
                    <span className="text-sm text-gray-500 dark:text-gray-300">Linha {num}: </span>
                    {lines[num - 1] || 'Texto não encontrado'}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Nenhuma linha duplicada encontrada</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
export default DuplicateRemover
