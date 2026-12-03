import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

export const CalculatorSalary = () => {
  const [grossSalary, setGrossSalary] = useState('');
  const [dependents, setDependents] = useState('0');
  const [otherDeductions, setOtherDeductions] = useState('0');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // 2024 Brazilian tax brackets (simplified)
  const inssBrackets = [
    { limit: 1412.00, rate: 0.075 },
    { limit: 2354.88, rate: 0.09 },
    { limit: 3581.50, rate: 0.12 },
    { limit: 7786.02, rate: 0.14 },
  ];
  const inssCeiling = 908.86; // Max INSS contribution 2024

  const irpfBrackets = [
    { limit: 2259.20, rate: 0, deduction: 0 },
    { limit: 2826.65, rate: 0.075, deduction: 169.44 },
    { limit: 3751.05, rate: 0.15, deduction: 381.44 },
    { limit: 4664.68, rate: 0.225, deduction: 662.77 },
    { limit: Infinity, rate: 0.275, deduction: 896.00 },
  ];

  const dependentDeduction = 189.59; // Per dependent 2024

  const calculate = () => {
    const gross = parseFloat(grossSalary);
    const deps = parseInt(dependents) || 0;
    const other = parseFloat(otherDeductions) || 0;
    setError('');

    if (isNaN(gross) || gross <= 0) {
      setError('Informe o salário bruto.');
      return;
    }

    try {
      // INSS Calculation
      let inss = 0;
      let remaining = gross;
      let prevLimit = 0;

      for (const bracket of inssBrackets) {
        if (remaining <= 0) break;
        const taxable = Math.min(remaining, bracket.limit - prevLimit);
        inss += taxable * bracket.rate;
        remaining -= taxable;
        prevLimit = bracket.limit;
      }
      inss = Math.min(inss, inssCeiling);

      // Base for IRPF
      const irpfBase = gross - inss - deps * dependentDeduction - other;

      // IRPF Calculation
      let irpf = 0;
      let bracketInfo = '';
      for (const bracket of irpfBrackets) {
        if (irpfBase <= bracket.limit) {
          irpf = Math.max(0, irpfBase * bracket.rate - bracket.deduction);
          bracketInfo = `Alíquota: ${(bracket.rate * 100).toFixed(1)}%, Dedução: R$ ${bracket.deduction.toFixed(2)}`;
          break;
        }
      }

      const totalDeductions = inss + irpf + other;
      const netSalary = gross - totalDeductions;

      const output = `SALÁRIO BRUTO: R$ ${gross.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

--- DESCONTOS OFICIAIS ---
INSS: R$ ${inss.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (teto: R$ ${inssCeiling.toFixed(2)})
Base IRPF: R$ ${irpfBase.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  (Bruto - INSS - ${deps} dependente(s) × R$ ${dependentDeduction.toFixed(2)} - Outras deduções)
IRPF: R$ ${irpf.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (${bracketInfo})

--- OUTROS DESCONTOS ---
Outros: R$ ${other.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

--- RESUMO ---
Total de descontos: R$ ${totalDeductions.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
SALÁRIO LÍQUIDO: R$ ${netSalary.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
% Líquido: ${((netSalary / gross) * 100).toFixed(1)}%`;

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
    a.download = 'calculadora-salario.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setGrossSalary('');
    setDependents('0');
    setOtherDeductions('0');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Salário Líquido (CLT - Brasil)</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule salário líquido com INSS, IRPF e deduções por dependentes (tabelas 2024).
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Salário Bruto (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={grossSalary}
              onChange={(e) => setGrossSalary(e.target.value)}
              placeholder="Ex: 5000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Dependentes</label>
            <input
              type="number"
              step="1"
              min="0"
              max="50"
              value={dependents}
              onChange={(e) => setDependents(e.target.value)}
              placeholder="Ex: 2"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Outras Deduções (R$) - opcional</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={otherDeductions}
              onChange={(e) => setOtherDeductions(e.target.value)}
              placeholder="Ex: 200"
              className="input"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular Salário Líquido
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
                rows={16}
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
          <strong>Tabelas 2024 (simplificadas):</strong><br />
          INSS: 7.5% até R$ 1.412 | 9% até R$ 2.354,88 | 12% até R$ 3.581,50 | 14% até R$ 7.786,02 (teto R$ 908,86)<br />
          IRPF: Isento até R$ 2.259,20 | 7,5% até R$ 2.826,65 | 15% até R$ 3.751,05 | 22,5% até R$ 4.664,68 | 27,5% acima<br />
          Dedução por dependente: R$ 189,59<br />
          <em>Valores aproximados. Consulte tabelas oficiais para cálculos precisos.</em>
        </div>
      </div>
    </div>
  );
};

export default CalculatorSalary;