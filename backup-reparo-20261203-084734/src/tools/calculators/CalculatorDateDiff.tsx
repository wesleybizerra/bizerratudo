import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type UnitType = 'days' | 'weeks' | 'months' | 'years' | 'all';

export const CalculatorDateDiff = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [includeEnd, setIncludeEnd] = useState(true);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    if (!startDate || !endDate) {
      setError('Selecione ambas as datas.');
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    setError('');

    if (start > end) {
      setError('Data inicial não pode ser posterior à data final.');
      return;
    }

    try {
      const diffTime = Math.abs(end.getTime() - start.getTime());
      let totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      if (includeEnd) totalDays++;

      const totalWeeks = Math.floor(totalDays / 7);
      const remainingDays = totalDays % 7;

      // Calculate months and years
      let years = end.getFullYear() - start.getFullYear();
      let months = end.getMonth() - start.getMonth();
      let days = end.getDate() - start.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      const totalMonths = years * 12 + months;
      const totalHours = totalDays * 24;
      const totalMinutes = totalHours * 60;
      const totalSeconds = totalMinutes * 60;

      // Business days (Mon-Fri)
      let businessDays = 0;
      const current = new Date(start);
      while (current <= end) {
        const day = current.getDay();
        if (day !== 0 && day !== 6) businessDays++;
        current.setDate(current.getDate() + 1);
      }

      const output = `Diferença total: ${totalDays} dia(s)
${years > 0 ? `${years} ano(s) ` : ''}${months > 0 ? `${months} mês(es) ` : ''}${days} dia(s)
Total de semanas: ${totalWeeks} semana(s) e ${remainingDays} dia(s)
Total de meses: ${totalMonths} mês(es)
Dias úteis (seg-sex): ${businessDays}
Total de horas: ${totalHours.toLocaleString()}
Total de minutos: ${totalMinutes.toLocaleString()}
Total de segundos: ${totalSeconds.toLocaleString()}`;

      setResult(output);
      setCopied(false);
    } catch (err) {
      console.error(err);
      setError('Erro no cálculo.');
      setResult('');
    }
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResult = () => {
    if (!result) return;
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'calculadora-diferenca-datas.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setStartDate('');
    setEndDate('');
    setIncludeEnd(true);
    setResult('');
    setError('');
  };

  // Set default end date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Diferença entre Datas</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule a diferença entre duas datas em dias, semanas, meses, anos e dias úteis.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Data inicial</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              max={endDate || today}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Data final</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
              max={today}
              className="input"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="include-end"
            checked={includeEnd}
            onChange={(e) => setIncludeEnd(e.target.checked)}
            className="w-4 h-4 text-primary-500 border-gray-300 rounded"
          />
          <label htmlFor="include-end" className="text-sm text-gray-700 dark:text-gray-300">
            Incluir a data final no cálculo (adiciona 1 dia)
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular Diferença
          </button>
          <button
            onClick={clearAll}
            className="btn-outline"
          >
            <X className="mr-2" size={16} />
            Limpar
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-100 text-red-800 rounded text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <div className="relative">
              <textarea
                value={result}
                readOnly
                rows={10}
                className="input text-lg font-mono pr-12"
              />
              <button
                onClick={copyResult}
                className="absolute right-3 top-3 text-gray-500 hover:text-primary-500"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span className="sr-only">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    <span className="sr-only">Copiar resultado</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={downloadResult}
                className="btn-outline"
              >
                <Download className="mr-2" size={16} />
                Baixar .txt
              </button>
            </div>
          </div>
        )}

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
          <strong>Exemplos de uso:</strong> Cálculo de prazos processuais, vencimento de contratos,
          idade gestacional, dias de trabalho, tempo de serviço, prazo de garantia.
        </div>
      </div>
    </div>
  );
};

export default CalculatorDateDiff;