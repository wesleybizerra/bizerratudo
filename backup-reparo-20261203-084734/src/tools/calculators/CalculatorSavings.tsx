import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'future' | 'payment' | 'rate' | 'time';

export const CalculatorSavings = () => {
  const [calcType, setCalcType] = useState<CalcType>('future');
  const [initial, setInitial] = useState('');
  const [monthly, setMonthly] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [target, setTarget] = useState('');
  const [compoundFreq, setCompoundFreq] = useState('12');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const P = parseFloat(initial) || 0;
    const PMT = parseFloat(monthly) || 0;
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = parseInt(compoundFreq);
    const FV = parseFloat(target);
    setError('');

    try {
      let res = 0;
      let label = '';

      const ratePerPeriod = r / n;

      switch (calcType) {
        case 'future':
          if (isNaN(t) || t <= 0) { setError('Informe o tempo em anos.'); return; }
          const totalPeriods = n * t;
          const fvInitial = P * Math.pow(1 + ratePerPeriod, totalPeriods);
          let fvMonthly = 0;
          if (PMT > 0) {
            if (ratePerPeriod > 0) {
              fvMonthly = PMT * (Math.pow(1 + ratePerPeriod, totalPeriods) - 1) / ratePerPeriod;
            } else {
              fvMonthly = PMT * totalPeriods;
            }
          }
          res = fvInitial + fvMonthly;
          const totalContributed = P + PMT * n * t;
          const totalInterest = res - totalContributed;
          label = `Valor futuro: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Total aportado: R$ ${totalContributed.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Juros ganhos: R$ ${totalInterest.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Inicial: R$ ${P.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Mensal: R$ ${PMT.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Tempo: ${t} anos (${totalPeriods} períodos)`;
          break;

        case 'payment':
          if (isNaN(FV) || isNaN(r) || isNaN(t) || FV <= 0 || t <= 0) {
            setError('Preencha valor alvo, taxa e tempo.');
            return;
          }
          const periods = n * t;
          if (ratePerPeriod > 0) {
            res = (FV - P * Math.pow(1 + ratePerPeriod, periods)) * ratePerPeriod / (Math.pow(1 + ratePerPeriod, periods) - 1);
          } else {
            res = (FV - P) / periods;
          }
          if (res < 0) { setError('Valor inicial já excede a meta.'); return; }
          label = `Aporte mensal necessário: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Meta: R$ ${FV.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Inicial: R$ ${P.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Taxa: ${r * 100}% a.a.
Tempo: ${t} anos`;
          break;

        case 'rate':
          if (isNaN(P) || isNaN(PMT) || isNaN(FV) || isNaN(t) || t <= 0) {
            setError('Preencha inicial, aporte, meta e tempo.');
            return;
          }
          // Solve for rate using approximation
          let guess = 0.05;
          for (let i = 0; i < 100; i++) {
            const periods = n * t;
            const rp = guess / n;
            const fvInit = P * Math.pow(1 + rp, periods);
            const fvPmt = PMT > 0 ? PMT * (Math.pow(1 + rp, periods) - 1) / rp : 0;
            const f = fvInit + fvPmt - FV;
            const df = P * periods * Math.pow(1 + rp, periods - 1) / n + PMT * (periods * Math.pow(1 + rp, periods - 1) * (1 + rp) - (Math.pow(1 + rp, periods) - 1) / rp) / n;
            const newGuess = guess - f / df;
            if (Math.abs(newGuess - guess) < 0.000001) { guess = newGuess; break; }
            guess = newGuess;
          }
          res = guess * 100;
          label = `Taxa necessária: ${res.toFixed(2)}% a.a.`;
          break;

        case 'time':
          if (isNaN(P) || isNaN(PMT) || isNaN(r) || isNaN(FV) || FV <= 0) {
            setError('Preencha inicial, aporte, taxa e meta.');
            return;
          }
          if (PMT <= 0 && P >= FV) { res = 0; }
          else if (PMT <= 0) {
            if (r <= 0) { setError('Sem aporte e sem juros, meta nunca será atingida.'); return; }
            res = Math.log(FV / P) / (n * Math.log(1 + r / n));
          } else {
            // With monthly contributions
            const rp = r / n;
            const numerator = Math.log(1 + (FV * rp - P * rp) / PMT);
            const denominator = Math.log(1 + rp);
            if (numerator <= 0) { setError('Meta já atingida ou parâmetros inválidos.'); return; }
            res = numerator / denominator / n;
          }
          label = `Tempo necessário: ${res.toFixed(1)} anos (${(res * 12).toFixed(1)} meses)`;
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
    a.download = 'calculadora-poupanca.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setInitial('');
    setMonthly('');
    setRate('');
    setYears('');
    setTarget('');
    setCompoundFreq('12');
    setResult('');
    setError('');
  };

  const labels = {
    future: { fields: ['initial', 'monthly', 'rate', 'years'] },
    payment: { fields: ['initial', 'rate', 'years', 'target'] },
    rate: { fields: ['initial', 'monthly', 'years', 'target'] },
    time: { fields: ['initial', 'monthly', 'rate', 'target'] },
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Poupança/Investimentos</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule valor futuro, aporte necessário, taxa ou tempo para atingir sua meta financeira.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'future', label: 'Valor Futuro' },
            { id: 'payment', label: 'Aporte Necessário' },
            { id: 'rate', label: 'Taxa Necessária' },
            { id: 'time', label: 'Tempo Necessário' },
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {labels[calcType].fields.includes('initial') && (
            <div>
              <label className="block text-sm font-medium mb-1">Valor inicial (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={initial}
                onChange={(e) => setInitial(e.target.value)}
                placeholder="Ex: 10000"
                className="input"
              />
            </div>
          )}
          {labels[calcType].fields.includes('monthly') && (
            <div>
              <label className="block text-sm font-medium mb-1">Aporte mensal (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={monthly}
                onChange={(e) => setMonthly(e.target.value)}
                placeholder="Ex: 500"
                className="input"
              />
            </div>
          )}
          {labels[calcType].fields.includes('rate') && (
            <div>
              <label className="block text-sm font-medium mb-1">Taxa de retorno (% a.a.)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="50"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                placeholder="Ex: 12"
                className="input"
              />
            </div>
          )}
          {labels[calcType].fields.includes('years') && (
            <div>
              <label className="block text-sm font-medium mb-1">Tempo (anos)</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="50"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                placeholder="Ex: 10"
                className="input"
              />
            </div>
          )}
          {labels[calcType].fields.includes('target') && (
            <div>
              <label className="block text-sm font-medium mb-1">Meta/Valor alvo (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="Ex: 100000"
                className="input"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1">Capitalização por ano</label>
            <select value={compoundFreq} onChange={(e) => setCompoundFreq(e.target.value)} className="input">
              <option value="365">Diária (365)</option>
              <option value="12">Mensal (12)</option>
              <option value="4">Trimestral (4)</option>
              <option value="2">Semestral (2)</option>
              <option value="1">Anual (1)</option>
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
                rows={8}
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
          <br />VF = Valor Futuro, VP = Valor Presente, i = taxa por período, n = nº períodos, PMT = aporte regular
        </div>
      </div>
    </div>
  );
};

export default CalculatorSavings;