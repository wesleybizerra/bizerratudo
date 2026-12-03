import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'final' | 'original' | 'discount' | 'percent';

export const CalculatorDiscount = () => {
  const [calcType, setCalcType] = useState<CalcType>('final');
  const [original, setOriginal] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState('');
  const [tax, setTax] = useState('0');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const orig = parseFloat(original);
    const disc = parseFloat(discount);
    const final = parseFloat(finalPrice);
    const taxRate = parseFloat(tax) / 100;
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'final':
          if (isNaN(orig) || isNaN(disc) || orig < 0 || disc < 0 || disc > 100) {
            setError('Preencha preço original e desconto válidos (0-100%).');
            return;
          }
          res = orig * (1 - disc / 100);
          const withTax = res * (1 + taxRate);
          label = `Preço com desconto: R$ ${res.toFixed(2)}\nDesconto: R$ ${(orig - res).toFixed(2)} (${disc}%)\n${taxRate > 0 ? `Com imposto (${taxRate * 100}%): R$ ${withTax.toFixed(2)}` : ''}`;
          break;

        case 'original':
          if (isNaN(final) || isNaN(disc) || final < 0 || disc < 0 || disc >= 100) {
            setError('Preencha preço final e desconto válidos (0-100%).');
            return;
          }
          res = final / (1 - disc / 100);
          label = `Preço original: R$ ${res.toFixed(2)}\nDesconto aplicado: R$ ${(res - final).toFixed(2)} (${disc}%)`;
          break;

        case 'discount':
          if (isNaN(orig) || isNaN(final) || orig <= 0 || final < 0 || final > orig) {
            setError('Preencha preço original e final válidos (final ≤ original).');
            return;
          }
          res = ((orig - final) / orig) * 100;
          label = `Desconto: ${res.toFixed(2)}%\nValor do desconto: R$ ${(orig - final).toFixed(2)}`;
          break;

        case 'percent':
          if (isNaN(orig) || isNaN(disc) || orig < 0) {
            setError('Preencha preço original e porcentagem válidos.');
            return;
          }
          res = orig * (1 + disc / 100);
          label = `Preço com acréscimo: R$ ${res.toFixed(2)}\nAcréscimo: R$ ${(res - orig).toFixed(2)} (${disc}%)`;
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
    a.download = 'calculadora-desconto.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setOriginal('');
    setDiscount('');
    setFinalPrice('');
    setTax('0');
    setResult('');
    setError('');
  };

  const labels = {
    final: { fields: ['original', 'discount'] },
    original: { fields: ['finalPrice', 'discount'] },
    discount: { fields: ['original', 'finalPrice'] },
    percent: { fields: ['original', 'discount'] },
  };

  const fieldLabels = {
    original: 'Preço original (R$)',
    discount: calcType === 'percent' ? 'Acréscimo (%)' : 'Desconto (%)',
    finalPrice: 'Preço final (R$)',
  };

  const fieldPlaceholders = {
    original: 'Ex: 100.00',
    discount: 'Ex: 20',
    finalPrice: 'Ex: 80.00',
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Desconto/Acréscimo</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule preço final, original, desconto ou acréscimo percentual.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'final', label: 'Preço Final' },
            { id: 'original', label: 'Preço Original' },
            { id: 'discount', label: '% Desconto' },
            { id: 'percent', label: '% Acréscimo' },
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
          {labels[calcType].fields.map(field => (
            <div key={field}>
              <label className="block text-sm font-medium mb-1">{fieldLabels[field]}</label>
              <input
                type="number"
                step="0.01"
                value={field === 'original' ? original : field === 'discount' ? discount : finalPrice}
                onChange={(e) => {
                  if (field === 'original') setOriginal(e.target.value);
                  else if (field === 'discount') setDiscount(e.target.value);
                  else setFinalPrice(e.target.value);
                }}
                placeholder={fieldPlaceholders[field]}
                className="input"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Imposto/taxa adicional (%) - opcional</label>
          <input
            type="number"
            step="0.01"
            value={tax}
            onChange={(e) => setTax(e.target.value)}
            placeholder="Ex: 5"
            className="input"
          />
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
                rows={5}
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
          Preço final = Original × (1 - Desconto/100)<br />
          Preço original = Final / (1 - Desconto/100)<br />
          % Desconto = (Original - Final) / Original × 100
        </div>
      </div>
    </div>
  );
};

export default CalculatorDiscount;