import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'final' | 'principal' | 'rate' | 'time';

export const CalculatorCompoundInterest = () => {
  const [calcType, setCalcType] = useState<CalcType>('final');
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [compounds, setCompounds] = useState('12');
  const [contribution, setContribution] = useState('0');
  const [contribFreq, setContribFreq] = useState('monthly');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);
    const n = parseInt(compounds);
    const PMT = parseFloat(contribution);
    setError('');

    try {
      let res = 0;
      let label = '';

      const freqMap: Record<string, number> = {
        'daily': 365,
        'weekly': 52,
        'monthly': 12,
        'quarterly': 4,
        'annually': 1,
      };
      const contribN = freqMap[contribFreq] || 12;

      switch (calcType) {
        case 'final':
          if (isNaN(P) || isNaN(r) || isNaN(t) || isNaN(n)) {
            setError('Preencha todos os campos necessários.');
            return;
          }
          // Future Value with regular contributions
          const ratePerPeriod = r / n;
          const totalPeriods = n * t;
          const fvPrincipal = P * Math.pow(1 + ratePerPeriod, totalPeriods);
          let fvContrib = 0;
          if (PMT > 0) {
            const contribRatePerPeriod = r / contribN;
            const contribPeriods = contribN * t;
            fvContrib = PMT * (Math.pow(1 + contribRatePerPeriod, contribPeriods) - 1) / contribRatePerPeriod;
          }
          res = fvPrincipal + fvContrib;
          label = `Valor Final: ${res.toFixed(2)}\nPrincipal: ${P.toFixed(2)}\nJuros: ${(res - P - PMT * contribN * t).toFixed(2)}`;
          if (PMT > 0) {
            label += `\nTotal Aportes: ${(PMT * contribN * t).toFixed(2)}`;
          }
          break;

        case 'principal':
          if (isNaN(res) || isNaN(r) || isNaN(t) || isNaN(n)) {
            setError('Preencha todos os campos necessários.');
            return;
          }
          // This case needs the final amount as input, so we'll use a different approach
          setError('Use "Valor Final" para calcular o principal necessário.');
          return;

        case 'rate':
          if (isNaN(P) || isNaN(res) || isNaN(t) || isNaN(n)) {
            setError('Preencha principal, valor final e tempo.');
            return;
          }
          res = (Math.pow(res / P, 1 / (n * t)) - 1) * n * 100;
          label = `Taxa necessária: ${res.toFixed(4)}% a.a.`;
          break;

        case 'time':
          if (isNaN(P) || isNaN(r) || isNaN(res) || isNaN(n)) {
            setError('Preencha principal, taxa e valor final.');
            return;
          }
          res = Math.log(res / P) / (n * Math.log(1 + r / n));
          label = `Tempo necessário: ${res.toFixed(2)} anos`;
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
    a.download = 'calculadora-juros-compostos.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setPrincipal('');
    setRate('');
    setTime('');
    setCompounds('12');
    setContribution('0');
    setResult('');
    setError('');
  };

  const labels = {
    final: { label1: 'Principal (R$)', label2: 'Taxa (% a.a.)', label3: 'Tempo (anos)', ph1: 'Ex: 1000', ph2: 'Ex: 12', ph3: 'Ex: 10' },
    principal: { label1: 'Valor Final (R$)', label2: 'Taxa (% a.a.)', label3: 'Tempo (anos)', ph1: 'Ex: 3000', ph2: 'Ex: 12', ph3: 'Ex: 10' },
    rate: { label1: 'Principal (R$)', label2: 'Valor Final (R$)', label3: 'Tempo (anos)', ph1: 'Ex: 1000', ph2: 'Ex: 3000', ph3: 'Ex: 10' },
    time: { label1: 'Principal (R$)', label2: 'Taxa (% a.a.)', label3: 'Valor Final (R$)', ph1: 'Ex: 1000', ph2: 'Ex: 12', ph3: 'Ex: 3000' },
  };

  const currentLabels = labels[calcType];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Juros Compostos</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule valor final, principal, taxa ou tempo com juros compostos e aportes regulares.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'final', label: 'Valor Final' },
            { id: 'principal', label: 'Principal' },
            { id: 'rate', label: 'Taxa' },
            { id: 'time', label: 'Tempo' },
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
            <label className="block text-sm font-medium mb-1">{currentLabels.label1}</label>
            <input
              type="number"
              step="0.01"
              value={calcType === 'rate' ? principal : calcType === 'time' ? principal : calcType === 'principal' ? rate : principal}
              onChange={(e) => {
                if (calcType === 'rate' || calcType === 'time') setPrincipal(e.target.value);
                else if (calcType === 'principal') setRate(e.target.value);
                else setPrincipal(e.target.value);
              }}
              placeholder={currentLabels.ph1}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{currentLabels.label2}</label>
            <input
              type="number"
              step="0.01"
              value={calcType === 'final' ? rate : calcType === 'principal' ? time : calcType === 'rate' ? rate : rate}
              onChange={(e) => {
                if (calcType === 'final') setRate(e.target.value);
                else if (calcType === 'principal') setTime(e.target.value);
                else if (calcType === 'rate') setRate(e.target.value);
                else setRate(e.target.value);
              }}
              placeholder={currentLabels.ph2}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{currentLabels.label3}</label>
            <input
              type="number"
              step="0.01"
              value={calcType === 'final' ? time : calcType === 'principal' ? '' : calcType === 'rate' ? time : time}
              onChange={(e) => {
                if (calcType === 'final') setTime(e.target.value);
                else if (calcType === 'rate') setTime(e.target.value);
                else if (calcType === 'time') setTime(e.target.value);
              }}
              placeholder={currentLabels.ph3}
              className="input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Capitalização por ano</label>
            <select value={compounds} onChange={(e) => setCompounds(e.target.value)} className="input">
              <option value="365">Diária (365)</option>
              <option value="52">Semanal (52)</option>
              <option value="12">Mensal (12)</option>
              <option value="4">Trimestral (4)</option>
              <option value="1">Anual (1)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Aporte regular (R$) - opcional</label>
            <input
              type="number"
              step="0.01"
              value={contribution}
              onChange={(e) => setContribution(e.target.value)}
              placeholder="Ex: 100"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Frequência do aporte</label>
            <select value={contribFreq} onChange={(e) => setContribFreq(e.target.value)} className="input">
              <option value="monthly">Mensal</option>
              <option value="weekly">Semanal</option>
              <option value="quarterly">Trimestral</option>
              <option value="annually">Anual</option>
            </select>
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
          <strong>Fórmula:</strong> VF = VP × (1 + i)^n + PMT × [((1 + i)^n - 1) / i]
          <br />Onde: VF = Valor Futuro, VP = Valor Presente, i = taxa por período, n = número de períodos, PMT = aporte regular
        </div>
      </div>
    </div>
  );
};

export default CalculatorCompoundInterest;