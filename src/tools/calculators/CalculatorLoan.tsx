import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'payment' | 'principal' | 'rate' | 'term';

export const CalculatorLoan = () => {
  const [calcType, setCalcType] = useState<CalcType>('payment');
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState('');
  const [payment, setPayment] = useState('');
  const [termUnit, setTermUnit] = useState<'years' | 'months'>('years');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [schedule, setSchedule] = useState<{month: number, payment: number, principal: number, interest: number, balance: number}[]>([]);

  const calculate = () => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12; // monthly rate
    const n = termUnit === 'years' ? parseFloat(term) * 12 : parseFloat(term);
    const PMT = parseFloat(payment);
    setError('');
    setSchedule([]);

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'payment':
          if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0 || n <= 0) {
            setError('Preencha principal, taxa e prazo com valores válidos.');
            return;
          }
          if (r === 0) {
            res = P / n;
          } else {
            res = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
          }
          const totalPaid = res * n;
          const totalInterest = totalPaid - P;
          label = `Pagamento mensal: R$ ${res.toFixed(2)}\nTotal pago: R$ ${totalPaid.toFixed(2)}\nTotal de juros: R$ ${totalInterest.toFixed(2)}\nNúmero de parcelas: ${n}`;
          // Generate amortization schedule (first 12 months)
          let balance = P;
          const sched = [];
          for (let i = 1; i <= Math.min(n, 12); i++) {
            const interest = balance * r;
            const principalPaid = res - interest;
            balance -= principalPaid;
            sched.push({
              month: i,
              payment: res,
              principal: principalPaid,
              interest: interest,
              balance: Math.max(0, balance)
            });
          }
          setSchedule(sched);
          break;

        case 'principal':
          if (isNaN(PMT) || isNaN(r) || isNaN(n) || PMT <= 0 || n <= 0) {
            setError('Preencha pagamento, taxa e prazo com valores válidos.');
            return;
          }
          if (r === 0) {
            res = PMT * n;
          } else {
            res = PMT * (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
          }
          label = `Principal máximo: R$ ${res.toFixed(2)}\nPagamento mensal: R$ ${PMT.toFixed(2)}\nPrazo: ${n} meses`;
          break;

        case 'rate':
          if (isNaN(P) || isNaN(PMT) || isNaN(n) || P <= 0 || PMT <= 0 || n <= 0) {
            setError('Preencha principal, pagamento e prazo com valores válidos.');
            return;
          }
          if (PMT * n <= P) {
            setError('Pagamento total deve ser maior que o principal.');
            return;
          }
          // Solve for rate using Newton-Raphson approximation
          let guess = 0.01;
          for (let i = 0; i < 100; i++) {
            const f = P * guess * Math.pow(1 + guess, n) / (Math.pow(1 + guess, n) - 1) - PMT;
            const df = P * (Math.pow(1 + guess, n) - 1 - n * guess * Math.pow(1 + guess, n - 1)) / Math.pow(Math.pow(1 + guess, n) - 1, 2);
            const newGuess = guess - f / df;
            if (Math.abs(newGuess - guess) < 0.0000001) {
              guess = newGuess;
              break;
            }
            guess = newGuess;
          }
          res = guess * 12 * 100;
          label = `Taxa de juros: ${res.toFixed(4)}% a.a.\n(${res / 12}% a.m.)`;
          break;

        case 'term':
          if (isNaN(P) || isNaN(r) || isNaN(PMT) || P <= 0 || r <= 0 || PMT <= 0) {
            setError('Preencha principal, taxa e pagamento com valores válidos.');
            return;
          }
          if (PMT <= P * r) {
            setError('Pagamento deve ser maior que os juros mensais.');
            return;
          }
          res = Math.log(PMT / (PMT - P * r)) / Math.log(1 + r);
          const years = res / 12;
          label = `Prazo: ${res.toFixed(1)} meses (${years.toFixed(1)} anos)\nPagamento mensal: R$ ${PMT.toFixed(2)}`;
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
    let content = result;
    if (schedule.length > 0) {
      content += '\n\n--- Tabela de Amortização (primeiros 12 meses) ---\n';
      content += 'Mês | Pagamento | Principal | Juros | Saldo\n';
      schedule.forEach(s => {
        content += `${s.month} | R$ ${s.payment.toFixed(2)} | R$ ${s.principal.toFixed(2)} | R$ ${s.interest.toFixed(2)} | R$ ${s.balance.toFixed(2)}\n`;
      });
    }
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'calculadora-emprestimo.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setPrincipal('');
    setRate('');
    setTerm('');
    setPayment('');
    setResult('');
    setError('');
    setSchedule([]);
  };

  const labels = {
    payment: {
      fields: [
        { id: 'principal', label: 'Principal (R$)', ph: 'Ex: 10000' },
        { id: 'rate', label: 'Taxa (% a.a.)', ph: 'Ex: 12' },
        { id: 'term', label: `Prazo (${termUnit === 'years' ? 'anos' : 'meses'})`, ph: 'Ex: 5' }
      ]
    },
    principal: {
      fields: [
        { id: 'payment', label: 'Pagamento mensal (R$)', ph: 'Ex: 200' },
        { id: 'rate', label: 'Taxa (% a.a.)', ph: 'Ex: 12' },
        { id: 'term', label: `Prazo (${termUnit === 'years' ? 'anos' : 'meses'})`, ph: 'Ex: 5' }
      ]
    },
    rate: {
      fields: [
        { id: 'principal', label: 'Principal (R$)', ph: 'Ex: 10000' },
        { id: 'payment', label: 'Pagamento mensal (R$)', ph: 'Ex: 200' },
        { id: 'term', label: `Prazo (${termUnit === 'years' ? 'anos' : 'meses'})`, ph: 'Ex: 5' }
      ]
    },
    term: {
      fields: [
        { id: 'principal', label: 'Principal (R$)', ph: 'Ex: 10000' },
        { id: 'rate', label: 'Taxa (% a.a.)', ph: 'Ex: 12' },
        { id: 'payment', label: 'Pagamento mensal (R$)', ph: 'Ex: 200' }
      ]
    },
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Empréstimo/Financiamento</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule parcelas, principal, taxa ou prazo de empréstimos com tabela de amortização.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'payment', label: 'Pagamento Mensal' },
            { id: 'principal', label: 'Principal Máximo' },
            { id: 'rate', label: 'Taxa de Juros' },
            { id: 'term', label: 'Prazo' },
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

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Prazo em:</label>
          <select value={termUnit} onChange={(e) => setTermUnit(e.target.value as 'years' | 'months')} className="input w-auto">
            <option value="years">Anos</option>
            <option value="months">Meses</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {labels[calcType].fields.map(field => (
            <div key={field.id}>
              <label className="block text-sm font-medium mb-1">{field.label}</label>
              <input
                type="number"
                step="0.01"
                value={field.id === 'principal' ? principal : field.id === 'rate' ? rate : field.id === 'term' ? term : payment}
                onChange={(e) => {
                  if (field.id === 'principal') setPrincipal(e.target.value);
                  else if (field.id === 'rate') setRate(e.target.value);
                  else if (field.id === 'term') setTerm(e.target.value);
                  else setPayment(e.target.value);
                }}
                placeholder={field.ph}
                className="input"
              />
            </div>
          ))}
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

        {schedule.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Tabela de Amortização (primeiros 12 meses)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300 dark:border-gray-600">
                    <th className="text-left p-2">Mês</th>
                    <th className="text-right p-2">Pagamento</th>
                    <th className="text-right p-2">Principal</th>
                    <th className="text-right p-2">Juros</th>
                    <th className="text-right p-2">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map(s => (
                    <tr key={s.month} className="border-b border-gray-200 dark:border-gray-700">
                      <td className="p-2">{s.month}</td>
                      <td className="text-right p-2">R$ {s.payment.toFixed(2)}</td>
                      <td className="text-right p-2">R$ {s.principal.toFixed(2)}</td>
                      <td className="text-right p-2">R$ {s.interest.toFixed(2)}</td>
                      <td className="text-right p-2">R$ {s.balance.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalculatorLoan;