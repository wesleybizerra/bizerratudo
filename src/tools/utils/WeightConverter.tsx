import React, { useState, useMemo } from 'react'
import { Copy, X, Check, RotateCcw } from 'lucide-react'

type WeightUnit = 'g' | 'kg' | 'lb' | 'oz' | 'st' | 't'

const unitConversions: Record<WeightUnit, number> = {
  g: 1,
  kg: 1000,
  lb: 453.592,
  oz: 28.3495,
  st: 6350.29,
  t: 1000000
}

export const WeightConverter = () => {
  const [value, setValue] = useState('')
  const [fromUnit, setFromUnit] = useState<WeightUnit>('kg')
  const [toUnit, setToUnit] = useState<WeightUnit>('lb')
  const [result, setResult] = useState(0)
  const [copied, setCopied] = useState(false)

  const convert = useMemo(() => {
    if (!value) return 0

    const val = parseFloat(value)
    if (isNaN(val)) return 0

    const grams = val * unitConversions[fromUnit]
    return grams / unitConversions[toUnit]
  }, [value, fromUnit, toUnit])

  const copyResult = () => {
    if (result === 0) return
    navigator.clipboard.writeText(`${result.toFixed(4)} ${toUnit}`)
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

  const unitOptions = [
    { value: 'g' as WeightUnit, label: 'Gramas (g)' },
    { value: 'kg' as WeightUnit, label: 'Quilogramas (kg)' },
    { value: 'lb' as WeightUnit, label: 'Libras (lb)' },
    { value: 'oz' as WeightUnit, label: 'Onças (oz)' },
    { value: 'st' as WeightUnit, label: 'Stone (st)' },
    { value: 't' as WeightUnit, label: 'Toneladas (t)' }
  ]

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Conversor de Peso</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Converta entre unidades de peso e massa métricas e imperiais.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Valor</label>
          <input
            type="number"
            step="0.0001"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Digite o peso"
            className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">De</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value as WeightUnit)}
                className="input text-sm py-2 px-3 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              >
                {unitOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Para</label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value as WeightUnit)}
                className="input text-sm py-2 px-3 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              >
                {unitOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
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
                {convert.toFixed(4)} {toUnit}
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
export default WeightConverter
