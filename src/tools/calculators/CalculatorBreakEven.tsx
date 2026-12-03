import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'units' | 'revenue' | 'price' | 'cost';

export const CalculatorBreakEven = () => {
  const [calcType, setCalcType] = useState<CalcType>('units');
  const [fixedCost, setFixedCost] = useState('');
  const [variableCost, setVariableCost] = useState('');
  const [price, setPrice] = useState('');
  const [units, setUnits] = useState('');
  const [targetProfit, setTargetProfit] = useState('0');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const FC = parseFloat(fixedCost);
    const VC = parseFloat(variableCost);
    const P = parseFloat(price);
    const Q = parseFloat(units);
    const TP = parseFloat(targetProfit) || 0;
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'units':
          if (isNaN(FC) || isNaN(VC) || isNaN(P) || FC < 0 || VC < 0 || P <= 0) {
            setError('Preencha custo fixo, custo variável e preço válidos.');
            return;
          }
          if (P <= VC) { setError('Preço deve ser maior que o custo variável.'); return; }
          const contribMargin = P - VC;
          res = (FC + TP) / contribMargin;
          const breakEvenUnits = FC / contribMargin;
          const marginRatio = contribMargin / P;
          label = `Ponto de equilíbrio: ${Math.ceil(breakEvenUnits)} unidades
Para lucro de R$ ${TP.toFixed(2)}: ${Math.ceil(res)} unidades
Margem de contribuição: R$ ${contribMargin.toFixed(2)} por unidade (${(marginRatio * 100).toFixed(1)}%)
Custo fixo total: R$ ${FC.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Custo variável: R$ ${VC.toFixed(2)}/unidade
Preço de venda: R$ ${P.toFixed(2)}/unidade`;
          break;

        case 'revenue':
          if (isNaN(FC) || isNaN(VC) || isNaN(P) || FC < 0 || VC < 0 || P <= 0) {
            setError('Preencha custo fixo, custo variável e preço válidos.');
            return;
          }
          if (P <= VC) { setError('Preço deve ser maior que o custo variável.'); return; }
          const margin = P - VC;
          const marginRatio2 = margin / P;
          res = (FC + TP) / marginRatio2;
          const breakEvenRev = FC / marginRatio2;
          label = `Receita de equilíbrio: R$ ${breakEvenRev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Para lucro de R$ ${TP.toFixed(2)}: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Margem de contribuição %: ${(marginRatio2 * 100).toFixed(1)}%`;
          break;

        case 'price':
          if (isNaN(FC) || isNaN(VC) || isNaN(Q) || FC < 0 || VC < 0 || Q <= 0) {
            setError('Preencha custo fixo, custo variável e quantidade válidos.');
            return;
          }
          res = (FC + VC * Q + TP) / Q;
          label = `Preço mínimo: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Custo fixo: R$ ${FC.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Custo variável total: R$ ${(VC * Q).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
${TP > 0 ? `Lucro desejado: R$ ${TP.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : ''}
Quantidade: ${Q} unidades
Custo total por unidade: R$ ${(FC/Q + VC).toFixed(2)}`;
          break;

        case 'cost':
          if (isNaN(FC) || isNaN(P) || isNaN(Q) || FC < 0 || P <= 0 || Q <= 0) {
            setError('Preencha custo fixo, preço e quantidade válidos.');
            return;
          }
          res = (P * Q - FC - TP) / Q;
          if (res < 0) { setError('Impossível: preço muito baixo para cobrir custos.'); return; }
          label = `Custo variável máximo: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Preço: R$ ${P.toFixed(2)}
Quantidade: ${Q} unidades
Custo fixo: R$ ${FC.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
${TP > 0 ? `Lucro desejado: R$ ${TP.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : ''}
Margem de contribuição: R$ ${(P - res).toFixed(2)}`;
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
    a.download = 'calculadora-ponto-equilibrio.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setFixedCost('');
    setVariableCost('');
    setPrice('');
    setUnits('');
    setTargetProfit('0');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Ponto de Equilíbrio (Break-Even)</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule quantidade de equilíbrio, receita necessária, preço mínimo ou custo máximo.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'units', label: 'Quantidade (unidades)' },
            { id: 'revenue', label: 'Receita (R$)' },
            { id: 'price', label: 'Preço Mínimo' },
            { id: 'cost', label: 'Custo Variável Máx.' },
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
            <label className="block text-sm font-medium mb-1">Custo Fixo Total (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={fixedCost}
              onChange={(e) => setFixedCost(e.target.value)}
              placeholder="Ex: 50000"
              className="input"
            />
          </div>
          {(calcType !== 'cost') && (
            <div>
              <label className="block text-sm font-medium mb-1">Custo Variável por Unidade (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={variableCost}
                onChange={(e) => setVariableCost(e.target.value)}
                placeholder="Ex: 25"
                className="input"
              />
            </div>
          )}
          {(calcType !== 'price') && (
            <div>
              <label className="block text-sm font-medium mb-1">Preço de Venda por Unidade (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Ex: 50"
                className="input"
              />
            </div>
          )}
          {calcType === 'price' && (
            <div>
              <label className="block text-sm font-medium mb-1">Quantidade Prevista (unidades)</label>
              <input
                type="number"
                step="1"
                min="1"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                placeholder="Ex: 2000"
                className="input"
              />
            </div>
          )}
          {calcType === 'cost' && (
            <div>
              <label className="block text-sm font-medium mb-1">Quantidade (unidades)</label>
              <input
                type="number"
                step="1"
                min="1"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                placeholder="Ex: 2000"
                className="input"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1">Lucro Desejado (R$) - opcional</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={targetProfit}
              onChange={(e) => setTargetProfit(e.target.value)}
              placeholder="Ex: 10000"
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
          <strong>Fórmulas:</strong><br />
          Ponto de equilíbrio (unidades) = Custo Fixo / (Preço - Custo Variável)<br />
          Ponto de equilíbrio (receita) = Custo Fixo / (1 - Custo Variável/Preço)<br />
          Margem de Contribuição = Preço - Custo Variável<br />
          Lucro = (Preço - Custo Variável) × Quantidade - Custo Fixo
        </div>
      </div>
    </div>
  );
};

export default CalculatorBreakEven;