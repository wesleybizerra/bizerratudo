import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'sin' | 'cos' | 'tan' | 'asin' | 'acos' | 'atan' | 'log' | 'ln' | 'sqrt' | 'pow' | 'factorial' | 'pi' | 'e';

export const CalculatorScientific = () => {
  const [calcType, setCalcType] = useState<CalcType>('sin');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const v1 = parseFloat(value1);
    const v2 = parseFloat(value2);
    setError('');

    if (isNaN(v1) && calcType !== 'pi' && calcType !== 'e') {
      setError('Preencha o valor necessário com um número válido.');
      return;
    }

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'sin':
          res = Math.sin(v1 * Math.PI / 180);
          label = `sen(${v1}°) = ${res.toFixed(6)}`;
          break;
        case 'cos':
          res = Math.cos(v1 * Math.PI / 180);
          label = `cos(${v1}°) = ${res.toFixed(6)}`;
          break;
        case 'tan':
          res = Math.tan(v1 * Math.PI / 180);
          label = `tan(${v1}°) = ${res.toFixed(6)}`;
          break;
        case 'asin':
          if (v1 < -1 || v1 > 1) { setError('Valor deve estar entre -1 e 1.'); return; }
          res = Math.asin(v1) * 180 / Math.PI;
          label = `arcsen(${v1}) = ${res.toFixed(6)}°`;
          break;
        case 'acos':
          if (v1 < -1 || v1 > 1) { setError('Valor deve estar entre -1 e 1.'); return; }
          res = Math.acos(v1) * 180 / Math.PI;
          label = `arccos(${v1}) = ${res.toFixed(6)}°`;
          break;
        case 'atan':
          res = Math.atan(v1) * 180 / Math.PI;
          label = `arctan(${v1}) = ${res.toFixed(6)}°`;
          break;
        case 'log':
          if (v1 <= 0) { setError('Valor deve ser positivo.'); return; }
          res = Math.log10(v1);
          label = `log₁₀(${v1}) = ${res.toFixed(6)}`;
          break;
        case 'ln':
          if (v1 <= 0) { setError('Valor deve ser positivo.'); return; }
          res = Math.log(v1);
          label = `ln(${v1}) = ${res.toFixed(6)}`;
          break;
        case 'sqrt':
          if (v1 < 0) { setError('Valor deve ser não-negativo.'); return; }
          res = Math.sqrt(v1);
          label = `√${v1} = ${res.toFixed(6)}`;
          break;
        case 'pow':
          if (isNaN(v2)) { setError('Preencha base e expoente.'); return; }
          res = Math.pow(v1, v2);
          label = `${v1}^${v2} = ${res.toFixed(6)}`;
          break;
        case 'factorial':
          if (v1 < 0 || !Number.isInteger(v1)) { setError('Valor deve ser inteiro não-negativo.'); return; }
          if (v1 > 170) { setError('Valor muito grande para fatorial.'); return; }
          res = factorial(v1);
          label = `${v1}! = ${res}`;
          break;
        case 'pi':
          res = Math.PI;
          label = `π = ${res.toFixed(10)}`;
          break;
        case 'e':
          res = Math.E;
          label = `e = ${res.toFixed(10)}`;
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

  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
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
    a.download = 'calculadora-cientifica.txt';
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
    sin: { label1: 'Ângulo (graus)', placeholder1: 'Ex: 30', show2: false },
    cos: { label1: 'Ângulo (graus)', placeholder1: 'Ex: 60', show2: false },
    tan: { label1: 'Ângulo (graus)', placeholder1: 'Ex: 45', show2: false },
    asin: { label1: 'Valor (-1 a 1)', placeholder1: 'Ex: 0.5', show2: false },
    acos: { label1: 'Valor (-1 a 1)', placeholder1: 'Ex: 0.5', show2: false },
    atan: { label1: 'Valor', placeholder1: 'Ex: 1', show2: false },
    log: { label1: 'Valor (> 0)', placeholder1: 'Ex: 100', show2: false },
    ln: { label1: 'Valor (> 0)', placeholder1: 'Ex: 2.718', show2: false },
    sqrt: { label1: 'Valor (≥ 0)', placeholder1: 'Ex: 16', show2: false },
    pow: { label1: 'Base', label2: 'Expoente', placeholder1: 'Ex: 2', placeholder2: 'Ex: 10', show2: true },
    factorial: { label1: 'Inteiro (≥ 0)', placeholder1: 'Ex: 5', show2: false },
    pi: { label1: '', placeholder1: '', show2: false },
    e: { label1: '', placeholder1: '', show2: false },
  };

  const currentLabels = labels[calcType];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora Científica</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Funções trigonométricas, logarítmicas, exponenciais e constantes matemáticas.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'sin', label: 'sen' },
            { id: 'cos', label: 'cos' },
            { id: 'tan', label: 'tan' },
            { id: 'asin', label: 'arcsen' },
            { id: 'acos', label: 'arccos' },
            { id: 'atan', label: 'arctan' },
            { id: 'log', label: 'log₁₀' },
            { id: 'ln', label: 'ln' },
            { id: 'sqrt', label: '√x' },
            { id: 'pow', label: 'x^y' },
            { id: 'factorial', label: 'x!' },
            { id: 'pi', label: 'π' },
            { id: 'e', label: 'e' },
          ].map(type => (
            <button
              key={type.id}
              onClick={() => { setCalcType(type.id as CalcType); clearAll(); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                calcType === type.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {calcType === 'pow' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">{currentLabels.label1}</label>
              <input
                type="number"
                step="any"
                value={value1}
                onChange={(e) => setValue1(e.target.value)}
                placeholder={currentLabels.placeholder1}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{(currentLabels as { label2: string }).label2}</label>
              <input
                type="number"
                step="any"
                value={value2}
                onChange={(e) => setValue2(e.target.value)}
                placeholder={(currentLabels as { placeholder2: string }).placeholder2}
                className="input"
              />
            </div>
          </div>
        ) : calcType !== 'pi' && calcType !== 'e' ? (
          <div>
            <label className="block text-sm font-medium mb-1">{currentLabels.label1}</label>
            <input
              type="number"
              step="any"
              value={value1}
              onChange={(e) => setValue1(e.target.value)}
              placeholder={currentLabels.placeholder1}
              className="input"
            />
          </div>
        ) : null}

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

export default CalculatorScientific;