import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'percentage' | 'increase' | 'decrease' | 'original' | 'difference';

export const CalculatorPercentage = () => {
  const [calcType, setCalcType] = useState<CalcType>('percentage');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const v1 = parseFloat(value1);
    const v2 = parseFloat(value2);
    setError('');

    if (isNaN(v1) || (calcType !== 'percentage' && isNaN(v2))) {
      setError('Preencha todos os campos necessários com números válidos.');
      return;
    }

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'percentage':
          // X% de Y
          res = (v1 / 100) * v2;
          label = `${v1}% de ${v2} = ${res}`;
          break;
        case 'increase':
          // Aumento percentual: (novo - original) / original * 100
          if (v1 === 0) { setError('Valor original não pode ser zero.'); return; }
          res = ((v2 - v1) / v1) * 100;
          label = `Aumento de ${v1} para ${v2} = ${res.toFixed(2)}%`;
          break;
        case 'decrease':
          // Redução percentual: (original - novo) / original * 100
          if (v1 === 0) { setError('Valor original não pode ser zero.'); return; }
          res = ((v1 - v2) / v1) * 100;
          label = `Redução de ${v1} para ${v2} = ${res.toFixed(2)}%`;
          break;
        case 'original':
          // Valor original a partir de porcentagem: Y / (X/100)
          if (v1 === 0) { setError('Porcentagem não pode ser zero.'); return; }
          res = v2 / (v1 / 100);
          label = `Se ${v2} é ${v1}%, o valor original = ${res}`;
          break;
        case 'difference':
          // Diferença percentual entre dois valores
          const avg = (v1 + v2) / 2;
          if (avg === 0) { setError('Média não pode ser zero.'); return; }
          res = (Math.abs(v1 - v2) / avg) * 100;
          label = `Diferença % entre ${v1} e ${v2} = ${res.toFixed(2)}%`;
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
    a.download = 'calculo-porcentagem.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setValue1('');
    setValue2('');
    setResult('');
    setError('');
  };

  const labels = {
    percentage: { label1: 'Porcentagem (%)', label2: 'Valor total', placeholder1: 'Ex: 10', placeholder2: 'Ex: 200' },
    increase: { label1: 'Valor original', label2: 'Valor novo', placeholder1: 'Ex: 100', placeholder2: 'Ex: 120' },
    decrease: { label1: 'Valor original', label2: 'Valor novo', placeholder1: 'Ex: 120', placeholder2: 'Ex: 100' },
    original: { label1: 'Porcentagem (%)', label2: 'Valor parcial', placeholder1: 'Ex: 20', placeholder2: 'Ex: 40' },
    difference: { label1: 'Primeiro valor', label2: 'Segundo valor', placeholder1: 'Ex: 100', placeholder2: 'Ex: 120' },
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Porcentagem</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule porcentagens, aumentos, reduções, valor original e diferença percentual.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'percentage', label: 'X% de Y' },
            { id: 'increase', label: 'Aumento %' },
            { id: 'decrease', label: 'Redução %' },
            { id: 'original', label: 'Valor original' },
            { id: 'difference', label: 'Diferença %' },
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">{labels[calcType].label1}</label>
            <input
              type="number"
              step="any"
              value={value1}
              onChange={(e) => setValue1(e.target.value)}
              placeholder={labels[calcType].placeholder1}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{labels[calcType].label2}</label>
            <input
              type="number"
              step="any"
              value={value2}
              onChange={(e) => setValue2(e.target.value)}
              placeholder={labels[calcType].placeholder2}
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
                rows={3}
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
      </div>
    </div>
  );
};

export default CalculatorPercentage;