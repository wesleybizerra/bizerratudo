import React, { useState } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

export const RandomNumberGenerator = () => {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [randomNumber, setRandomNumber] = useState(0)
  const [copied, setCopied] = useState(false)

  const generate = () => {
    if (min >= max) return
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min
    setRandomNumber(randomNumber)
  }

  const copyResult = () => {
    if (randomNumber === 0) return
    navigator.clipboard.writeText(String(randomNumber))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const clearAll = () => {
    setMin(1)
    setMax(100)
    setRandomNumber(0)
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Gerador de Números Aleatórios</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Gere números aleatórios em um intervalo especificado.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Mínimo</label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
            min="1"
            className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
          />
          <label className="block text-sm font-medium mb-2">Máximo</label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
            className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
          />
          <button
            onClick={generate}
            className="btn-primary text-sm px-4 py-2 rounded-md hover:bg-primary-600"
            disabled={min >= max}
          >
            Gerar Número
          </button>
          <button
            onClick={clearAll}
            className="btn-outline text-sm px-4 py-2 rounded-md hover:bg-gray-300"
          >
            <X className="mr-2" size={16} />
            Limpar
          </button>
        </div>

        {randomNumber !== 0 && (
          <div className="mt-6 flex items-center gap-4">
            <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-2">
              <span className="text-lg font-bold">{randomNumber}</span>
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">aleatório</span>
            </div>
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={randomNumber === 0}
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
          </div>
        )}
      </div>
    </div>
  )
}
export default RandomNumberGenerator
