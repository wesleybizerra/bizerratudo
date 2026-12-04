import React, { useState, useMemo } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

export const DuplicateSpacesRemover = () => {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const stats = useMemo(() => {
    const originalSpaces = (text.match(/ /g) || []).length
    const resultSpaces = (result.match(/ /g) || []).length
    const removed = originalSpaces - resultSpaces
    return { originalSpaces, resultSpaces, removed }
  }, [text, result])

  const process = () => {
    const processed = text
      .replace(/[ \t]+/g, ' ')
      .replace(/\n[ \t]+/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
    setResult(processed)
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
    a.download = 'texto-sem-espacos.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Removedor de Espaços Duplicados</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Remove múltiplos espaços, tabs e espaços no início/fim das linhas automaticamente.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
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
                onClick={process}
                className="btn-primary"
                disabled={!text}
              >
                Remover Espaços Duplicados
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <textarea
              value={result}
              readOnly
              rows={10}
              className="input font-mono text-base resize-y min-h-[200px] bg-gray-50 dark:bg-gray-700"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={copyResult}
                className="btn-primary"
                disabled={!result}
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
                disabled={!result}
              >
                <Download className="mr-2" size={16} />
                Baixar
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold gradient-text">{stats.originalSpaces}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Espaços Originais</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold gradient-text">{stats.resultSpaces}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Espaços Finais</p>
          </div>
          <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.removed}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Espaços Removidos</p>
          </div>
        </div>
      </div>
    </div>
  )
}
export default DuplicateSpacesRemover
