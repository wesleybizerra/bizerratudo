import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

export const CalculatorTip = () => {
  const [bill, setBill] = useState('');
  const [tipPercent, setTipPercent] = useState('10');
  const [people, setPeople] = useState('1');
  const [customTip, setCustomTip] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const billAmount = parseFloat(bill);
    const tip = customTip ? parseFloat(customTip) : parseFloat(tipPercent);
    const numPeople = parseInt(people);
    setError('');

    if (isNaN(billAmount) || billAmount < 0) {
      setError('Informe o valor da conta.');
      return;
    }
    if (isNaN(tip) || tip < 0) {
      setError('Informe uma porcentagem de gorjeta válida.');
      return;
    }
    if (isNaN(numPeople) || numPeople < 1) {
      setError('Número de pessoas deve ser pelo menos 1.');
      return;
    }

    try {
      const tipAmount = billAmount * tip / 100;
      const total = billAmount + tipAmount;
      const perPerson = total / numPeople;
      const tipPerPerson = tipAmount / numPeople;

      const output = `Valor da conta: R$ ${billAmount.toFixed(2)}
Gorjeta (${tip}%): R$ ${tipAmount.toFixed(2)}
Total: R$ ${total.toFixed(2)}
${numPeople > 1 ? `Por pessoa: R$ ${perPerson.toFixed(2)} (Gorjeta por pessoa: R$ ${tipPerPerson.toFixed(2)})` : ''}`;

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
    a.download = 'calculadora-gorjeta.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setBill('');
    setTipPercent('10');
    setPeople('1');
    setCustomTip('');
    setResult('');
    setError('');
  };

  const quickTips = [5, 10, 15, 18, 20, 25];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Gorjeta</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule gorjetas e divida a conta entre várias pessoas.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Valor da conta (R$)</label>
          <input
            type="number"
            step="0.01"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            placeholder="Ex: 150.00"
            className="input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Porcentagem da gorjeta</label>
          <div className="flex flex-wrap gap-2">
            {quickTips.map(t => (
              <button
                key={t}
                type="button"
                onClick={() => { setTipPercent(t.toString()); setCustomTip(''); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  tipPercent === t.toString() && !customTip
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {t}%
              </button>
            ))}
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.1"
                value={customTip}
                onChange={(e) => { setCustomTip(e.target.value); setTipPercent(''); }}
                placeholder="Personalizado %"
                className="input w-32"
              />
              <span className="text-gray-500">%</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Número de pessoas</label>
          <input
            type="number"
            step="1"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            placeholder="Ex: 4"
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
          <strong>Dicas:</strong> No Brasil, 10% é o padrão para restaurantes. Para serviços excepcionais, 15-20%.
          Para entrega, R$ 5-10 ou 10% do valor do pedido.
        </div>
      </div>
    </div>
  );
};

export default CalculatorTip;