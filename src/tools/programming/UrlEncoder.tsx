import React, { useState } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

export const UrlEncoder = () => {
  const [text, setText] = useState('')
  const [encoded, setEncoded] = useState('')
  const [copied, setCopied] = useState(false)

  const encode = () => {
    if (!text) return
    const encodedText = encodeURIComponent(text)
    setEncoded(encodedText)
  }

  const copyResult = () => {
    if (!encoded) return
    navigator.clipboard.writeText(encoded)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadResult = () => {
    if (!encoded) return
    const blob = new Blob([encoded], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'url-encoded.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setText('')
    setEncoded('')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Codificador de URLs</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Codifique URLs para uso em endereços, parâmetros ou como identificadores.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Texto Original</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cole seu texto aqui..."
            rows={8}
            className="input font-mono text-sm resize-y min-h-[200px]"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={encode}
              className="btn-primary"
              disabled={!text}
            >
              Codificar
            </button>
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={!encoded}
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
              disabled={!encoded}
            >
              <Download className="mr-2" size={16} />
              Baixar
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

        {encoded && (
          <div className="mt-6">
            <label className="block text-sm font-medium mb-2">Resultado Codificado</label>
            <textarea
              value={encoded}
              readOnly
              rows={8}
              className="input font-mono text-sm resize-y min-h-[160px] bg-gray-50 dark:bg-gray-700"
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
export default UrlEncoder
