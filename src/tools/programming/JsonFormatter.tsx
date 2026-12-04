import React, { useState, useMemo } from 'react'
import { Copy, X, Check, Download, FileText } from 'lucide-react'

export const JsonFormatter = () => {
  const [input, setInput] = useState('')
  const [formatted, setFormatted] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const format = () => {
    if (!input.trim()) return
    try {
      const parsed = JSON.parse(input)
      const formattedJson = JSON.stringify(parsed, null, 2)
      setFormatted(formattedJson)
      setError(null)
      setCopied(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'JSON inválido')
      setFormatted('')
    }
  }

  const copyResult = () => {
    if (!formatted) return
    navigator.clipboard.writeText(formatted)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadResult = () => {
    if (!formatted) return
    const blob = new Blob([formatted], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'formatado.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setInput('')
    setFormatted('')
    setError(null)
  }

  const loadExample = () => {
    const example = {
      usuarios: [
        { id: 1, nome: 'João Silva', email: 'joao@email.com', ativo: true },
        { id: 2, nome: 'Maria Santos', email: 'maria@email.com', ativo: false }
      ],
      configuracoes: {
        tema: 'escuro',
        idioma: 'pt-BR',
        notificacoes: { email: true, push: false }
      }
    }
    setInput(JSON.stringify(example))
    format()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Formatador JSON</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Formate e valide seu código JSON com indentação correta.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">JSON Original</label>
              <button
                onClick={loadExample}
                className="btn-ghost text-sm"
              >
                <FileText className="mr-1" size={16} />
                Exemplo
              </button>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Cole seu JSON aqui..."
              rows={15}
              className="input font-mono text-sm resize-y min-h-[300px]"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={format}
                className="btn-primary"
                disabled={!input.trim()}
              >
                Formatar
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

          <div>
            <label className="block text-sm font-medium mb-2">JSON Formatado</label>
            <textarea
              value={formatted}
              readOnly
              rows={15}
              className={`input font-mono text-sm resize-y min-h-[300px] ${
                formatted ? 'bg-gray-50 dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            />
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={copyResult}
                className="btn-primary"
                disabled={!formatted}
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
                disabled={!formatted}
              >
                <Download className="mr-2" size={16} />
                Baixar
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
            <p className="text-red-700 dark:text-red-300 font-medium">Erro ao formatar:</p>
            <p className="text-sm text-red-600 dark:text-red-400 font-mono mt-1">{error}</p>
          </div>
        )}

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• Cole seu JSON no campo à esquerda</li>
            <li>• Clique em "Formatar" para indentar corretamente</li>
            <li>• O resultado aparece no campo à direita</li>
            <li>• Copie ou baixe o JSON formatado</li>
            <li>• Erros de sintaxe são destacados em vermelho</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Processamento 100% local no seu navegador. Nenhum dado é enviado para servidores.
          </p>
        </div>
      </div>
    </div>
  )
}
export default JsonFormatter
