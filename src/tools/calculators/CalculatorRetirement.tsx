import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

export const CalculatorRetirement = () => {
  const [currentAge, setCurrentAge] = useState('');
  const [retirementAge, setRetirementAge] = useState('65');
  const [currentSavings, setCurrentSavings] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('8');
  const [inflationRate, setInflationRate] = useState('3.5');
  const [desiredIncome, setDesiredIncome] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const age = parseInt(currentAge);
    const retAge = parseInt(retirementAge);
    const savings = parseFloat(currentSavings) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const returnRate = parseFloat(expectedReturn) / 100;
    const inflation = parseFloat(inflationRate) / 100;
    const desired = parseFloat(desiredIncome) || 0;
    setError('');

    if (isNaN(age) || age < 18 || age > 100) {
      setError('Idade atual inválida (18-100).');
      return;
    }
    if (isNaN(retAge) || retAge <= age || retAge > 100) {
      setError('Idade de aposentadoria deve ser maior que a idade atual.');
      return;
    }
    if (monthly < 0 || savings < 0) {
      setError('Valores não podem ser negativos.');
      return;
    }

    try {
      const yearsToRetirement = retAge - age;
      const monthsToRetirement = yearsToRetirement * 12;
      const monthlyRate = returnRate / 12;

      // Future value of current savings
      const fvSavings = savings * Math.pow(1 + monthlyRate, monthsToRetirement);

      // Future value of monthly contributions
      let fvContributions = 0;
      if (monthly > 0 && monthlyRate > 0) {
        fvContributions = monthly * (Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate;
      } else if (monthly > 0) {
        fvContributions = monthly * monthsToRetirement;
      }

      const totalAtRetirement = fvSavings + fvContributions;

      // Adjust for inflation (present value)
      const realValue = totalAtRetirement / Math.pow(1 + inflation, yearsToRetirement);

      // Monthly withdrawal using 4% rule (or custom)
      const withdrawalRate = 0.04 / 12;
      const monthlyWithdrawal = totalAtRetirement * withdrawalRate;
      const annualWithdrawal = monthlyWithdrawal * 12;

      // Years the money will last (simplified)
      let yearsLast = 0;
      if (monthlyWithdrawal > 0) {
        yearsLast = Math.log(1 + (totalAtRetirement * monthlyRate) / monthlyWithdrawal) / Math.log(1 + monthlyRate) / 12;
      }

      let output = `Anos até a aposentadoria: ${yearsToRetirement}

--- Acúmulo ---
Valor atual: R$ ${savings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Aportes mensais: R$ ${monthly.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Taxa de retorno: ${expectedReturn}% a.a.
Inflação: ${inflationRate}% a.a.

Valor nominal na aposentadoria: R$ ${totalAtRetirement.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  - De poupança atual: R$ ${fvSavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  - De aportes: R$ ${fvContributions.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Valor real (poder de compra hoje): R$ ${realValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

--- Saque (Regra dos 4%) ---
Saque mensal estimado: R$ ${monthlyWithdrawal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Saque anual estimado: R$ ${annualWithdrawal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Duração estimada do fundo: ${yearsLast.toFixed(1)} anos`;

      if (desired > 0) {
        const neededCapital = desired * 12 / 0.04;
        const shortfall = neededCapital - totalAtRetirement;
        output += `\n\n--- Meta de Renda ---
Renda mensal desejada: R$ ${desired.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Capital necessário (4%): R$ ${neededCapital.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
${shortfall > 0 ? `Déficit: R$ ${shortfall.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : `Superávit: R$ ${Math.abs(shortfall).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}`;
      }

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
    a.download = 'calculadora-aposentadoria.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setCurrentAge('');
    setRetirementAge('65');
    setCurrentSavings('');
    setMonthlyContribution('');
    setExpectedReturn('8');
    setInflationRate('3.5');
    setDesiredIncome('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Aposentadoria</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Planeje sua aposentadoria: calcule quanto poupar e qual renda terá no futuro.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Idade atual</label>
            <input
              type="number"
              step="1"
              min="18"
              max="100"
              value={currentAge}
              onChange={(e) => setCurrentAge(e.target.value)}
              placeholder="Ex: 30"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Idade de aposentadoria</label>
            <input
              type="number"
              step="1"
              min="50"
              max="100"
              value={retirementAge}
              onChange={(e) => setRetirementAge(e.target.value)}
              placeholder="Ex: 65"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Poupança atual (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={currentSavings}
              onChange={(e) => setCurrentSavings(e.target.value)}
              placeholder="Ex: 50000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Aporte mensal (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(e.target.value)}
              placeholder="Ex: 1000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Retorno esperado (% a.a.)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="30"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(e.target.value)}
              placeholder="Ex: 8"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Inflação estimada (% a.a.)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="20"
              value={inflationRate}
              onChange={(e) => setInflationRate(e.target.value)}
              placeholder="Ex: 3.5"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Renda mensal desejada (R$) - opcional</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={desiredIncome}
              onChange={(e) => setDesiredIncome(e.target.value)}
              placeholder="Ex: 5000"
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
          <strong>Suposições:</strong> Regra dos 4% para saque sustentável, retornos constantes, inflação constante.
          <br />Esta é uma estimativa simplificada. Consulte um planejador financeiro para planejamento real.
        </div>
      </div>
    </div>
  );
};

export default CalculatorRetirement;