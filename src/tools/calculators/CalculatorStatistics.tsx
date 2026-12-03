import React, { useState } from 'react';
import { Copy, Download, X, Check, BarChart2, Calculator } from 'lucide-react';

type StatMode = 'basic' | 'advanced';

export const CalculatorStatistics = () => {
  const [mode, setMode] = useState<StatMode>('basic');
  const [numbers, setNumbers] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const parseNumbers = (input: string): number[] => {
    return input
      .split(/[\s,;]+/)
      .map(s => s.trim())
      .filter(s => s !== '')
      .map(s => parseFloat(s))
      .filter(n => !isNaN(n));
  };

  const calculate = () => {
    setError('');
    setResult('');
    const nums = parseNumbers(numbers);

    if (nums.length === 0) {
      setError('Digite pelo menos um número válido.');
      return;
    }

    try {
      const n = nums.length;
      const sum = nums.reduce((a, b) => a + b, 0);
      const mean = sum / n;

      // Sorted for median, mode, quartiles
      const sorted = [...nums].sort((a, b) => a - b);
      const median = n % 2 === 0
        ? (sorted[n/2 - 1] + sorted[n/2]) / 2
        : sorted[Math.floor(n/2)];

      // Mode
      const freq: Record<number, number> = {};
      nums.forEach(num => { freq[num] = (freq[num] || 0) + 1; });
      const maxFreq = Math.max(...Object.values(freq));
      const modes = Object.entries(freq)
        .filter(([, v]) => v === maxFreq)
        .map(([k]) => parseFloat(k));
      const mode = maxFreq === 1 ? 'Nenhuma (todos únicos)' : modes.join(', ');

      // Range
      const min = sorted[0];
      const max = sorted[n - 1];
      const range = max - min;

      // Variance & Standard Deviation
      const variance = nums.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / n;
      const stdDev = Math.sqrt(variance);
      const sampleVariance = n > 1 ? nums.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (n - 1) : 0;
      const sampleStdDev = Math.sqrt(sampleVariance);

      // Quartiles
      const q1Index = Math.floor((n + 1) / 4);
      const q3Index = Math.floor(3 * (n + 1) / 4);
      const q1 = sorted[q1Index - 1] ?? sorted[0];
      const q3 = sorted[q3Index - 1] ?? sorted[n - 1];
      const iqr = q3 - q1;

      // Coefficient of Variation
      const cv = mean !== 0 ? (stdDev / Math.abs(mean)) * 100 : 0;

      // Skewness (basic)
      const skewness = n > 2
        ? (n / ((n - 1) * (n - 2))) * nums.reduce((acc, val) => acc + Math.pow((val - mean) / stdDev, 3), 0)
        : 0;

      let res = '';
      if (mode === 'basic') {
        res = `📊 ESTATÍSTICAS BÁSICAS
━━━━━━━━━━━━━━━━━━━━━━━
Quantidade (n): ${n}
Soma: ${sum.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Média: ${mean.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Mediana: ${median.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Moda: ${mode}
Mínimo: ${min.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Máximo: ${max.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Amplitude: ${range.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}

📈 DISPERSÃO
━━━━━━━━━━━━━━━━━━━━━━━
Variância Populacional: ${variance.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Desvio Padrão Pop.: ${stdDev.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Variância Amostral: ${sampleVariance.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Desvio Padrão Amostral: ${sampleStdDev.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Coef. Variação: ${cv.toFixed(2)}%`;
      } else {
        res = `📊 ESTATÍSTICAS COMPLETAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Quantidade (n): ${n}
Soma: ${sum.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

📍 TENDÊNCIA CENTRAL
Média: ${mean.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Mediana: ${median.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Moda: ${mode}

📏 POSIÇÃO
Mínimo: ${min.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Máximo: ${max.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Amplitude: ${range.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Q1 (25%): ${q1.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Q3 (75%): ${q3.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
IQR: ${iqr.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}

📈 DISPERSÃO
Variância Pop: ${variance.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
DP Pop: ${stdDev.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Variância Amostral: ${sampleVariance.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
DP Amostral: ${sampleStdDev.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}
Coef. Variação: ${cv.toFixed(2)}%

📐 FORMA
Assimetria: ${skewness.toLocaleString('pt-BR', { minimumFractionDigits: 4 })}

💡 FÓRMULAS
Média = Σx / n
Mediana = valor central (ordenado)
DP Pop = √(Σ(x-μ)² / n)
DP Amostral = √(Σ(x-x̄)² / (n-1))
CV = (DP / |Média|) × 100%`;
      }

      setResult(res);
      setCopied(false);
    } catch (err) {
      setError('Erro no cálculo. Verifique os dados.');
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
    a.download = 'estatisticas.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setNumbers('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2"><BarChart2 size={28} /> Calculadora de Estatísticas</h1>
        <p className="text-gray-600 dark:text-gray-400">Média, mediana, moda, desvio padrão, variância, quartis e mais.</p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { setMode('basic'); clearAll(); }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'basic'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <Calculator className="mr-2 inline" size={16} /> Básico
          </button>
          <button
            onClick={() => { setMode('advanced'); clearAll(); }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'advanced'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <BarChart2 className="mr-2 inline" size={16} /> Avançado
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Números (separados por espaço, vírgula ou linha)</label>
          <textarea
            value={numbers}
            onChange={(e) => setNumbers(e.target.value)}
            placeholder="Ex: 10, 20, 30, 40, 50 ou 10 20 30 40 50"
            rows={4}
            className="input font-mono text-sm"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Mínimo 1 número. Modo avançado requer 3+ para assimetria.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={calculate} className="btn-primary"><BarChart2 className="mr-2" size={16} /> Calcular</button>
          <button onClick={clearAll} className="btn-outline"><X className="mr-2" size={16} /> Limpar</button>
        </div>

        {error && <div className="p-3 bg-red-100 text-red-800 rounded text-sm">{error}</div>}

        {result && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <div className="relative">
              <textarea value={result} readOnly rows={mode === 'basic' ? 14 : 22} className="input text-sm font-mono pr-12" />
              <button onClick={copyResult} className="absolute right-3 top-3 text-gray-500 hover:text-primary-500">
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex gap-2">
              <button onClick={downloadResult} className="btn-outline"><Download className="mr-2" size={16} /> Baixar .txt</button>
            </div>
          </div>
        )}

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
          <strong>Exemplo básico:</strong> 10 20 30 40 50 → Média: 30 | Mediana: 30 | DP Pop: 14.14
          <br />
          <strong>Exemplo avançado:</strong> 2 4 4 4 5 5 7 9 → Moda: 4 | Assimetria: 0.45
        </div>
      </div>
    </div>
  );
};

export default CalculatorStatistics;