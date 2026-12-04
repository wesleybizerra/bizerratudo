import React, { useState, useMemo } from 'react'
import { Copy, Download, X, Check, ArrowUpDown, ArrowUpAZ, ArrowDownAZ } from 'lucide-react'

type SortOrder = 'asc' | 'desc'
type SortBy = 'alphabetical' | 'length'

export const AlphabeticalOrganizer = () => {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [order, setOrder] = useState<SortOrder>('asc')
  const [sortBy, setSortBy] = useState<SortBy>('alphabetical')
  const [removeDuplicates, setRemoveDuplicates] = useState(false)
  const [copied, setCopied] = useState(false)

  const process = () => {
    let lines = text.split('\n').map(l => l.trim()).filter(l => l)

    if (removeDuplicates) {
      lines = [...new Set(lines)]
    }

    lines.sort((a, b) => {
      let comparison = 0
      if (sortBy === 'alphabetical') {
        comparison = a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
      } else {
        comparison = a.length - b.length
      }
      return order === 'asc' ? comparison : -comparison
    })

    setResult(lines.join('\n'))
    setCopied(false)
  }

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadResult = () => {
    if (!result) return
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'lista-organizada.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Organizador Alfabético</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Organize listas de palavras, nomes ou itens em ordem alfabética ou por tamanho.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Lista de Itens (um por linha)</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cole sua lista aqui..."
            rows={8}
            className="input font-mono text-base resize-y min-h-[160px]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setText('')}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
            <button
              onClick={process}
              className="btn-primary"
              disabled={!text.trim()}
            >
              Organizar
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div>
            <label className="block text-sm font-medium mb-2">Ordem</label>
            <div className="flex gap-2">
              <button
                onClick={() => setOrder('asc')}
                className={`btn ${order === 'asc' ? 'btn-primary' : 'btn-outline'}`}
              >
                <ArrowUpAZ className="mr-1" size={16} />
                Crescente
              </button>
              <button
                onClick={() => setOrder('desc')}
                className={`btn ${order === 'desc' ? 'btn-primary' : 'btn-outline'}`}
              >
                <ArrowDownAZ className="mr-1" size={16} />
                Decrescente
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Critério</label>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('alphabetical')}
                className={`btn ${sortBy === 'alphabetical' ? 'btn-primary' : 'btn-outline'}`}
              >
                Alfabético
              </button>
              <button
                onClick={() => setSortBy('length')}
                className={`btn ${sortBy === 'length' ? 'btn-primary' : 'btn-outline'}`}
              >
                <ArrowUpDown className="mr-1" size={16} />
                Tamanho
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Opções</label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={removeDuplicates}
                onChange={(e) => setRemoveDuplicates(e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm">Remover duplicatas</span>
            </label>
          </div>
        </div>

        {result && (
          <div className="mt-6">
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <textarea
              value={result}
              readOnly
              rows={8}
              className="input font-mono text-base resize-y min-h-[160px] bg-gray-50 dark:bg-gray-700"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={copyResult}
                className="btn-primary"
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
                onClick={downloadResult}
                className="btn-outline"
              >
                <Download className="mr-2" size={16} />
                Baixar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
export default AlphabeticalOrganizer
