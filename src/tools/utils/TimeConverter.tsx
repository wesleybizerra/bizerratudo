import React, { useState, useMemo } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days'

const timeConversions: Record<TimeUnit, number> = {
  'seconds': 1,
  'minutes': 60,
  'hours': 3600,
  'days': 86400
}

export const TimeConverter = () => {
  const [value, setValue] = useState('')
  const [fromUnit, setFromUnit] = useState<TimeUnit>('seconds')
  const [toUnit, setToUnit] = useState<TimeUnit>('minutes')
  const [result, setResult] = useState(0)
  const [copied, setCopied] = useState(false)

  const convert = useMemo(() => {
    if (!value) return 0

    const val = parseFloat(value)
    if (isNaN(val)) return 0

    const seconds = val * timeConversions[fromUnit]
    return seconds / timeConversions[toUnit]
  }, [value, fromUnit, toUnit])

  const copyResult = () => {
    if (result === 0) return
    navigator.clipboard.writeText(`${result.toFixed(2)} ${toUnit}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const swapUnits = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
  }

  const clearAll = () => {
    setValue('')
    setResult(0)
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Conversor de Tempo</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Converta entre unidades de tempo como segundos, minutos, horas e dias.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Valor</label>
          <input
            type="number"
            step="0.01"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Digite o tempo"
            className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">De</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value as TimeUnit)}
                className="input text-sm py-2 px-3 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              >
                {['seconds', 'minutes', 'hours', 'days'].map(unit => (
                  <option key={unit} value={unit}>
                    {unit.charAt(0).toUpperCase() + unit.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Para</label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value as TimeUnit)}
                className="input text-sm py-2 px-3 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              >
                {['seconds', 'minutes', 'hours', 'days'].map(unit => (
                  <option key={unit} value={unit}>
                    {unit.charAt(0).toUpperCase() + unit.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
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
                {result.toFixed(2)} {toUnit}
              </p>
            </div>
            <button
              onClick={copyResult}
              className="btn-primary"
              disabled={!value}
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
export default TimeConverter
