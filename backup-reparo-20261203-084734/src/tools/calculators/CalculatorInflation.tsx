import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'future' | 'past' | 'rate' | 'purchasing';

export const CalculatorInflation = () => {
  const [calcType, setCalcType] = useState<CalcType>('future');
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('4.5');
  const [years, setYears] = useState('');
  const [startYear, setStartYear] = useState('');
  const [endYear, setEndYear] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const amt = parseFloat(amount);
    const r = parseFloat(rate) / 100;
    const y = parseFloat(years);
    const sy = parseInt(startYear);
    const ey = parseInt(endYear);
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'future':
          if (isNaN(amt) || isNaN(r) || isNaN(y) || amt < 0 || y < 0) {
            setError('Preencha valor, taxa e anos válidos.');
            return;
          }
          res = amt * Math.pow(1 + r, y);
          label = `Valor futuro: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Valor atual: R$ ${amt.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Taxa de inflação: ${(r * 100).toFixed(2)}% a.a.
Período: ${y} anos
Perda de poder de compra: ${((1 - amt/res) * 100).toFixed(1)}%`;
          break;

        case 'past':
          if (isNaN(amt) || isNaN(r) || isNaN(y) || amt < 0 || y < 0) {
            setError('Preencha valor, taxa e anos válidos.');
            return;
          }
          res = amt / Math.pow(1 + r, y);
          label = `Valor no passado: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Valor atual: R$ ${amt.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Taxa de inflação: ${(r * 100).toFixed(2)}% a.a.
Período: ${y} anos
O que custava R$ ${res.toFixed(2)} custa hoje R$ ${amt.toFixed(2)}`;
          break;

        case 'rate':
          if (isNaN(amt) || isNaN(res) || isNaN(y) || amt <= 0 || res <= 0 || y <= 0) {
            setError('Preencha valor inicial, final e anos.');
            return;
          }
          // This needs past value as input - using amount as past, need future value
          setError('Use "Valor Futuro" ou "Valor Passado" para calcular a taxa.');
          return;

        case 'purchasing':
          if (isNaN(amt) || isNaN(r) || isNaN(y) || amt <= 0 || y < 0) {
            setError('Preencha valor, taxa e anos.');
            return;
          }
          res = amt / Math.pow(1 + r, y);
          label = `Poder de compra de R$ ${amt.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} hoje:
Equivale a R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} em ${y} ano(s)
Com inflação de ${(r * 100).toFixed(2)}% a.a.
Ou seja, seu dinheiro vale ${((res/amt) * 100).toFixed(1)}% do valor atual`;
          break;
      }

      setResult(label);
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
    a.download = 'calculadora-inflacao.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setAmount('');
    setRate('4.5');
    setYears('');
    setStartYear('');
    setEndYear('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Inflação</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule o impacto da inflação no poder de compra ao longo do tempo.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'future', label: 'Valor Futuro' },
            { id: 'past', label: 'Valor Passado' },
            { id: 'purchasing', label: 'Poder de Compra' },
          ].map(type => (
            <button
              key={type.id}
              onClick={() => { setCalcType(type.id as CalcType); clearAll(); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                calcType === type.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Valor (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ex: 1000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Taxa de inflação (% a.a.)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="100"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Ex: 4.5"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Anos</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="100"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="Ex: 10"
              className="input"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular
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
                rows={6}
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
          <strong>Fórmula:</strong> VF = VP × (1 + i)^n
          <br />Onde VF = Valor Futuro, VP = Valor Presente, i = taxa de inflação, n = número de anos
          <br /><strong>IPCA histórico (Brasil):</strong> ~3-6% a.a. (média ~4.5%)
        </div>
      </div>
    </div>
  );
};

export default CalculatorInflation;