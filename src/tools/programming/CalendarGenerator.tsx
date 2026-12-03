import React from 'react'
import { useState } from 'react'

export const CalendarGenerator = () => {
  const [year, setYear] = useState(new Date().getFullYear())
  const [month, setMonth] = useState(1)
  const [format, setFormat] = useState('text')
  const [result, setResult] = useState('')

  const generateCalendar = () => {
    setResult('')
    // In a real implementation, this would generate a calendar for the selected month/year
    setResult(`Calendário gerado para ${setMonth}/${setYear} (${format})`)
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Gerador de Calendários</h3>
      <div className="space-y-4">
        <div className="flex">
          <div className="w-1/3">
            <label className="block text-sm font-medium mb-1">Ano</label>
            <input
              type="number"
              value={year}
              onChange={(e) => {
                const y = Math.max(1900, Math.min(new Date().getFullYear() + 100, Number(e.target.value)))
                setYear(y)
              }}
              className="input w-full"
              min={1900}
              max={new Date().getFullYear() + 100}
            />
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium mb-1">Mês</label>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="input w-full"
            >
              <option value={1}>Janeiro</option>
              <option value={2}>Fevereiro</option>
              <option value={3}>Março</option>
              <option value={4}>Abril</option>
              <option value={5}>Maio</option>
              <option value={6}>Maio</option>
              <option value={7}>Julho</option>
              <option value={8}>Agosto</option>
              <option value={9}>Setembro</option>
              <option value={10}>Outubro</option>
              <option value={11}>Novembro</option>
              <option value={12}>Dezembro</option>
            </select>
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium mb-1">Formato</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="input w-full"
            >
              <option value="text">Texto</option>
              <option value="markdown">Markdown</option>
              <option value="html">HTML</option>
            </select>
          </div>
        </div>

        <button
          onClick={generateCalendar}
          className="btn-primary w-full"
        >
          Gerar Calendário
        </button>

        {result && (
          <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-900 rounded">
            <div className="flex items-center justify-between">
              <span className="text-sm">Resultado:</span>
              <span className="font-mono">{result}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CalendarGenerator