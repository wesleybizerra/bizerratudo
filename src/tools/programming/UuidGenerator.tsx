import React, { useState } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

export const UuidGenerator = () => {
  const [uuid, setUuid] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    const newUuid = Array.from('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').map(c => {
      const r = Math.random() * 16 | 0
      const v = c === 'x' ? r : (r & 0x3 | 0x8)
      return v.toString(16)
    }).join('')
    setUuid(newUuid)
  }

  const copyResult = () => {
    if (!uuid) return
    navigator.clipboard.writeText(uuid)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadResult = () => {
    if (!uuid) return
    const blob = new Blob([uuid], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'uuid.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setUuid('')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Gerador de UUID</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Gere identificadores únicos universalmente reconhecidos (UUIDs) para uso em bancos de dados, APIs e sistemas distribuídos.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">UUID Gerado</label>
          <div className="flex items-center justify-between">
            <input
              value={uuid}
              readOnly
              className="input font-mono text-sm bg-gray-50 dark:bg-gray-700 rounded-md w-full"
            />
            <button
              onClick={generate}
              className="btn-primary text-sm"
            >
              Gerar UUID
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={!uuid}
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
              disabled={!uuid}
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

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>UUIDs:</strong> Identificadores únicos de 128 bits</li>
            <li>• <strong>Formato:</strong> 8-4-4-4-12 dígitos hexadecimais</li>
            <li>• <strong>Garantia:</strong> Praticamente impossível de colisão</li>
            <li>• <strong>Uso:</strong> Bancos de dados, sistemas distribuídos, APIs</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Gerado totalmente local no seu navegador. Sem envio de dados para servidores externos.
          </p>
        </div>
      </div>
    </div>
  )
}
export default UuidGenerator
