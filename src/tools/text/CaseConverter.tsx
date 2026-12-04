import React, { useState, useMemo } from 'react'
import { Copy, Download, X, Check } from 'lucide-react'

type CaseType = 'upper' | 'lower' | 'capitalize' | 'sentence' | 'toggle'

export const CaseConverter = () => {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = (type: CaseType) => {
    let converted = ''
    switch (type) {
      case 'upper':
        converted = text.toUpperCase()
        break
      case 'lower':
        converted = text.toLowerCase()
        break
      case 'capitalize':
        converted = text
          .toLowerCase()
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ')
        break
      case 'sentence':
        converted = text
          .toLowerCase()
          .replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase())
        break
      case 'toggle':
        converted = text
          .split('')
          .map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())
          .join('')
        break
    }
    setResult(converted)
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
    a.download = 'texto-convertido.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Conversor de Maiúsculas/Minúsculas</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Converta seu texto para diferentes formatos de capitalização instantaneamente.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Texto Original</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Digite ou cole seu texto..."
              rows={8}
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
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <textarea
              value={result}
              readOnly
              rows={8}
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

        <div className="flex flex-wrap gap-3 mt-6">
          <button onClick={() => convert('upper')} className="btn-outline">
            MAIÚSCULAS
          </button>
          <button onClick={() => convert('lower')} className="btn-outline">
            minúsculas
          </button>
          <button onClick={() => convert('capitalize')} className="btn-outline">
            Capitalizar Palavras
          </button>
          <button onClick={() => convert('sentence')} className="btn-outline">
            Frases
          </button>
          <button onClick={() => convert('toggle')} className="btn-outline">
            InVeRtEr CaSaS
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Formatos disponíveis</h3>
        <div className="grid md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-400">
          <div>
            <p className="font-medium mb-2">MAIÚSCULAS</p>
            <p className="text-sm">TODO O TEXTO EM LETRAS MAIÚSCULAS</p>
          </div>
          <div>
            <p className="font-medium mb-2">minúsculas</p>
            <p className="text-sm">todo o texto em letras minúsculas</p>
          </div>
          <div>
            <p className="font-medium mb-2">Capitalizar Palavras</p>
            <p className="text-sm">Primeira Letra De Cada Palavra Maiúscula</p>
          </div>
          <div>
            <p className="font-medium mb-2">Frases</p>
            <p className="text-sm">Primeira letra de cada frase maiúscula.</p>
          </div>
          <div>
            <p className="font-medium mb-2">InVeRtEr CaSaS</p>
            <p className="text-sm">InVeRtE mAiÚsCuLaS e MiNúScUlAs</p>
          </div>
        </div>
      </div>
    </div>
  )
}
export default CaseConverter
