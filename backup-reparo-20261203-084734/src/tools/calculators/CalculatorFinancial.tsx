import React, { useState } from 'react';
import { Copy, Download, X, Check, Calculator, ChartBar } from 'lucide-react';

type CalcType = 'simple' | 'compound' | 'loan' | 'interest' | 'tax';

export const CalculatorFinancial = () => {
  const [calcType, setCalcType] = useState<CalcType>('simple');
  const [inputs, setInputs] = useState({
    principal: '',
    rate: '',
    years: '',
    years2: '',
    years3: '',
    taxRate: '',
    taxAmount: '',
    rate2: '',
    years2b: '',
  });
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const formatCurrency = (value: string) => {
    try {
      const num = parseFloat(value) || 0;
      return num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } catch {
      return '0,00';
    }
  };

  const calculate = () => {
    setError('');
    setResult('');
    try {
      let res = '';
      switch (calcType) {
        case 'simple': {
          const principal = parseFloat(inputs.principal) || 0;
          const rate = parseFloat(inputs.rate) / 100;
          const years = parseInt(inputs.years) || 0;
          const interest = principal * rate * years;
          const total = principal + interest;
          res = `💰 CÁLCULO SIMPLES
━━━━━━━━━━━━━━━━━━━━━
Principal: ${formatCurrency(inputs.principal)}
Taxa: ${inputs.rate}% ao ano
Anos: ${years}
Juros: ${formatCurrency(interest.toString())}
Total: ${formatCurrency(total.toString())}
`;
          break;
        }
        case 'compound': {
          const principal = parseFloat(inputs.principal) || 0;
          const rate = parseFloat(inputs.rate) / 100;
          const years = parseInt(inputs.years) || 0;
          const n = parseInt(inputs.years2) || 1; // frequência de capitalização

          const amount = principal * Math.pow(1 + rate / n, n * years);
          const interest = amount - principal;
          res = `📈 JUROS COMPOSTOS
━━━━━━━━━━━━━━━━━━━━━
Principal: ${formatCurrency(inputs.principal)}
Taxa: ${inputs.rate}% ao ano (capitalização ${n} vezes/ano)
Anos: ${years}
Capitalização: ${n} vezes/ano
Total: ${formatCurrency(amount.toString())}
Juros: ${formatCurrency(interest.toString())}
`;
          break;
        }
        case 'loan': {
          const principal = parseFloat(inputs.principal) || 0;
          const rate = parseFloat(inputs.rate) / 100;
          const years = parseInt(inputs.years) || 0;
          const months = years * 12;
          const monthlyRate = rate / 100 / 12;
          const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
          const totalInterest = payment * months - principal;
          res = `🏦 CÁLCULO DE EMPRÉSTIMO
━━━━━━━━━━━━━━━━━━━━━
Principal: ${formatCurrency(inputs.principal)}
Taxa: ${inputs.rate}% ao ano
Anos: ${years}
Meses: ${months}
Pagamento Mensal: ${formatCurrency(payment.toString())}
Juros Totais: ${formatCurrency(totalInterest.toString())}
Total Pago: ${formatCurrency((principal + totalInterest).toString())}
`;
          break;
        }
        case 'interest': {
          const principal = parseFloat(inputs.principal) || 0;
          const rate = parseFloat(inputs.rate) / 100;
          const years = parseInt(inputs.years) || 0;
          const interest = principal * rate * years;
          const total = principal + interest;
          res = `📊 JUROS SIMPLES
━━━━━━━━━━━━━━━━━━━━
Principal: ${formatCurrency(inputs.principal)}
Taxa: ${inputs.rate}% ao ano
Anos: ${years}
Juros: ${formatCurrency(interest.toString())}
Total: ${formatCurrency(total.toString())}
`;
          break;
        }
        case 'tax': {
          const income = parseFloat(inputs.principal) || 0;
          const taxRate = parseFloat(inputs.taxRate) / 100;
          const taxAmount = income * taxRate;
          const net = income - taxAmount;
          res = `💸 CÁLCULO DE IMPOSTO
━━━━━━━━━━━━━━━━━━━━
Renda Tributável: ${formatCurrency(inputs.principal)}
Alíquota: ${inputs.taxRate}%
Imposto: ${formatCurrency(taxAmount.toString())}
Renda Líquida: ${formatCurrency(net.toString())}
`;
          break;
        }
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
    a.download = 'financas.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setInputs({
      principal: '',
      rate: '',
      years: '',
      years2: '',
      years3: '',
      taxRate: '',
      taxAmount: '',
      rate2: '',
      years2b: '',
    });
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2"><Calculator size={28} /> Calculadora Financeira</h1>
        <p className="text-gray-600 dark:text-gray-400">Cálculos de juros, empréstimos, impostos e investimentos.</p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'simple', label: 'Simples', class: 'btn-primary' },
            { id: 'compound', label: 'Composto', class: 'btn-outline' },
            { id: 'loan', label: 'Empréstimo', class: 'btn-outline' },
            { id: 'interest', label: 'Juros', class: 'btn-outline' },
            { id: 'tax', label: 'Imposto', class: 'btn-outline' },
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'principal', label: 'Valor Principal', type: 'text', placeholder: 'Ex: 1000' },
            { id: 'rate', label: 'Taxa (%)', type: 'number', placeholder: 'Ex: 5' },
            { id: 'years', label: 'Anos', type: 'number', placeholder: 'Ex: 3' },
            { id: 'years2', label: 'Capitalizações/ano', type: 'number', placeholder: 'Ex: 12' },
            { id: 'years3', label: 'Anos (2)', type: 'number', placeholder: 'Ex: 5' },
            { id: 'taxRate', label: 'Alíquota (%)', type: 'number', placeholder: 'Ex: 15' },
            { id: 'taxAmount', label: 'Imposto', type: 'text', placeholder: 'Preenchido automaticamente' },
            { id: 'rate2', label: 'Taxa (%)', type: 'number', placeholder: 'Ex: 7' },
            { id: 'years2', label: 'Anos (2)', type: 'number', placeholder: 'Ex: 5' },
          ].map(item => (
            <div key={item.id} className="mb-4">
              <label className="block text-sm font-medium mb-1">
                {item.label}
              </label>
              <input
                type={item.type === 'number' ? 'number' : 'text'}
                value={inputs[item.id]}
                onChange={(e) => {
                  const newValue = e.target.value === '' ? '' : item.type === 'number' ? Math.max(0, parseFloat(e.target.value)) : e.target.value;
                  setInputs(prev => ({ ...prev, [item.id]: newValue }));
                }}
                placeholder={item.placeholder}
                className="input border rounded px-3 py-1 text-sm w-full"
              />
              {item.id === 'taxAmount' && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Calculado automaticamente com base em renda e alíquota
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={calculate} className="btn-primary">
            <Calculator className="mr-2" size={16} /> Calcular
          </button>
          <button onClick={clearAll} className="btn-outline">
            <X className="mr-2" size={16} /> Limpar
          </button>
        </div>

        {error && <div className="p-3 bg-red-100 text-red-800 rounded text-sm">{error}</div>}

        {result && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <div className="relative">
              <textarea value={result} readOnly rows={calcType === 'simple' ? 12 : 24} className="input text-sm font-mono pr-12" />
              <button onClick={copyResult} className="absolute right-3 top-3 text-gray-500 hover:text-primary-500">
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex gap-2">
              <button onClick={downloadResult} className="btn-outline">
                <Download className="mr-2" size={16} /> Baixar .txt
              </button>
            </div>
          </div>
        )}

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
          <strong>Exemplos:</strong>
          <br />
          Simples: 1000 + 5% por 3 anos → Juros: R$ 150,00 | Total: R$ 1150,00
          <br />
          Composto: 1000 + 5% ao ano, capitalizado mensalmente por 3 anos → Total: R$ 1161,61
          <br />
          Empréstimo: 5000 + 12% por 4 anos → Pagamento: R$ 1305,38/mês | Juros: R$ 2882,40
          <br />
          Imposto: 5000 + 15% → Imposto: R$ 750,00 | Líquida: R$ 4250,00
        </div>
      </div>
    </div>
  );
};

export default CalculatorFinancial;