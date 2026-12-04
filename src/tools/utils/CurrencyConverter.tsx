import React, { useState, useMemo } from 'react'
import { Copy, X, Check, RotateCcw } from 'lucide-react'

type CurrencyUnit = 'USD' | 'EUR' | 'BRL' | 'GBP' | 'JPY' | 'CAD' | 'AUD' | 'CHF'

const currencyRates: Record<CurrencyUnit, number> = {
  'USD': 1,
  'EUR': 0.92,
  'BRL': 5.2,
  'GBP': 0.78,
  'JPY': 151.0,
  'CAD': 1.35,
  'AUD': 1.5,
  'CHF': 0.95
}

export const CurrencyConverter = () => {
  const [value, setValue] = useState('')
  const [fromUnit, setFromUnit] = useState<CurrencyUnit>('USD')
  const [toUnit, setToUnit] = useState<CurrencyUnit>('BRL')
  const [copied, setCopied] = useState(false)

  const convert = useMemo(() => {
    if (!value) return 0

    const val = parseFloat(value)
    if (isNaN(val)) return 0

    return val * currencyRates[fromUnit] / currencyRates[toUnit]
  }, [value, fromUnit, toUnit])

  const copyResult = () => {
    if (convert === 0) return
    navigator.clipboard.writeText(`${convert.toFixed(2)} ${toUnit}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const swapUnits = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
  }

  const clearAll = () => {
    setValue('')
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Conversor de Moeda</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Converta entre moedas como USD, EUR, BRL e outras.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Valor</label>
          <input
            type="number"
            step="0.01"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Digite o valor"
            className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">De</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value as CurrencyUnit)}
                className="input text-sm py-2 px-3 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              >
                {['USD', 'EUR', 'BRL', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF'].map(unit => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Para</label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value as CurrencyUnit)}
                className="input text-sm py-2 px-3 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              >
                {['USD', 'EUR', 'BRL', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF'].map(unit => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={swapUnits}
              className="btn-outline p-2"
              title="Inverter unidades"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={value === ''}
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
              onClick={clearAll}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
          </div>
        </div>

        {value && (
          <div className="mt-6 flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <div className="text-left">
              <p className="text-sm text-gray-600 dark:text-gray-400">Resultado</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                {convert.toFixed(2)} {toUnit}
              </p>
            </div>
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={value === ''}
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
export default CurrencyConverter
