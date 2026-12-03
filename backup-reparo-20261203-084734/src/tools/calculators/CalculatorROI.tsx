import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'roi' | 'gain' | 'cost' | 'annualized';

export const CalculatorROI = () => {
  const [calcType, setCalcType] = useState<CalcType>('roi');
  const [investment, setInvestment] = useState('');
  const [gain, setGain] = useState('');
  const [cost, setCost] = useState('');
  const [roi, setRoi] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const inv = parseFloat(investment);
    const g = parseFloat(gain);
    const c = parseFloat(cost);
    const r = parseFloat(roi) / 100;
    const y = parseFloat(years);
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'roi':
          if (isNaN(inv) || isNaN(g) || inv <= 0) {
            setError('Preencha investimento e ganho válidos (investimento > 0).');
            return;
          }
          const netGain = g - (c || 0);
          res = (netGain / inv) * 100;
          label = `ROI: ${res.toFixed(2)}%
Investimento: R$ ${inv.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Ganho bruto: R$ ${g.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
${c ? `Custos: R$ ${c.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : ''}
Ganho líquido: R$ ${netGain.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
          break;

        case 'gain':
          if (isNaN(inv) || isNaN(r) || inv <= 0) {
            setError('Preencha investimento e ROI válidos.');
            return;
          }
          res = inv * r + (c || 0);
          const netGain2 = res - (c || 0);
          label = `Ganho bruto necessário: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Investimento: R$ ${inv.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
ROI desejado: ${(r * 100).toFixed(2)}%
${c ? `Custos: R$ ${c.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : ''}
Ganho líquido: R$ ${netGain2.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
          break;

        case 'cost':
          if (isNaN(inv) || isNaN(g) || isNaN(r) || inv <= 0) {
            setError('Preencha investimento, ganho e ROI válidos.');
            return;
          }
          res = g - inv * r;
          label = `Custo máximo permitido: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Investimento: R$ ${inv.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Ganho bruto: R$ ${g.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
ROI desejado: ${(r * 100).toFixed(2)}%`;
          break;

        case 'annualized':
          if (isNaN(inv) || isNaN(g) || isNaN(y) || inv <= 0 || y <= 0) {
            setError('Preencha investimento, ganho e anos válidos.');
            return;
          }
          const totalRoi = (g - inv) / inv;
          res = (Math.pow(1 + totalRoi, 1 / y) - 1) * 100;
          label = `ROI Total: ${(totalRoi * 100).toFixed(2)}%
ROI Anualizado: ${res.toFixed(2)}% a.a.
Investimento: R$ ${inv.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Ganho total: R$ ${g.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Período: ${y} anos`;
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
    a.download = 'calculadora-roi.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setInvestment('');
    setGain('');
    setCost('');
    setRoi('');
    setYears('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de ROI (Retorno sobre Investimento)</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule ROI, ganho necessário, custo máximo ou ROI anualizado.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'roi', label: 'ROI %' },
            { id: 'gain', label: 'Ganho Necessário' },
            { id: 'cost', label: 'Custo Máximo' },
            { id: 'annualized', label: 'ROI Anualizado' },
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
            <label className="block text-sm font-medium mb-1">Investimento (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={investment}
              onChange={(e) => setInvestment(e.target.value)}
              placeholder="Ex: 10000"
              className="input"
            />
          </div>
          {(calcType === 'roi' || calcType === 'cost' || calcType === 'annualized') && (
            <div>
              <label className="block text-sm font-medium mb-1">Ganho/Receita (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={gain}
                onChange={(e) => setGain(e.target.value)}
                placeholder="Ex: 15000"
                className="input"
              />
            </div>
          )}
          {(calcType === 'roi' || calcType === 'gain') && (
            <div>
              <label className="block text-sm font-medium mb-1">Custos/Despesas (R$) - opcional</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                placeholder="Ex: 500"
                className="input"
              />
            </div>
          )}
          {(calcType === 'gain' || calcType === 'cost') && (
            <div>
              <label className="block text-sm font-medium mb-1">ROI desejado (%)</label>
              <input
                type="number"
                step="0.1"
                min="-100"
                max="1000"
                value={roi}
                onChange={(e) => setRoi(e.target.value)}
                placeholder="Ex: 20"
                className="input"
              />
            </div>
          )}
          {calcType === 'annualized' && (
            <div>
              <label className="block text-sm font-medium mb-1">Período (anos)</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="50"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                placeholder="Ex: 3"
                className="input"
              />
            </div>
          )}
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
                rows={7}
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
          <strong>Fórmulas:</strong><br />
          ROI = (Ganho Líquido / Investimento) × 100<br />
          ROI Anualizado = (1 + ROI Total)^(1/anos) - 1<br />
          Ganho Líquido = Receita - Custos - Investimento
        </div>
      </div>
    </div>
  );
};

export default CalculatorROI;